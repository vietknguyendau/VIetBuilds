import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { TrackOnMount } from "@/components/analytics";
import { ButtonLink, Container, Tile } from "@/components/ui";
import { profile } from "@/content/profile";
import { slotLabel } from "@/lib/booking";

export const metadata: Metadata = {
  title: "You're booked",
  robots: { index: false, follow: false },
};

export default async function ConfirmedPage({ searchParams }: { searchParams: Promise<{ start?: string; m?: string }> }) {
  const { start, m } = await searchParams;
  const when = start && !Number.isNaN(Date.parse(start)) ? slotLabel(start) : "";
  const phone = m === "phone";
  return (
    <section aria-labelledby="confirmed-title" className="pt-3 sm:pt-4">
      <TrackOnMount event="booking_confirmed" />
      <Container className="max-w-[760px]">
        <Tile size="lg" tone="cream" className="lg:p-14">
          <CircleCheck className="size-9 text-signal" aria-hidden="true" />
          <h1 id="confirmed-title" className="mt-5 text-[2.3rem] font-semibold leading-tight sm:text-[2.8rem]">
            You&apos;re booked.
          </h1>
          {when ? <p className="mt-4 font-display text-xl font-semibold">{when}</p> : null}
          <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
            A calendar invite is on its way to your email
            {phone ? ". Viet will call you at the number you gave." : ", with the Google Meet link to join."} Need to change
            the time? Reply to the invite, or call or text {profile.card.phoneDisplay}.
          </p>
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
