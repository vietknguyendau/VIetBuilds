import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/instrument-sans";
import { Analytics } from "@vercel/analytics/next";
import { AssistWidget } from "@/components/assist-widget";
import { TrackClicks } from "@/components/analytics";
import { MotionEffects } from "@/components/motion-effects";
import { SiteFooter } from "@/components/site-footer";
import { ViewTransitions } from "next-view-transitions";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { brand } from "@/content/business";
import { profile, siteConfig } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${brand.name}` },
  description: siteConfig.description,
  applicationName: brand.name,
  authors: [{ name: brand.founder }],
  creator: brand.founder,
  keywords: [
    "VietBuilds",
    "AI receptionist Minneapolis",
    "online booking for salons",
    "custom software Minneapolis",
    "business automation Twin Cities",
    "small business websites Minnesota",
    "employee training platform",
    "AI solutions consulting",
  ],
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#12271b" },
  ],
};

// Runs before paint so a saved theme applies without a flash.
// Dark is the signature look; visitors can switch to light and it's remembered.
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}})()`;

// Structured data: the business, its founder, and the website (helps local search).
const founder = {
  "@type": "Person",
  "@id": `${siteConfig.url}/#founder`,
  name: brand.founder,
  jobTitle: brand.founderTitle,
  url: `${siteConfig.url}/about`,
  image: `${siteConfig.url}/images/headshot/viet-square.jpg`,
  sameAs: [profile.links.linkedin, profile.links.github].filter(Boolean),
};

const businessJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#business`,
    name: brand.name,
    slogan: brand.tagline,
    description: brand.mission,
    url: siteConfig.url,
    logo: `${siteConfig.url}/qr/icon-512.png`,
    image: `${siteConfig.url}/opengraph-image`,
    telephone: profile.card.phone,
    founder,
    // A service-area business: city-level address only, no street address.
    address: { "@type": "PostalAddress", addressLocality: "Minneapolis", addressRegion: "MN", addressCountry: "US" },
    areaServed: brand.areaServed.map((name) => ({ "@type": "Place", name })),
    knowsAbout: ["AI receptionists", "Appointment scheduling", "Custom software", "Business process automation", "Websites"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: brand.name,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}/#business` },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={businessJsonLd} />
      </head>
      <body className="min-h-dvh">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <MotionEffects />
        <TrackClicks />
        <Analytics />
        <AssistWidget />
      </body>
    </html>
    </ViewTransitions>
  );
}
