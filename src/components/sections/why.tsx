import Image from "next/image";
import { Link } from "next-view-transitions";
import { brand, whyVietBuilds } from "@/content/business";
import { profile } from "@/content/profile";
import { Bento, Section, SectionIntro, Tile } from "../ui";

/** Why VietBuilds + a short founder teaser linking to About. */
export function Why() {
  return (
    <Section id="why" labelledBy="why-title">
      <SectionIntro id="why-title" title="Why VietBuilds" intro={whyVietBuilds.intro} />
      <Bento>
        <Tile size="lg" className="sm:col-span-6 lg:col-span-7">
          <p className="font-display text-[1.9rem] font-semibold leading-tight text-balance">{whyVietBuilds.headline}</p>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {whyVietBuilds.strengths.map((s) => (
              <li key={s.title} className="border-t border-hair py-3.5">
                <p className="font-medium">{s.title}</p>
                <p className="mt-0.5 text-[0.9375rem] text-ink-2">{s.body}</p>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile size="lg" className="flex flex-col gap-6 sm:col-span-6 lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-spruce-800">
              <Image src={profile.headshot.src} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold">{brand.founder}</p>
              <p className="text-[0.9375rem] text-ink-2">{brand.founderTitle}</p>
            </div>
          </div>
          <div className="space-y-4 text-[1.0125rem] leading-relaxed text-ink-2">
            <p>
              I started in sales and business development, mostly in the HOA and community association world, then founded
              TrueNorth Community Management in Minnesota.
            </p>
            <p>
              Running a business taught me where time really goes. AI-assisted development lets me build the tools that give
              that time back, for my business and for yours.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-auto self-start text-[0.9375rem] font-medium text-ink-2 underline decoration-hair underline-offset-4 hover:text-ink hover:decoration-signal"
          >
            Read my story
          </Link>
        </Tile>
      </Bento>
    </Section>
  );
}
