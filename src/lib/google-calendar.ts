import type { Busy } from "./booking";

/**
 * Minimal Google Calendar client using plain fetch (no googleapis package).
 *
 * Needs, in Vercel environment variables:
 *   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET  — OAuth client (type "Web application")
 *   GOOGLE_REFRESH_TOKEN                    — from /api/google/connect (one-time setup)
 *   GOOGLE_CALENDAR_ID                      — optional, defaults to "primary"
 *   GOOGLE_BUSY_CALENDAR_IDS                — optional, comma-separated extra calendars that should block time
 */

export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
];

const calendarId = () => process.env.GOOGLE_CALENDAR_ID || "primary";

export function isBookingConfigured() {
  return !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN);
}

let cached: { token: string; expires: number } | null = null;

async function accessToken() {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google token refresh failed (${res.status}): ${await res.text()}`);
  const json = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: json.access_token, expires: Date.now() + json.expires_in * 1000 };
  return cached.token;
}

async function google<T>(path: string, init: RequestInit): Promise<T> {
  const res = await fetch(`https://www.googleapis.com/calendar/v3${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google Calendar ${path} failed (${res.status}): ${await res.text()}`);
  return (await res.json()) as T;
}

export async function getBusy(timeMin: string, timeMax: string): Promise<Busy[]> {
  const extra = (process.env.GOOGLE_BUSY_CALENDAR_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const ids = [calendarId(), ...extra];
  const json = await google<{ calendars: Record<string, { busy?: { start: string; end: string }[]; errors?: unknown[] }> }>(
    "/freeBusy",
    { method: "POST", body: JSON.stringify({ timeMin, timeMax, items: ids.map((id) => ({ id })) }) },
  );
  return Object.values(json.calendars).flatMap((c) =>
    (c.busy ?? []).map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) })),
  );
}

export async function createEvent(input: {
  start: string;
  end: string;
  timeZone: string;
  summary: string;
  description: string;
  attendee: { email: string; name: string };
  video: boolean;
  location?: string;
}) {
  const body = {
    summary: input.summary,
    description: input.description,
    location: input.location,
    start: { dateTime: input.start, timeZone: input.timeZone },
    end: { dateTime: input.end, timeZone: input.timeZone },
    attendees: [{ email: input.attendee.email, displayName: input.attendee.name }],
    reminders: { useDefault: true },
    ...(input.video
      ? { conferenceData: { createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } } }
      : {}),
  };
  return google<{ id: string; htmlLink: string; hangoutLink?: string }>(
    `/calendars/${encodeURIComponent(calendarId())}/events?sendUpdates=all&conferenceDataVersion=1`,
    { method: "POST", body: JSON.stringify(body) },
  );
}
