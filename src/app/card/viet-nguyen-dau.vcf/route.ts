import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile, siteConfig } from "@/content/profile";
import { isPublicUrl } from "@/lib/utils";

/**
 * The "Save contact" file (vCard 3.0, the version phones handle most reliably).
 * Generated once at build time. Opening it on a phone shows the native
 * "Add contact" screen, pre-filled with name, number, website and photo.
 */
export const dynamic = "force-static";

/** Escape text values per the vCard spec. */
const esc = (v: string) => v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** vCard lines must be folded at 75 octets: continuation lines start with a single space. */
function fold(line: string) {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) parts.push(" " + line.slice(i, i + 74));
  return parts.join("\r\n");
}

export async function GET() {
  const { card, links, name } = profile;
  const [first, ...rest] = name.split(" ");
  const last = rest.join(" ");

  let photo = "";
  try {
    const bytes = await readFile(path.join(process.cwd(), "public/images/headshot/viet-contact.jpg"));
    photo = bytes.toString("base64");
  } catch {
    /* no photo file — the contact still works without one */
  }

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(name)}`,
    `ORG:${esc(card.org)}`,
    `TITLE:${esc(card.title)}`,
    `TEL;TYPE=CELL,VOICE:${card.phone}`,
    card.email ? `EMAIL;TYPE=INTERNET,WORK:${card.email}` : "",
    `URL:${siteConfig.url}`,
    isPublicUrl(links.linkedin) ? `X-SOCIALPROFILE;TYPE=linkedin:${links.linkedin}` : "",
    isPublicUrl(links.linkedin) ? `URL;TYPE=LinkedIn:${links.linkedin}` : "",
    `ADR;TYPE=WORK:;;;Minneapolis;MN;;USA`,
    `NOTE:${esc(`${card.title}. Turning ideas into real-world solutions. ${siteConfig.url}`)}`,
    photo ? `PHOTO;ENCODING=b;TYPE=JPEG:${photo}` : "",
    `REV:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`,
    "END:VCARD",
  ].filter(Boolean);

  const body = lines.map(fold).join("\r\n") + "\r\n";

  return new Response(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      // "inline" lets iOS Safari show the contact preview instead of a raw download.
      "Content-Disposition": 'inline; filename="Viet-Nguyen-Dau.vcf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
