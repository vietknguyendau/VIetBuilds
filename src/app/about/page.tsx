import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { About as Story } from "@/components/sections/about";
import { ConsultCta } from "@/components/sections/consult-cta";
import { Experience } from "@/components/sections/experience";
import { Philosophy } from "@/components/sections/philosophy";
import { Tools } from "@/components/sections/tools";
import { TrueNorth } from "@/components/sections/truenorth";
import { Bento, Container, Tile } from "@/components/ui";
import { brand } from "@/content/business";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About | Viet Nguyen-Dau, Founder of VietBuilds",
  description:
    "Meet Viet Nguyen-Dau, founder of VietBuilds in Minneapolis: a business development professional and entrepreneur who builds practical software and automation for small businesses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-page-title" className="pt-3 sm:pt-4">
        <Container>
          <Bento>
            <Tile size="lg" className="flex flex-col justify-end gap-6 sm:col-span-6 lg:col-span-7 lg:p-12" animate index={0}>
              <p className="flex items-center gap-1.5 text-[0.9375rem] text-ink-2">
                <MapPin className="size-4 text-signal" aria-hidden="true" />
                {profile.location}
              </p>
              <h1
                id="about-page-title"
                className="text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-balance"
              >
                Business consultant first. Technology builder second.
              </h1>
              <p className="max-w-[56ch] text-lg leading-relaxed text-ink-2 text-pretty">
                I&apos;m {brand.founder}, founder of {brand.name}. I spend my time understanding how businesses really run,
                then building the tools that make them run better. When you work with {brand.name}, you work directly with
                me.
              </p>
            </Tile>
            <Tile as="figure" className="min-h-[380px] p-0 sm:col-span-6 sm:p-0 lg:col-span-5 lg:min-h-[480px]" animate index={1}>
              <Image
                src={profile.headshot.portrait}
                alt={profile.headshot.alt}
                fill
                priority
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover object-[50%_20%]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-tile-sm bg-spruce-900/80 px-5 py-4 text-frost backdrop-blur-md">
                <p className="font-display text-xl font-semibold tracking-tight">{brand.founder}</p>
                <p className="mt-0.5 text-sm text-mist">{brand.founderTitle}</p>
              </figcaption>
            </Tile>
          </Bento>
        </Container>
      </section>
      <Story />
      <TrueNorth />
      <Experience />
      <Tools />
      <Philosophy />
      <ConsultCta title="Let's talk about your business" />
    </>
  );
}
