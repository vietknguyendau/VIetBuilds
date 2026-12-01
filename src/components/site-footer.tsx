import { Link } from "next-view-transitions";
import { brand } from "@/content/business";
import { services } from "@/content/services";
import { BrandMark } from "./brand-mark";
import { SocialLinks } from "./social-links";
import { Container } from "./ui";

const company = [
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer className="pb-10 pt-16 sm:pt-24">
      <Container>
        <div className="grid gap-10 border-t border-hair px-1 pt-10 sm:px-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-3 font-display text-xl font-semibold tracking-tight">{brand.tagline}</p>
            <p className="mt-2 max-w-[42ch] text-[0.9375rem] text-ink-2">{brand.mission}</p>
            <p className="mt-4 text-sm text-ink-3">{brand.area}</p>
            <SocialLinks className="mt-5" />
          </div>
          <nav aria-label="Solutions">
            <p className="text-sm font-medium text-ink-3">Solutions</p>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="text-ink-2 hover:text-ink">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="text-sm font-medium text-ink-3">Company</p>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-ink-2 hover:text-ink">
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/card" className="text-ink-2 hover:text-ink">
                  Save my contact card
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 px-1 text-sm text-ink-3 sm:px-2">
          © {new Date().getFullYear()} {brand.name}. Founded by {brand.founder}.
        </p>
      </Container>
    </footer>
  );
}
