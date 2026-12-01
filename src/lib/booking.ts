import { booking } from "@/content/business";

/**
 * Slot math for the /book page. Pure functions, no dependencies:
 * wall-clock windows in `booking.timeZone` become UTC instants, then any slot that
 * overlaps a busy block (plus the buffer) or falls inside the notice period is dropped.
 */

export type Busy = { start: number; end: number };
export type Slot = { start: string; label: string };
export type Day = { date: string; weekday: string; label: string; slots: Slot[] };

const MIN = 60_000;

function offsetMs(at: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(at));
  const p = Object.fromEntries(parts.map((x) => [x.type, Number(x.value)]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - at;
}

/** Wall-clock time in `timeZone` → UTC milliseconds (handles daylight saving). */
export function zonedToUtc(y: number, m: number, d: number, h: number, min: number, timeZone: string) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  const first = guess - offsetMs(guess, timeZone);
  const second = guess - offsetMs(first, timeZone);
  return second;
}

function todayIn(timeZone: string, now: number) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(new Date(now))
      .map((x) => [x.type, Number(x.value)]),
  );
  return { y: p.year, m: p.month, d: p.day };
}

export function formatSlot(startIso: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { timeZone: booking.timeZone, ...opts }).format(new Date(startIso));
}

export function slotLabel(startIso: string) {
  const day = formatSlot(startIso, { weekday: "long", month: "long", day: "numeric" });
  const time = formatSlot(startIso, { hour: "numeric", minute: "2-digit" });
  return `${day} at ${time} ${booking.timeZoneLabel}`;
}

/** The time range to ask the calendar about. */
export function bookingWindow(now = Date.now()) {
  return { timeMin: new Date(now).toISOString(), timeMax: new Date(now + (booking.daysAhead + 1) * 24 * 60 * MIN).toISOString() };
}

export function availableDays(busy: Busy[], now = Date.now()): Day[] {
  const { timeZone, durationMinutes, bufferMinutes, stepMinutes, minNoticeHours, daysAhead, hours } = booking;
  const earliest = now + minNoticeHours * 60 * MIN;
  const buffer = bufferMinutes * MIN;
  const length = durationMinutes * MIN;
  const today = todayIn(timeZone, now);
  const days: Day[] = [];

  for (let i = 0; i <= daysAhead; i++) {
    const cal = new Date(Date.UTC(today.y, today.m - 1, today.d + i));
    const y = cal.getUTCFullYear();
    const m = cal.getUTCMonth() + 1;
    const d = cal.getUTCDate();
    const windows = hours[cal.getUTCDay()] ?? [];
    const slots: Slot[] = [];

    for (const [from, to] of windows) {
      const [fh, fm] = from.split(":").map(Number);
      const [th, tm] = to.split(":").map(Number);
      const windowEnd = zonedToUtc(y, m, d, th, tm, timeZone);
      for (let t = zonedToUtc(y, m, d, fh, fm, timeZone); t + length <= windowEnd; t += stepMinutes * MIN) {
        if (t < earliest) continue;
        const clash = busy.some((b) => t < b.end + buffer && t + length > b.start - buffer);
        if (clash) continue;
        const start = new Date(t).toISOString();
        slots.push({ start, label: formatSlot(start, { hour: "numeric", minute: "2-digit" }) });
      }
    }

    if (slots.length) {
      const iso = cal.toISOString().slice(0, 10);
      days.push({
        date: iso,
        weekday: new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" }).format(cal),
        label: new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" }).format(cal),
        slots,
      });
    }
  }
  return days;
}
