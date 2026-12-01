import type { Metadata } from "next";
import { ConsultCta } from "@/components/sections/consult-cta";
import { Process } from "@/components/sections/process";
import { SolutionsOverview } from "@/components/sections/solutions-overview";

export const metadata: Metadata = {
  title: "Solutions | AI Receptionists, Booking, Custom Software & Automation",
  description:
    "Nine practical solutions for Twin Cities businesses: AI receptionists, scheduling, custom software, automation, CRM, staff training, websites, online ordering and reporting.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsOverview level={1} />
      <Process />
      <ConsultCta title="Not sure which solution fits?" />
    </>
  );
}
