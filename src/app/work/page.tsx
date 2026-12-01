import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { ConsultCta } from "@/components/sections/consult-cta";
import { Section, SectionIntro } from "@/components/ui";
import { projectCategories, projects } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";

export const metadata: Metadata = {
  title: "Our Work | Case Studies",
  description:
    "Case studies from VietBuilds: booking and AI receptionist systems, restaurant training, customer feedback apps and business intelligence for Twin Cities businesses.",
  alternates: { canonical: "/work" },
};

const groups: { category: ProjectCategory; title: string; intro: string }[] = [
  {
    category: "Client work",
    title: "Client work",
    intro: "Built for real businesses. Clients are described generically to respect their privacy.",
  },
  {
    category: "Concepts & tools",
    title: "Concepts and internal tools",
    intro: "Demos that show what's possible, and the tools VietBuilds uses itself. None of these were commissioned.",
  },
  {
    category: "Personal projects",
    title: "Personal projects",
    intro: "Apps I built on my own time, to solve my own problems and sharpen my craft.",
  },
];

export default function WorkPage() {
  return (
    <>
      <Section>
        <SectionIntro
          id="work-page-title"
          level={1}
          title="Our work"
          intro="Every project is labeled with exactly where it stands: live, in a pilot, in development, or a concept. Results are only claimed once they're measured."
        />
      </Section>
      {groups.map((g) => {
        const items = projects.filter((p) => p.category === g.category);
        if (items.length === 0) return null;
        const id = `group-${g.category.replace(/[^a-z]+/gi, "-").toLowerCase()}`;
        return (
          <Section key={g.category} labelledBy={id}>
            <div className="px-1 pb-5 pt-10 sm:px-2 sm:pt-14">
              <h2 id={id} className="text-[1.75rem] font-semibold sm:text-[2.1rem]">
                {g.title}
              </h2>
              <p className="mt-2 max-w-[60ch] text-[1.0625rem] text-ink-2">{g.intro}</p>
            </div>
            <ProjectGrid projects={items} categories={projectCategories} showFilters={false} />
          </Section>
        );
      })}
      <ConsultCta title="Have a similar challenge?" />
    </>
  );
}
