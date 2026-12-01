import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ServiceIcon } from "@/components/service-icon";
import { StatusBadge } from "@/components/status-badge";
import { ConsultCta } from "@/components/sections/consult-cta";
import { Bento, ButtonLink, Container, Tile } from "@/components/ui";
import { brand } from "@/content/business";
import { siteConfig } from "@/content/profile";
import { getProject } from "@/content/projects";
import { getService, services } from "@/content/services";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: `${service.summary} VietBuilds serves businesses in Minneapolis, St. Paul and across the Twin Cities.`,
    alternates: { canonical: `/solutions/${service.slug}` },
    openGraph: { title: service.name, description: service.summary, url: `/solutions/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const work = service.work.map(getProject).filter((p) => p !== undefined);
  const url = `${siteConfig.url}/solutions/${service.slug}`;

  return (
    <article className="pt-3 sm:pt-4">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.summary,
            url,
            serviceType: service.name,
            provider: { "@type": "ProfessionalService", name: brand.name, url: siteConfig.url },
            areaServed: brand.areaServed.map((name) => ({ "@type": "Place", name })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Solutions", item: `${siteConfig.url}/solutions` },
              { "@type": "ListItem", position: 3, name: service.name, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Container>
        <Bento>
          {/* Title */}
          <Tile size="lg" className="flex flex-col justify-between gap-10 sm:col-span-6 lg:col-span-8 lg:p-12" animate index={0}>
            <Link href="/solutions" className="group inline-flex items-center gap-2 self-start text-[0.9375rem] text-ink-2 hover:text-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" /> All solutions
            </Link>
            <div>
              <p className="flex items-center gap-2 text-ink-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-signal-fill/15 text-signal">
                  <ServiceIcon icon={service.icon} className="size-4" />
                </span>
                {service.group}
              </p>
              <h1 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-balance">
                {service.name}
              </h1>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-2 text-pretty">{service.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact" data-track={`cta_book_service_${service.slug}`}>
                  Book a free consultation
                </ButtonLink>
              </div>
            </div>
          </Tile>

          {/* The problem, in the owner's words */}
          <Tile tone="cream" size="lg" className="flex flex-col justify-end sm:col-span-6 lg:col-span-4" animate index={1}>
            <p className="text-sm font-medium text-ink-3">Sound familiar?</p>
            <p className="mt-3 font-display text-[1.5rem] font-semibold leading-snug text-balance">{service.problem}</p>
          </Tile>
        </Bento>

        {/* How it works — a true sequence */}
        <section aria-labelledby="how-title" className="mt-16 sm:mt-24">
          <h2 id="how-title" className="px-1 text-[1.75rem] font-semibold sm:px-2 sm:text-[2.1rem]">
            How it works
          </h2>
          <ol className="mt-5 grid gap-3 sm:gap-4 lg:grid-cols-3">
            {service.howItWorks.map((step, i) => (
              <li key={step} className="grain spotlight scroll-rise relative flex flex-col gap-5 overflow-hidden rounded-tile bg-tile p-6 sm:p-7">
                <span className="font-display text-[3rem] font-semibold leading-none text-signal/35" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="text-[1.0625rem] leading-relaxed">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <Bento className="mt-3 sm:mt-4">
          <Tile className="sm:col-span-6 lg:col-span-4">
            <h2 className="text-xl font-semibold">Who it helps</h2>
            <ul className="mt-4">
              {service.whoFor.map((w) => (
                <li key={w} className="border-t border-hair py-3 text-ink-2 first:border-t-0">
                  {w}
                </li>
              ))}
            </ul>
          </Tile>
          <Tile className="sm:col-span-6 lg:col-span-4">
            <h2 className="text-xl font-semibold">What&apos;s included</h2>
            <ul className="mt-4 space-y-3">
              {service.included.map((w) => (
                <li key={w} className="flex gap-3 text-ink-2">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </Tile>
          <Tile className="sm:col-span-6 lg:col-span-4">
            <h2 className="text-xl font-semibold">Why it matters</h2>
            <ul className="mt-4">
              {service.value.map((w) => (
                <li key={w} className="border-t border-hair py-3 text-ink-2 first:border-t-0">
                  {w}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-3">Every project is scoped after a free consultation.</p>
          </Tile>
        </Bento>

        {/* Related work */}
        <section aria-labelledby="work-title" className="mt-16 sm:mt-24">
          <h2 id="work-title" className="px-1 text-[1.75rem] font-semibold sm:px-2 sm:text-[2.1rem]">
            Related work
          </h2>
          {work.length > 0 ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {work.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="grain spotlight relative flex h-full flex-col gap-3 overflow-hidden rounded-tile bg-tile p-6 transition-colors hover:bg-tile-2"
                  >
                    <span className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                      {p.status ? <StatusBadge status={p.status} /> : null}
                      {p.client ?? p.category}
                    </span>
                    <span className="font-display text-xl font-semibold">{p.title}</span>
                    <span className="text-[0.9375rem] text-ink-2">{p.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 max-w-[60ch] px-1 text-[1.0625rem] text-ink-2 sm:px-2">
              No published case study for this solution yet. We&apos;re happy to walk you through how we&apos;d approach it in a
              consultation.
            </p>
          )}
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mt-16 sm:mt-24">
          <h2 id="faq-title" className="px-1 text-[1.75rem] font-semibold sm:px-2 sm:text-[2.1rem]">
            Common questions
          </h2>
          <div className="mt-5 space-y-3">
            {service.faq.map((f) => (
              <details key={f.q} className="grain group relative overflow-hidden rounded-tile bg-tile p-6 open:bg-tile-2">
                <summary className="cursor-pointer list-none font-display text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="mr-3 inline-block text-signal transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                  {f.q}
                </summary>
                <p className="mt-3 max-w-[64ch] pl-7 text-[1.0625rem] leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
      <ConsultCta title={`Talk through ${service.name.toLowerCase()} for your business`} />
    </article>
  );
}
