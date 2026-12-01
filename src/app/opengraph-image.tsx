import { brand, hero } from "@/content/business";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${brand.name}: ${hero.headline.join(" ")}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: hero.eyebrow, title: hero.headline.join(" ") });
}
