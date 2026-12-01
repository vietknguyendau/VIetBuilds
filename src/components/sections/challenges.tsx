import { ArrowRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { challenges } from "@/content/business";
import { Section, SectionIntro } from "../ui";

/** "You're dealing with this → here's what fixes it." Each pair links to its solution page. */
export function Challenges() {
  return (
    <Section id="challenges" labelledBy="challenges-title">
      <SectionIntro
        id="challenges-title"
        title="Sound familiar?"
        intro="These are the problems we hear most from business owners, and what we build to solve them."
      />
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {challenges.map((c, i) => (
          <li
            key={c.service}
            className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : i === challenges.length - 1 ? "lg:col-span-2" : undefined}
          >
            <Link
              href={`/solutions/${c.service}`}
              className={
                i === 0
                  ? "grain spotlight tone-cream group relative flex h-full min-h-[200px] flex-col justify-between gap-6 overflow-hidden rounded-tile-lg bg-cream p-7 text-ink sm:p-8"
                  : "grain spotlight scroll-rise group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-tile bg-tile p-6 transition-colors hover:bg-tile-2 sm:p-7"
              }
            >
              <p className={i === 0 ? "font-display text-[1.75rem] font-semibold leading-tight text-balance" : "font-display text-xl font-semibold leading-snug text-balance"}>
                {c.problem}
              </p>
              <p className="flex items-start gap-2 text-[0.9875rem] leading-relaxed text-ink-2">
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-signal transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span>{c.solution}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
