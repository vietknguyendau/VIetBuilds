"use server";

import { neon } from "@neondatabase/serverless";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { brand } from "@/content/business";
import { profile } from "@/content/profile";
import { type IntakeFields, type IntakeState, validateIntake } from "@/lib/contact-schema";

/**
 * Consultation intake server action.
 *
 * Order of operations:
 *  1. Spam checks: hidden trap field, minimum time on page, per-visitor rate limit.
 *  2. Server-side validation of every field.
 *  3. Save to Postgres (DATABASE_URL) so a request survives even if email fails.
 *  4. Email Viet through Resend (reply-to = the visitor), and send the visitor a confirmation.
 *  5. Redirect to /contact/thanks.
 *
 * The form works with either storage or email configured; with neither, it says so
 * and points visitors to call or text instead. See README → "Consultation form".
 *
 * Rate limiting here is per server instance — a first line of defense. Add a Vercel
 * Firewall rate-limit rule on POST /contact for a shared limit.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const MIN_FILL_MS = 4000;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return limited;
}

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

function normalizeUrl(u: string) {
  if (!u) return "";
  return /^https?:\/\//i.test(u) ? u : `https://${u}`;
}

async function saveToDatabase(v: IntakeFields, meta: { source: string; userAgent: string }) {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  const sql = neon(url);
  // Idempotent: creates the table on first use. Kept in sync with db/schema.sql.
  await sql`
    create table if not exists consultation_requests (
      id bigint generated always as identity primary key,
      created_at timestamptz not null default now(),
      name text not null,
      business text not null,
      industry text not null,
      email text not null,
      phone text,
      website text,
      challenges text[] not null,
      challenge_details text,
      outcomes text not null,
      contact_method text not null,
      source text,
      user_agent text,
      status text not null default 'new'
    )`;
  await sql`
    insert into consultation_requests
      (name, business, industry, email, phone, website, challenges, challenge_details, outcomes, contact_method, source, user_agent)
    values
      (${v.name}, ${v.business}, ${v.industry}, ${v.email}, ${v.phone || null}, ${v.website || null},
       ${v.challenges}, ${v.challengeDetails || null}, ${v.outcomes}, ${v.contactMethod}, ${meta.source}, ${meta.userAgent})`;
  return true;
}

async function sendEmail(body: { to: string[]; subject: string; text: string; reply_to?: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, ...body }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`email provider returned ${res.status}`);
  return true;
}

export async function submitIntake(_prev: IntakeState, formData: FormData): Promise<IntakeState> {
  const values: IntakeFields = {
    name: str(formData.get("name")),
    business: str(formData.get("business")),
    industry: str(formData.get("industry")),
    email: str(formData.get("email")).toLowerCase(),
    phone: str(formData.get("phone")),
    website: str(formData.get("website")),
    challenges: formData.getAll("challenges").map(str).filter(Boolean),
    challengeDetails: str(formData.get("challengeDetails")),
    outcomes: str(formData.get("outcomes")),
    contactMethod: str(formData.get("contactMethod")),
  };

  // Bots: pretend it worked so they learn nothing.
  const trap = str(formData.get("company_url"));
  const renderedAt = Number(str(formData.get("renderedAt")));
  if (trap || !renderedAt || Date.now() - renderedAt < MIN_FILL_MS) redirect("/contact/thanks");

  const errors = validateIntake(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }
  values.website = normalizeUrl(values.website);

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "You've sent a few requests recently. Please try again in a few minutes.", values };
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const dbConfigured = Boolean(process.env.DATABASE_URL);
  const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && to);
  if (!dbConfigured && !emailConfigured) {
    return {
      status: "error",
      message: `Online requests aren't switched on yet. Please call or text ${profile.card.phoneDisplay} and we'll set up a time.`,
      values,
    };
  }

  let saved = false;
  let emailed = false;
  try {
    saved = await saveToDatabase(values, { source: str(formData.get("source")).slice(0, 200), userAgent: (h.get("user-agent") ?? "").slice(0, 300) });
  } catch (err) {
    console.error("Intake: database save failed", err instanceof Error ? err.message : err);
  }

  // Plain-text emails only: nothing a visitor types is ever rendered as HTML.
  const summary = [
    `Name: ${values.name}`,
    `Business: ${values.business}`,
    `Industry: ${values.industry}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
    `Website: ${values.website || "—"}`,
    `Preferred contact: ${values.contactMethod}`,
    "",
    "Challenges:",
    ...values.challenges.map((c) => `- ${c}`),
    values.challengeDetails ? `\nMore detail:\n${values.challengeDetails}` : "",
    "",
    "What a win looks like:",
    values.outcomes,
  ].join("\n");

  if (emailConfigured && to) {
    try {
      emailed = await sendEmail({
        to: [to],
        reply_to: values.email,
        subject: `Consultation request: ${values.business} (${values.industry})`.slice(0, 200),
        text: summary,
      });
      await sendEmail({
        to: [values.email],
        reply_to: to,
        subject: `Thanks for reaching out to ${brand.name}`,
        text: [
          `Hi ${values.name.split(" ")[0]},`,
          "",
          `Thanks for telling us about ${values.business}. Viet will review your answers and get back to you by ${values.contactMethod.toLowerCase()}.`,
          "",
          "Here's what you sent:",
          "",
          summary,
          "",
          `— ${brand.name}`,
          brand.tagline,
        ].join("\n"),
      }).catch((err) => console.error("Intake: confirmation email failed", err instanceof Error ? err.message : err));
    } catch (err) {
      console.error("Intake: notification email failed", err instanceof Error ? err.message : err);
    }
  }

  if (!saved && !emailed) {
    return {
      status: "error",
      message: `Something went wrong sending your request. Please try again, or call or text ${profile.card.phoneDisplay}.`,
      values,
    };
  }

  redirect(`/contact/thanks?via=${encodeURIComponent(values.contactMethod)}`);
}
