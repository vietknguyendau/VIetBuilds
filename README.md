# VietBuilds — vietnguyendau.com

Business website for **VietBuilds** (AI solutions, custom software and business automation), founded by Viet Nguyen-Dau.
Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Lucide** icons, deployed on **Vercel**.

> All copy lives in `src/content/`. Most updates never touch a component.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build      # production build (static pages + one server action)
npm run typecheck
```

Requires Node 20+.

## Content model (`src/content/`)

| File | What it holds |
|---|---|
| `business.ts` | Brand (name, founder, tagline, service area, `bookingUrl`), hero copy, the 7 business challenges, the 7-step process, "Why VietBuilds" |
| `services.ts` | The 9 solutions. Each one generates `/solutions/[slug]` with its FAQ and JSON-LD |
| `projects.ts` | Work entries. Each one generates `/work/[slug]` |
| `profile.ts` | Site URL and title, contact details, headshot, digital card fields |
| `experience.ts` | Career timeline on /about |

### Honest status rules for work

- `status` must be one of: Live, Active pilot, In development, Prototype, Concept, Internal tool, Private.
- `client` is a **generic description** ("A Minneapolis barbershop and salon"), never a company name, unless the client has approved being named.
- `intendedOutcomes` are goals. `verifiedResults` stays empty until there are real numbers. Never invent testimonials or metrics.
- `status: "Private"` hides an entry from the site and the sitemap.

## Pages

`/` · `/solutions` · `/solutions/[slug]` · `/work` · `/work/[slug]` · `/about` · `/contact` · `/contact/thanks` · `/privacy` · `/card` · `/qr`

Insights is left out of the nav until the first post exists.

## Consultation form

`src/app/actions/contact.ts` validates the intake, filters spam (honeypot, a 4-second time trap and a rate limit), then:

1. Saves the request to Postgres if `DATABASE_URL` is set. The table is created automatically; see `db/schema.sql`.
2. Emails Viet, and sends the visitor a confirmation, if the Resend variables are set.

If neither is configured, the form asks visitors to call or text instead, so no request is lost silently.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.vietnguyendau.com` |
| `DATABASE_URL` | Neon Postgres (add it through the Vercel → Neon integration) |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM_EMAIL` | A sender on a domain verified in Resend, e.g. `VietBuilds <hello@vietnguyendau.com>` |
| `CONTACT_TO_EMAIL` | The inbox that receives consultation requests |

## Booking page (`/book`)

A built-in scheduler on top of Google Calendar. Visitors see open times (your hours in `booking` in `business.ts`, minus anything busy on your calendar), pick one, and get a Google Calendar invite with a Meet link (or a phone call). Every booking is re-checked against the calendar before it's saved.

One-time setup:

1. In Google Cloud Console, create a project, enable the **Google Calendar API**, and set up the OAuth consent screen (External). Add yourself as a test user, then **publish the app**: in Testing mode the connection expires after 7 days.
2. Create an OAuth client ID (Web application) with these redirect URIs:
   `https://www.vietnguyendau.com/api/google/callback` (and the preview URL's `/api/google/callback` if you'll connect from a preview).
3. In Vercel add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `BOOKING_ADMIN_KEY` (any long random string), then redeploy.
4. Visit `/api/google/connect?key=<BOOKING_ADMIN_KEY>`, approve access, and copy the token it shows into Vercel as `GOOGLE_REFRESH_TOKEN`. Redeploy.

Optional: `GOOGLE_CALENDAR_ID` (default `primary`), and `GOOGLE_BUSY_CALENDAR_IDS` (comma-separated extra calendars that should block time). Until Google is connected, `/book` points people to the consultation form. To preview it locally, run with `BOOKING_DEMO=1`.

## Analytics

`@vercel/analytics` records page views. Any element with `data-track="event_name"` sends a custom event when clicked, and `/contact/thanks` records `consultation_submitted`. Custom events need a Vercel Pro plan.

## SEO

- Structured data: ProfessionalService and WebSite (every page), plus Service, BreadcrumbList and FAQPage on the solution pages.
- Open Graph images are generated per solution and per work page (`src/lib/og.tsx`).
- `sitemap.ts` lists every public page.
- Redirects in `next.config.ts`: old `/projects/*` URLs go to `/work/*`, and `vietbuilds.vercel.app` goes to the custom domain.

## Design system

Colors, type and radii live in `src/app/globals.css` (`@theme`). Forest green, golden amber and ivory/sage, light and dark mode. **Do not change the tokens.** If text needs more contrast, use a stronger existing token (`text-ink-2`) instead.

## Deploying

Work on a feature branch. Vercel builds a preview for every push; review it, then merge to `main` for production.
