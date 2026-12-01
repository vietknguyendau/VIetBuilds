import { projectCategories, projects } from "@/content/projects";
import { ProjectGrid } from "../project-grid";
import { ButtonLink, Section, SectionIntro } from "../ui";

/** Homepage: featured business work, each with an honest status badge. */
export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured && p.category !== "Personal projects");
  return (
    <Section id="work" labelledBy="work-title">
      <SectionIntro
        id="work-title"
        title="Our work"
        intro="Real projects for real businesses, each labeled with exactly where it stands today."
        action={
          <ButtonLink href="/work" variant="ghost">
            See all work
          </ButtonLink>
        }
      />
      <ProjectGrid projects={featured} categories={projectCategories} showFilters={false} />
    </Section>
  );
}
