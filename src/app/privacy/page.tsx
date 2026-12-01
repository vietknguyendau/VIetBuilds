import type { Metadata } from "next";
import { Container, Tile } from "@/components/ui";
import { brand } from "@/content/business";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What VietBuilds collects through this website, why, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section aria-labelledby="privacy-title" className="pt-3 sm:pt-4">
      <Container className="max-w-[820px]">
        <Tile size="lg" className="lg:p-12">
          <h1 id="privacy-title" className="text-[2.3rem] font-semibold">
            Privacy
          </h1>
          <div className="mt-6 space-y-5 text-[1.0625rem] leading-[1.75] text-ink-2">
            <p>
              <strong className="text-ink">What we collect.</strong> When you request a consultation, we receive what you
              type into the form: your name, business, industry, contact details, website and your answers. We also note
              which page sent you, to understand which pages are useful.
            </p>
            <p>
              <strong className="text-ink">Why.</strong> Only to respond to your request and prepare for our conversation.
              We don&apos;t sell or share your information, and we don&apos;t add you to a mailing list.
            </p>
            <p>
              <strong className="text-ink">Analytics.</strong> This site uses Vercel Web Analytics to count visits and button
              clicks. It doesn&apos;t use cookies or track you across other websites.
            </p>
            <p>
              <strong className="text-ink">Your choices.</strong> To see or delete what you&apos;ve sent us, reply to any
              email from us or use the consultation form to ask, and we&apos;ll take care of it.
            </p>
            <p className="text-sm text-ink-3">{brand.name} · {brand.area}</p>
          </div>
        </Tile>
      </Container>
    </section>
  );
}
