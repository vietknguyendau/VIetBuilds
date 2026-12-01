import { MapPin } from "lucide-react";
import Image from "next/image";
import { brand, hero } from "@/content/business";
import { profile } from "@/content/profile";
import { Compass } from "../compass";
import { SocialLinks } from "../social-links";
import { Bento, ButtonLink, Container, Tile, TileLabel } from "../ui";

/**
 * Business hero. On phones the headline, one sentence and the gold button
 * all fit on the first screen; the founder photo follows.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-1.5 pt-3 sm:pb-2 sm:pt-4">
      <Container>
        <Bento>
          {/* Headline */}
          <Tile
            size="lg"
            className="flex flex-col justify-between gap-8 sm:col-span-6 sm:gap-12 lg:col-span-8 lg:row-span-2 lg:p-12"
            animate
            index={0}
          >
            <p className="text-[0.9375rem] font-medium text-ink-2">{hero.eyebrow}</p>
            <div>
              <h1
                id="hero-title"
                className="text-[clamp(2.5rem,6.6vw,5.1rem)] leading-[1] tracking-[-0.025em] text-ink"
                style={{ fontStretch: "95%" }}
              >
                {hero.headline.map((l, i) => (
                  <span key={l} className="settle-line" style={{ ["--i" as string]: i }}>
                    {l}
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-2 text-pretty">{hero.supporting}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" data-track="cta_book_hero">
                  {hero.primaryCta}
                </ButtonLink>
                <ButtonLink href="/work" variant="secondary">
                  {hero.secondaryCta}
                </ButtonLink>
              </div>
            </div>
          </Tile>

          {/* Founder photo */}
          <Tile
            as="figure"
            className="min-h-[340px] p-0 sm:col-span-3 sm:min-h-[420px] sm:p-0 lg:col-span-4 lg:min-h-[380px]"
            animate
            index={1}
          >
            <Image
              src={profile.headshot.portrait}
              alt={profile.headshot.alt}
              fill
              priority
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_22%]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-tile-sm bg-spruce-900/80 px-5 py-4 text-frost backdrop-blur-md">
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{brand.founder}</p>
                <p className="mt-0.5 text-sm text-mist">{brand.founderTitle}</p>
              </div>
              <div className="[--hair:rgba(255,255,255,0.18)] [--ink-2:#d3dccf] [--ink:#ffffff]">
                <SocialLinks />
              </div>
            </figcaption>
          </Tile>

          {/* Where we work — the compass stays as the signature tile */}
          <Tile tone="deep" className="flex items-center gap-6 sm:col-span-3 lg:col-span-4" animate index={2}>
            <Compass className="size-24 shrink-0 text-frost sm:size-28" />
            <div>
              <TileLabel className="flex items-center gap-1.5 text-mist">
                <MapPin className="size-3.5 text-amber-400" aria-hidden="true" />
                Minneapolis, Minnesota
              </TileLabel>
              <p className="mt-1 font-display text-xl font-semibold leading-snug">Serving businesses across the Twin Cities</p>
              <p className="mt-2 text-sm text-mist">Founder-led. You work directly with Viet.</p>
            </div>
          </Tile>
        </Bento>
      </Container>
    </section>
  );
}
