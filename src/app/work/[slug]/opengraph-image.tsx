import { getProject, projects } from "@/content/projects";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "VietBuilds case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  const kicker = [p?.status, p?.client].filter(Boolean).join(" · ") || "Our work";
  return ogImage({ kicker, title: p?.title ?? "Our work" });
}
