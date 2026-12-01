import type { Metadata } from "next";
import { Challenges } from "@/components/sections/challenges";
import { ConsultCta } from "@/components/sections/consult-cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { FeaturedProjects } from "@/components/sections/projects";
import { SolutionsOverview } from "@/components/sections/solutions-overview";
import { Why } from "@/components/sections/why";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * Homepage story: the problem → what we build → proof → how we work → who you'll work with → book a call.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Challenges />
      <SolutionsOverview />
      <FeaturedProjects />
      <Process />
      <Why />
      <ConsultCta />
    </>
  );
}
