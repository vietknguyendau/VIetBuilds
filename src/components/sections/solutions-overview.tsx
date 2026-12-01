import { Link } from "next-view-transitions";
import { serviceGroups, services } from "@/content/services";
import { ServiceIcon } from "../service-icon";
import { ButtonLink, Section, SectionIntro } from "../ui";

/** Nine solutions in three groups. Used on the homepage and the /solutions index. */
export function SolutionsOverview({ intro = true, level = 2 }: { intro?: boolean; level?: 1 | 2 }) {
  return (
    <Section id="solutions" labelledBy="solutions-title">
      {intro ? (
        <SectionIntro
          id="solutions-title"
          level={level}
          title="Practical solutions, built around your business"
          intro="Every solution starts with how your business works today. We recommend the simplest thing that solves the problem, including connecting the tools you already have."
          action={
            level === 2 ? (
              <ButtonLink href="/solutions" variant="ghost">
                See all solutions
              </ButtonLink>
            ) : undefined
          }
        />
      ) : null}
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-3">
        {serviceGroups.map((g) => (
          <div key={g.name} className="grain scroll-rise relative overflow-hidden rounded-tile-lg bg-tile p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{g.name}</h3>
            <p className="mt-1.5 text-[0.9375rem] text-ink-2">{g.blurb}</p>
            <ul className="mt-6">
              {services
                .filter((s) => s.group === g.name)
                .map((s) => (
                  <li key={s.slug} className="border-t border-hair">
                    <Link
                      href={`/solutions/${s.slug}`}
                      className="group flex gap-4 py-4 transition-colors hover:text-signal"
                    >
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-signal-fill/15 text-signal">
                        <ServiceIcon icon={s.icon} className="size-[18px]" />
                      </span>
                      <span>
                        <span className="block font-display text-lg font-semibold leading-snug">{s.name}</span>
                        <span className="mt-0.5 block text-[0.9375rem] leading-relaxed text-ink-2">{s.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
