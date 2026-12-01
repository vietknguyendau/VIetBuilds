import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/profile";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

/** Every public page. /card, /qr and the thank-you page are deliberately left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const page = (path: string, priority: number) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority });
  return [
    page("/", 1),
    page("/solutions", 0.9),
    ...services.map((s) => page(`/solutions/${s.slug}`, 0.8)),
    page("/work", 0.8),
    ...projects.filter((p) => !p.isPrivate).map((p) => page(`/work/${p.slug}`, p.category === "Personal projects" ? 0.4 : 0.7)),
    page("/about", 0.7),
    page("/contact", 0.9),
    page("/book", 0.8),
    page("/privacy", 0.2),
  ];
}
