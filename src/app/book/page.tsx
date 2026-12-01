import type { Metadata } from "next";
import { Clock, MapPin, MessageSquareText, Phone, Video } from "lucide-react";
import { BookingWidget } from "@/components/booking-widget";
import { Bento, ButtonLink, Container, Tile, buttonClass } from "@/components/ui";
import { booking, brand } from "@/content/business";
import { profile } from "@/content/profile";
import { type Day, availableDays, bookingWindow } from "@/lib/booking";
import { getBusy, isBookingConfigured } from "@/lib/google-calendar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a Free Consultation Call",
  description:
    "Pick a time for a free 30-minute consultation with Viet Nguyen-Dau of VietBuilds. Video or phone, for businesses across the Twin Cities.",
  alternates: { canonical: "/book" },
};

const agenda = [
  "How your business runs today, and where time or customers slip away.",
  "Which problems are worth solving first, and the simplest way to solve them.",
  "Honest next steps, whether or not we end up working together.",
];

async function loadDays(): Promise<{ days: Day[]; ok: boolean }> {
  // Local preview without Google credentials: BOOKING_DEMO=1 shows the schedule with an empty calendar.
  if (!isBookingConfigured()) return process.env.BOOKING_DEMO === "1" ? { days: availableDays([]), ok: true } : { days: [], ok: false };
  try {
    const { timeMin, timeMax } = bookingWindow();
    return { days: availableDays(await getBusy(timeMin, timeMax)), ok: true };
  } catch (err) {
    console.error("[book] could not load availability", err);
    return { days: [], ok: false };
  }
}

export default async function BookPage() {
  const { days, ok } = await loadDays();
  const { card } = profile;

  return (
    <section aria-labelledby="book-title" className="pt-3 sm:pt-4">
      <Container>
        <Bento>
          <Tile size="lg" tone="deep" className="flex flex-col gap-9 sm:col-span-6 lg:col-span-5 lg:p-12">
            <div>
              <p className="text-mist">Free consultation</p>
              <h1 id="book-title" className="mt-3 text-[2.4rem] font-semibold leading-[1.05] text-balance sm:text-[3rem]">
                Pick a time to talk
              </h1>
              <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-relaxed text-mist">
                A relaxed conversation with {brand.founder} about your business. No pitch, no obligation.
              </p>
            </div>
            <ul className="space-y-3 text-[0.9875rem] text-frost">
              <li className="flex items-center gap-3">
                <Clock className="size-4 text-amber-400" aria-hidden="true" /> {booking.durationMinutes} minutes
              </li>
              <li className="flex items-center gap-3">
                <Video className="size-4 text-amber-400" aria-hidden="true" /> Google Meet video, or a phone call
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-amber-400" aria-hidden="true" /> Times shown in {booking.timeZoneLabel}
              </li>
            </ul>
            <div>
              <h2 className="font-display text-xl font-semibold text-frost">What we&apos;ll cover</h2>
              <ul className="mt-4 space-y-3">
                {agenda.map((a) => (
                  <li key={a} className="flex gap-3 text-[0.9875rem] leading-relaxed text-mist">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto space-y-3 border-t border-white/10 pt-6 text-frost">
              <p className="text-sm text-mist">Rather send details first?</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-white/5"
                >
                  Consultation form
                </a>
                <a
                  href={`sms:${card.phone}`}
                  data-track="text_click"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-white/5"
                >
                  <MessageSquareText className="size-4 text-amber-400" aria-hidden="true" /> Text
                </a>
              </div>
            </div>
          </Tile>

          <Tile size="lg" tone="cream" className="sm:col-span-6 lg:col-span-7 lg:p-12">
            {ok ? (
              <BookingWidget days={days} timeZoneLabel={booking.timeZoneLabel} />
            ) : (
              <div>
                <h2 className="text-2xl font-semibold sm:text-[1.75rem]">Online booking is almost ready</h2>
                <p className="mt-3 max-w-[48ch] text-[1.0125rem] leading-relaxed text-ink-2">
                  Until it is, send a consultation request or call or text Viet, and you&apos;ll get a time that works for you.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href="/contact">Send a consultation request</ButtonLink>
                  <a href={`tel:${card.phone}`} data-track="call_click" className={buttonClass("secondary")}>
                    <Phone className="size-4" aria-hidden="true" /> Call {card.phoneDisplay}
                  </a>
                </div>
              </div>
            )}
          </Tile>
        </Bento>
      </Container>
    </section>
  );
}
