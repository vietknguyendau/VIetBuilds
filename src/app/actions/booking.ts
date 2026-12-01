"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { booking, brand } from "@/content/business";
import { profile } from "@/content/profile";
import { availableDays, bookingWindow } from "@/lib/booking";
import { type BookingErrors, type BookingFields, type BookingState, meetingTypes } from "@/lib/booking-schema";
import { createEvent, getBusy, isBookingConfigured } from "@/lib/google-calendar";

const hits = new Map<string, number[]>();
function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  const limited = recent.length >= 3;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return limited;
}

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function bookConsultation(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const values: BookingFields = {
    start: str(formData.get("start")),
    name: str(formData.get("name")).slice(0, 120),
    email: str(formData.get("email")).toLowerCase().slice(0, 200),
    phone: str(formData.get("phone")).slice(0, 40),
    business: str(formData.get("business")).slice(0, 160),
    notes: str(formData.get("notes")).slice(0, 2000),
    meeting: str(formData.get("meeting")),
  };

  if (str(formData.get("company_url"))) redirect("/book/confirmed");

  const errors: BookingErrors = {};
  if (!values.start) errors.start = "Choose a time.";
  if (!values.name) errors.name = "Enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Enter a valid email so the invite reaches you.";
  if (!meetingTypes.includes(values.meeting as (typeof meetingTypes)[number])) errors.meeting = "Choose how to meet.";
  const phoneCall = values.meeting === "Phone call";
  if (phoneCall && values.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter the number Viet should call.";
  if (Object.keys(errors).length) return { status: "error", message: "Please fix the highlighted fields.", errors, values };

  if (!isBookingConfigured()) {
    return { status: "error", message: `Online booking isn't switched on yet. Please call or text ${profile.card.phoneDisplay}.`, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return { status: "error", message: "Too many bookings from here. Please try again in a few minutes.", values };

  // Re-check against the live calendar: the time must still be one we'd offer.
  try {
    const { timeMin, timeMax } = bookingWindow();
    const days = availableDays(await getBusy(timeMin, timeMax));
    const stillOpen = days.some((d) => d.slots.some((s) => s.start === values.start));
    if (!stillOpen) {
      return {
        status: "error",
        message: "Sorry, that time was just taken. The list has been refreshed; please pick another.",
        values: { ...values, start: "" },
        stale: true,
      };
    }

    const start = new Date(values.start);
    const end = new Date(start.getTime() + booking.durationMinutes * 60_000);
    const description = [
      `${booking.title} with ${brand.founder} (${brand.name}).`,
      phoneCall ? `Viet will call you at ${values.phone}.` : "Join with the Google Meet link in this invite.",
      "",
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : "",
      values.business ? `Business: ${values.business}` : "",
      values.notes ? `\nWhat they'd like to talk about:\n${values.notes}` : "",
      "",
      `Need to change it? Reply to this invite, or call or text ${profile.card.phoneDisplay}.`,
    ]
      .filter((l) => l !== "")
      .join("\n");

    await createEvent({
      start: start.toISOString(),
      end: end.toISOString(),
      timeZone: booking.timeZone,
      summary: `${brand.name} consultation · ${values.name}${values.business ? ` (${values.business})` : ""}`,
      description,
      attendee: { email: values.email, name: values.name },
      video: !phoneCall,
      location: phoneCall ? `Phone: ${values.phone}` : undefined,
    });
  } catch (err) {
    console.error("[booking] failed", err);
    return {
      status: "error",
      message: `Something went wrong saving your booking. Please try again, or call or text ${profile.card.phoneDisplay}.`,
      values,
    };
  }

  redirect(`/book/confirmed?start=${encodeURIComponent(values.start)}&m=${phoneCall ? "phone" : "video"}`);
}
