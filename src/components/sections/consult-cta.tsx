import { brand } from "@/content/business";
import { ButtonLink, Container, Tile } from "../ui";

/** The closing call to action on most pages. */
export function ConsultCta({ title = "Have a problem worth solving?" }: { title?: string }) {
  return (
    <section aria-labelledby="consult-cta-title" className="pt-16 sm:pt-24">
      <Container>
        <Tile tone="cream" size="lg" className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:p-14">
          <div className="max-w-[46ch]">
            <h2 id="consult-cta-title" className="text-[2.1rem] font-semibold text-balance sm:text-[2.75rem]">
              {title}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              Tell us what&apos;s slowing your business down. The first conversation is free, and you&apos;ll leave with a
              clearer picture of your options, whether or not we work together.
            </p>
            <p className="mt-3 text-sm text-ink-3">{brand.area}</p>
          </div>
          <ButtonLink href="/contact" className="shrink-0 self-start px-7 py-4 text-base lg:self-auto" data-track="cta_book_band">
            Book a free consultation
          </ButtonLink>
        </Tile>
      </Container>
    </section>
  );
}
