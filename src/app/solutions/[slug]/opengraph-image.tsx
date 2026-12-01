import { getService, services } from "@/content/services";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "VietBuilds solution";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return ogImage({ kicker: "Solutions", title: s?.name ?? "Solutions", footer: s?.summary });
}
