/**
 * Consultation intake: fields, options and server-side validation.
 * The browser checks are for convenience; this file is what actually decides.
 */
import { challenges } from "@/content/business";

export const industries = [
  "Restaurant or food service",
  "Salon, barbershop or spa",
  "Automotive or window tint",
  "Real estate",
  "Contractor or commercial services",
  "HOA or property management",
  "Other",
] as const;

export const challengeOptions = [...challenges.map((c) => c.problem), "Something else"] as const;

export const contactMethods = ["Email", "Phone call", "Text message"] as const;

export type IntakeFields = {
  name: string;
  business: string;
  industry: string;
  email: string;
  phone: string;
  website: string;
  challenges: string[];
  challengeDetails: string;
  outcomes: string;
  contactMethod: string;
};

export type IntakeErrors = Partial<Record<keyof IntakeFields, string>>;

export type IntakeState =
  | { status: "idle" }
  | { status: "error"; message: string; errors?: IntakeErrors; values?: Partial<IntakeFields> };

export const limits = { short: 120, email: 254, url: 300, long: 3000, minOutcome: 10 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS = (v: string) => v.replace(/\D/g, "");

export function validateIntake(v: IntakeFields): IntakeErrors {
  const e: IntakeErrors = {};
  if (!v.name) e.name = "Please enter your name.";
  else if (v.name.length > limits.short) e.name = `Please keep this under ${limits.short} characters.`;

  if (!v.business) e.business = "Please enter your business name.";
  else if (v.business.length > limits.short) e.business = `Please keep this under ${limits.short} characters.`;

  if (!(industries as readonly string[]).includes(v.industry)) e.industry = "Please choose an industry.";

  if (!v.email) e.email = "Please enter your email.";
  else if (v.email.length > limits.email || !EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";

  const digits = PHONE_DIGITS(v.phone);
  if (v.phone && (digits.length < 10 || digits.length > 15)) e.phone = "Please enter a valid phone number.";

  if (v.website) {
    if (v.website.length > limits.url) e.website = "That address looks too long.";
    else if (!/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}/i.test(v.website)) e.website = "Please enter a valid web address.";
  }

  const valid = v.challenges.filter((c) => (challengeOptions as readonly string[]).includes(c));
  if (valid.length === 0) e.challenges = "Please choose at least one challenge.";
  if (v.challengeDetails.length > limits.long) e.challengeDetails = `Please keep this under ${limits.long} characters.`;

  if (v.outcomes.length < limits.minOutcome) e.outcomes = "Please tell us a little about what a win would look like.";
  else if (v.outcomes.length > limits.long) e.outcomes = `Please keep this under ${limits.long} characters.`;

  if (!(contactMethods as readonly string[]).includes(v.contactMethod)) e.contactMethod = "Please choose how to reach you.";
  else if (v.contactMethod !== "Email" && !v.phone) e.phone = "Please add a phone number so we can call or text you.";

  return e;
}
