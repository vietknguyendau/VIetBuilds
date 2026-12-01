import type { Metadata } from "next";
import { CalendarCheck, CircleCheck } from "lucide-react";
import { TrackOnMount } from "@/components/analytics";
import { ButtonLink, Container, Tile } from "@/components/ui";
import { brand } from "@/content/business";
import { isBookingConfigured } from "@/lib/google-calendar";

export const metadata: Metadata = {
  title: "Thanks for reaching out",
  robots: { index: false, follow: false },
  alternates: { canonical: "/contact/thanks" },
};

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ via?: string }> }) {
  const { via } = await searchParams;
  const method = via === "Phone call" || via === "Text message" || via === "Email" ? via.toLowerCase() : "";
  const bookingHref = brand.bookingUrl || (isBookingConfigured() ? "/book" : "");
  return (
    <section aria-labelledby="thanks-title" className="pt-3 sm:pt-4">
      <TrackOnMount event="consultation_submitted" />
      <Container className="max-w-[760px]">
        <Tile size="lg" tone="cream" className="lg:p-14">
          <CircleCheck className="size-9 text-signal" aria-hidden="true" />
          <h1 id="thanks-title" className="mt-5 text-[2.3rem] font-semibold leading-tight sm:text-[2.8rem]">
            Thanks. Your request is in.
          </h1>
          <p className="mt-4 max-w-[50ch] text-[1.0625rem] leading-relaxed text-ink-2">
            Viet will review what you shared and get back to you{method ? ` by ${method}` : ""}. If you gave an email address,
            a copy of your answers is on its way.
          </p>
          {bookingHref ? (
            <div className="mt-8">
              <p className="font-display text-xl font-semibold">Want to pick a time now?</p>
              <ButtonLink href={bookingHref} external={bookingHref.startsWith("http")} className="mt-4" data-track="booking_click">
                <CalendarCheck className="size-4" aria-hidden="true" /> Choose a time
              </ButtonLink>
            </div>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/work" variant="secondary">
              Explore our work
            </ButtonLink>
            <ButtonLink href="/" variant="ghost">
              Back to home
            </ButtonLink>
          </div>
        </Tile>
      </Container>
    </section>
  );
}
