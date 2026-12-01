import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { Mail, MapPin, MessageSquareText, Phone, UserPlus } from "lucide-react";
import type { ReactNode } from "react";
import { LinkedInIcon } from "@/components/icons";
import { Container, Tile } from "@/components/ui";
import { profile } from "@/content/profile";
import { cn, isPublicUrl } from "@/lib/utils";

/**
 * Digital business card — the page the QR code on the printed card opens.
 * One job: get Viet's contact onto the visitor's phone in one tap, then invite them to look around.
 */
export const metadata: Metadata = {
  title: "Contact card",
  description: `Save ${profile.name}'s contact: ${profile.card.title}.`,
  alternates: { canonical: "/card" },
  // Keep the phone-number page out of search results; it's meant for people holding the card.
  robots: { index: false, follow: true },
};

export default function CardPage() {
  const { card, links, headshot, name, location } = profile;
  const [first, ...restParts] = name.split(" ");
  const rest = restParts.join(" ");
  // Pre-written text the visitor can edit before sending. Their number comes through automatically.
  // "?&body=" is the form that works on both iPhone and Android.
  const introText = `Hi ${first}! This is [your name] from [company]. We met at [where]. My email is [email].`;
  const textMeHref = `sms:${card.phone}?&body=${encodeURIComponent(introText)}`;

  return (
    <div className="pt-3 sm:pt-6">
      <Container className="max-w-[520px]">
        <Tile size="lg" className="p-3 sm:p-3" animate index={0}>
          {/* Photo */}
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.5rem] bg-spruce-800">
            {headshot.portrait ? (
              <Image
                src={headshot.portrait}
                alt={headshot.alt}
                fill
                priority
                sizes="(min-width: 560px) 500px, 100vw"
                className="object-cover object-[50%_18%]"
              />
            ) : null}
          </div>

          {/* Identity */}
          <div className="px-4 pb-3 pt-6 sm:px-6">
            <span className="inline-block rounded-full bg-signal-fill px-3 py-1 font-display text-sm font-semibold text-on-signal">
              {card.org}
            </span>
            <h1 className="mt-4 text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.025em]">
              {/* keep the hyphenated surname together on narrow phones */}
              {first} <span className="whitespace-nowrap">{rest}</span>
            </h1>
            <p className="mt-2 text-lg text-ink-2">{card.title}</p>
            <p className="mt-2 flex items-center gap-1.5 text-[0.9375rem] text-ink-3">
              <MapPin className="size-4 text-signal" aria-hidden="true" />
              {location}
            </p>
          </div>
        </Tile>

        {/* Primary action */}
        <a
          href="/card/viet-nguyen-dau.vcf"
          className="tile-in mt-3 flex w-full items-center justify-center gap-2.5 rounded-full bg-signal-fill px-6 py-[1.125rem] font-display text-lg font-semibold text-on-signal shadow-[0_14px_30px_-16px_rgba(242,179,61,0.8)] transition-[filter,transform] hover:brightness-105 active:translate-y-px"
          style={{ ["--i" as string]: 1 }}
        >
          <UserPlus className="size-5" aria-hidden="true" />
          Save my contact
        </a>
        <p className="mt-2 text-center text-sm text-ink-2 text-balance">Opens your phone&apos;s &ldquo;Add contact&rdquo; screen, already filled in.</p>

        {/* Their info → Viet, by text */}
        <a
          href={textMeHref}
          className="tile-in mt-4 flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-signal-fill px-6 py-4 font-display text-lg font-semibold text-ink transition-colors hover:bg-signal-fill/10 active:translate-y-px"
          style={{ ["--i" as string]: 1 }}
        >
          <MessageSquareText className="size-5 text-signal" aria-hidden="true" />
          Text me your info
        </a>
        <p className="mt-2 text-center text-sm text-ink-2 text-balance">
          Opens a message to me with a quick intro ready to fill in.
        </p>

        {/* Quick actions */}
        <ul
          className={cn("tile-in mt-5 grid gap-3", card.email || isPublicUrl(links.linkedin) ? "grid-cols-2" : "grid-cols-1")}
          style={{ ["--i" as string]: 2 }}
        >
          <Action href={`tel:${card.phone}`} icon={<Phone className="size-5" />} label="Call" detail={card.phoneDisplay} />
          {card.email ? (
            <Action href={`mailto:${card.email}`} icon={<Mail className="size-5" />} label="Email" detail={card.email} />
          ) : null}
          {isPublicUrl(links.linkedin) ? (
            <Action href={links.linkedin} external icon={<LinkedInIcon className="size-5" />} label="LinkedIn" detail="Connect" />
          ) : null}
        </ul>

        {/* Then: the work */}
        <Link
          href="/#projects"
          className="grain spotlight tile-in group relative mt-3 block overflow-hidden rounded-tile bg-tile-2 p-6 transition-colors hover:bg-tile"
          style={{ ["--i" as string]: 3 }}
        >
          <span className="text-sm text-ink-3">Nice to meet you</span>
          <span className="mt-1 block font-display text-2xl font-semibold tracking-tight">See what I&apos;ve built</span>
          <span className="mt-1 block text-[0.9375rem] text-ink-2">
            Apps for small businesses, leagues, and everyday life.
          </span>
        </Link>
      </Container>
    </div>
  );
}

function Action({
  href,
  icon,
  label,
  detail,
  external,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  detail: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(
          "grain spotlight relative flex h-full flex-col gap-3 overflow-hidden rounded-tile bg-tile p-5 transition-colors hover:bg-tile-2",
        )}
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-signal-fill/15 text-signal" aria-hidden="true">
          {icon}
        </span>
        <span>
          <span className="block font-display text-lg font-semibold">{label}</span>
          <span className="block truncate text-sm text-ink-3">{detail}</span>
        </span>
      </a>
    </li>
  );
}
