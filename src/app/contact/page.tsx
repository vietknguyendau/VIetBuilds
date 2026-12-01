import type { Metadata } from "next";
import { CalendarCheck, MapPin, MessageSquareText, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Bento, Container, Tile } from "@/components/ui";
import { brand } from "@/content/business";
import { profile } from "@/content/profile";
import { isBookingConfigured } from "@/lib/google-calendar";

export const metadata: Metadata = {
  title: "Book a Free Consultation",
  description:
    "Tell VietBuilds about your business challenges. Free consultations for businesses in Minneapolis, St. Paul and across the Twin Cities.",
  alternates: { canonical: "/contact" },
};

const next = [
  "Viet reads your answers and looks at your website, if you have one.",
  "You'll hear back by the method you choose, to set up a conversation.",
  "In that conversation, we focus on your business, not on selling you software.",
];

export default function ContactPage() {
  const { card } = profile;
  return (
    <section aria-labelledby="contact-title" className="pt-3 sm:pt-4">
      <Container>
        <Bento>
          <Tile size="lg" tone="deep" className="flex flex-col gap-10 sm:col-span-6 lg:col-span-5 lg:p-12">
            <div>
              <p className="text-mist">Free consultation</p>
              <h1 id="contact-title" className="mt-3 text-[2.4rem] font-semibold leading-[1.05] text-balance sm:text-[3rem]">
                Have a problem worth solving?
              </h1>
              <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-relaxed text-mist">
                We enjoy working with people who have ideas, operational challenges, or workflows they believe could work
                better. Let&apos;s explore what technology could make possible.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-frost">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {next.map((n, i) => (
                  <li key={n} className="flex gap-4 text-[0.9875rem] leading-relaxed text-mist">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-400 font-display text-sm font-semibold text-spruce-900">
                      {i + 1}
                    </span>
                    <span>{n}</span>
                  </li>
                ))}
              </ol>
            </div>
            {isBookingConfigured() ? (
              <div className="rounded-2xl bg-white/5 p-5">
                <p className="font-display text-lg font-semibold text-frost">Rather pick a time right now?</p>
                <a
                  href="/book"
                  data-track="book_from_contact"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-[0.9375rem] font-semibold text-spruce-900 hover:bg-amber-300"
                >
                  <CalendarCheck className="size-4" aria-hidden="true" /> Book a call
                </a>
              </div>
            ) : null}
            <div className="mt-auto space-y-3 border-t border-white/10 pt-6 text-frost">
              <p className="text-sm text-mist">Prefer to talk now?</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${card.phone}`}
                  data-track="call_click"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-white/5"
                >
                  <Phone className="size-4 text-amber-400" aria-hidden="true" /> Call {card.phoneDisplay}
                </a>
                <a
                  href={`sms:${card.phone}`}
                  data-track="text_click"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-white/5"
                >
                  <MessageSquareText className="size-4 text-amber-400" aria-hidden="true" /> Text
                </a>
              </div>
              <p className="flex items-center gap-1.5 pt-2 text-sm text-mist">
                <MapPin className="size-4 text-amber-400" aria-hidden="true" /> {brand.area}
              </p>
            </div>
          </Tile>
          <Tile size="lg" tone="cream" className="sm:col-span-6 lg:col-span-7 lg:p-12">
            <h2 className="text-2xl font-semibold sm:text-[1.75rem]">Tell us about your business</h2>
            <p className="mt-2 text-[0.9375rem] text-ink-2">Takes about two minutes.</p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </Tile>
        </Bento>
      </Container>
    </section>
  );
}
