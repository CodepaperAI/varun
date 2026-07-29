import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check, ExternalLink, MapPin, Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactPanel } from "@/components/contact-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { ContentPage, FaqItem, ProgrammaticPage } from "@/lib/types";
import {
  cities,
  contentPages,
  getContentPage,
  getProgrammaticPage,
  getSeo,
  neighbourhoods,
  programmaticPages,
  realtor,
  services,
  testimonials,
} from "@/lib/site-data";
import {
  breadcrumbSchema,
  faqSchema,
  localRealEstateServiceSchema,
  realEstateAgentSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const contentSlugs = contentPages.map((page) => ({ slug: page.slug }));
  const programmaticSlugs = programmaticPages.map((page) => ({ slug: page.slug }));
  return [...contentSlugs, ...programmaticSlugs];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seo = getSeo(slug);

  if (!seo) {
    return {};
  }

  return buildMetadata(seo);
}

export default async function PublicPage({ params }: PageProps) {
  const { slug } = await params;

  const programmatic = getProgrammaticPage(slug);
  if (programmatic) {
    return <ProgrammaticTemplate page={programmatic} />;
  }

  const content = getContentPage(slug);
  if (content) {
    if (slug === "home-evaluation") return <HomeEvaluationTemplate page={content} />;
    if (slug === "testimonials") return <TestimonialsTemplate page={content} />;
    if (slug === "contact") return <ContactTemplate page={content} />;
    return <ContentTemplate page={content} />;
  }

  notFound();
}

function PageHero({
  eyebrow,
  title,
  summary,
  image,
  italicWord,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  italicWord?: string;
}) {
  const titleParts = italicWord && title.includes(italicWord) ? title.split(italicWord) : null;

  return (
    <section className="relative isolate overflow-hidden border-b border-ivory/10">
      <div className="grid min-h-[62vh] lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 flex flex-col justify-end bg-ink-1 px-4 py-16 sm:px-6 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
          <Reveal className="w-full max-w-2xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-6 font-display fluid-hero font-normal text-ivory">
              {titleParts ? (
                <>
                  {titleParts[0]}
                  <em className="italic">{italicWord}</em>
                  {titleParts[1]}
                </>
              ) : (
                title
              )}
            </h1>
            {summary ? (
              <p className="mt-7 max-w-2xl text-base font-light leading-8 text-ivory/75 sm:text-lg">
                {summary}
              </p>
            ) : null}
          </Reveal>
        </div>
        <div className="order-1 relative aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-full">
          <Image
            src={image}
            alt={title}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function ProgrammaticTemplate({ page }: { page: ProgrammaticPage }) {
  const { city, service } = page;
  const siblingCities = cities.filter((c) => c.slug !== city.slug);
  const localNeighbourhoods = neighbourhoods.filter((n) => n.citySlug === city.slug);
  const cityTestimonials = testimonials.filter((t) => t.city === city.name);
  const cityHeadline = `${service.label} in ${city.name}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(page.seo),
            localRealEstateServiceSchema(page),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: cityHeadline, path: page.path },
            ]),
            faqSchema(page.faqs),
          ]),
        }}
      />

      <PageHero
        eyebrow={`${city.name}, ON · ${service.shortLabel}`}
        title={cityHeadline}
        summary={service.headline}
        image={service.image}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        <Reveal>
          <div className="sticky top-32">
            <p className="eyebrow">{city.name} market</p>
            <h2 className="mt-5 font-display text-3xl font-normal leading-tight text-ivory sm:text-4xl">
              {city.highlight}
            </h2>
            <p className="mt-7 text-sm font-light leading-7 text-ivory/65">{city.avgPriceCopy}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink
                href={service.primaryCta === "home-value" ? "/home-evaluation" : "/contact"}
              >
                {service.primaryCta === "home-value" ? "Free home valuation" : "Talk to Varun"}
              </ButtonLink>
              <Link
                href={realtor.remaxAgentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-ivory/20 px-5 text-sm font-medium text-ivory transition hover:border-brass/60 hover:text-brass"
              >
                Live listings on REMAX
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="grid gap-7 text-base font-light leading-8 text-ivory/75 sm:text-lg">
          <p className="text-xl text-ivory/90 sm:text-2xl">{service.conversionAngle}</p>
          <p>{city.marketBlurb}</p>
          <p>
            {service.id === "resale-buy" ? (
              <>
                Common search starting points in {city.name} include {city.neighbourhoods.slice(0, 4).join(", ")}.
                Each has its own buyer pool, commute pattern, and inventory pace — the first 20-minute call narrows
                where you should actually start touring.
              </>
            ) : service.id === "resale-sell" ? (
              <>
                A correct list price in {city.name} is built from six-month comparables in your specific pocket — not
                averages from {siblingCities.map((c) => c.name).slice(0, 2).join(" or ")}. The valuation request on this
                page returns a private range within one business day.
              </>
            ) : service.id === "pre-construction" ? (
              <>
                Active {city.name} launches change month to month. I keep a current list with deposit structure,
                assignment terms, and rental viability for each, so the recommendation isn&apos;t just &quot;this is new&quot; —
                it&apos;s &quot;here&apos;s why this one is worth your deposit and these aren&apos;t.&quot;
              </>
            ) : (
              <>
                Working with a {city.name}-focused realtor matters more than most clients expect. The difference
                between {city.neighbourhoods[0]} and {city.neighbourhoods[1]} buyer pools shapes pricing, timing,
                and the offer strategy.
              </>
            )}
          </p>
        </Reveal>
      </section>

      <section className="border-y border-ivory/10 bg-ink-2">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The work"
            title={`How I work in ${city.name}`}
            summary={`Four ways the practice shows up specifically in ${city.name}.`}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {service.proofPoints.map((point) => (
              <article
                key={point}
                className="flex gap-4 rounded-sm border border-ivory/10 bg-ink-3 p-6"
              >
                <Check className="mt-1 h-5 w-5 shrink-0 text-brass" aria-hidden="true" />
                <p className="text-sm font-light leading-7 text-ivory/80">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {localNeighbourhoods.length ? (
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${city.name} neighbourhoods`}
            title="Where buyers actually start looking."
            summary={`${city.name} isn't one market — it's many. The neighbourhood guides below break down the streets, schools, and commute for each pocket.`}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {localNeighbourhoods.map((n) => (
              <Link
                key={n.slug}
                href={n.seo.path}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-ivory/10 bg-ink-3 transition hover:border-brass/40"
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <Image
                    src={n.heroImage}
                    alt={n.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow">{city.name}</p>
                  <h3 className="mt-3 font-display text-xl font-normal text-ivory">{n.name}</h3>
                  <p className="mt-3 line-clamp-3 text-sm font-light leading-7 text-ivory/65">{n.vibe}</p>
                  <p className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-medium text-brass">
                    Read the guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-y border-ivory/10 bg-ink-2">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common questions"
            title={`${city.name} ${service.shortLabel.toLowerCase()} FAQs`}
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {page.faqs.map((faq) => (
              <FaqCard key={faq.q} item={faq} />
            ))}
          </div>
        </div>
      </section>

      {cityTestimonials.length ? (
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${city.name} clients`}
            title="What clients in this city say."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {cityTestimonials.map((t) => (
              <article key={t.clientName} className="rounded-sm border border-ivory/10 bg-ink-3 p-7">
                <div className="flex gap-1 text-brass" aria-label="Five star review">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-5 text-sm font-light leading-7 text-ivory/80">“{t.quote}”</p>
                <p className="mt-6 text-sm font-medium text-ivory">{t.clientName}</p>
                <p className="text-xs uppercase tracking-luxe text-brass">
                  {t.transactionType === "both" ? "Buyer & Seller" : t.transactionType === "buyer" ? "Buyer" : "Seller"}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Other service areas"
          title="Compare across Durham and the GTA."
          summary="Same practice, applied across each city and service area."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {siblingCities.map((c) => (
            <Link
              key={c.slug}
              href={`/${service.slugPrefix}-${c.slug}`}
              className="group flex items-center justify-between gap-3 rounded-sm border border-ivory/10 bg-ink-3 px-5 py-4 transition hover:border-brass/50"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-ivory">
                <MapPin className="h-4 w-4 text-brass" aria-hidden="true" />
                {service.shortLabel === "Buy"
                  ? `${c.name} homes`
                  : service.shortLabel === "Sell"
                    ? `Sell in ${c.name}`
                    : service.shortLabel === "Pre-Con"
                      ? `${c.name} pre-con`
                      : `${c.name} realtor`}
              </span>
              <ArrowRight className="h-4 w-4 text-ivory/40 transition group-hover:translate-x-0.5 group-hover:text-brass" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <ContactPanel />
    </>
  );
}

function FaqCard({ item }: { item: FaqItem }) {
  return (
    <details className="group rounded-sm border border-ivory/10 bg-ink-3 p-6 open:bg-ink-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ivory">
        <span>{item.q}</span>
        <span className="text-brass transition group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      <p className="mt-5 text-sm font-light leading-7 text-ivory/75">{item.a}</p>
    </details>
  );
}

function ContentTemplate({ page }: { page: ContentPage }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(page.seo),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: page.eyebrow, path: page.seo.path },
            ]),
          ]),
        }}
      />

      <PageHero eyebrow={page.eyebrow} title={page.title} summary={page.summary} image={page.heroImage} />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
        <Reveal>
          <div className="sticky top-32">
            <p className="eyebrow">{page.eyebrow}</p>
            <p className="mt-5 text-sm font-light leading-7 text-ivory/55">
              {realtor.name}, REMAX Hallmark First Group Realty — serving Whitby, Oshawa, Ajax, Pickering,
              Clarington, Toronto, and the GTA.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href="/home-evaluation">Home valuation</ButtonLink>
              <Link
                href={`tel:${realtor.directPhone}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-ivory/20 px-5 text-sm font-medium text-ivory transition hover:border-brass/60 hover:text-brass"
              >
                Call {realtor.directPhoneDisplay}
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="grid gap-7 text-base font-light leading-9 text-ivory/80 sm:text-lg">
          {page.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      {page.sections.length ? (
        <section className="border-y border-ivory/10 bg-ink-2">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
            {page.sections.map((section) => (
              <Reveal key={section.title}>
                <article className="h-full rounded-sm border border-ivory/10 bg-ink-3 p-7">
                  <h2 className="font-display text-3xl font-normal text-ivory">{section.title}</h2>
                  <p className="mt-5 text-sm font-light leading-7 text-ivory/75">{section.body}</p>
                  {section.points ? (
                    <ul className="mt-6 grid gap-3 text-sm font-light text-ivory/80">
                      {section.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {page.slug === "buyers" || page.slug === "sellers" || page.slug === "pre-construction" ? (
        <CrossLinkBlock kind={page.slug as "buyers" | "sellers" | "pre-construction"} />
      ) : null}

      <ContactPanel />
    </>
  );
}

function CrossLinkBlock({ kind }: { kind: "buyers" | "sellers" | "pre-construction" }) {
  const service =
    kind === "buyers"
      ? services.find((s) => s.id === "resale-buy")
      : kind === "sellers"
        ? services.find((s) => s.id === "resale-sell")
        : services.find((s) => s.id === "pre-construction");

  if (!service) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="By city"
        title={`${service.label} across Durham and the GTA`}
        summary="One practice, applied across each city and service area."
      />
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cities.map((city) => (
          <Link
            key={city.slug}
            href={`/${service.slugPrefix}-${city.slug}`}
            className="group flex items-center justify-between gap-3 rounded-sm border border-ivory/10 bg-ink-3 px-5 py-4 transition hover:border-brass/50"
          >
            <span className="text-sm font-medium text-ivory">{city.name}</span>
            <ArrowRight className="h-4 w-4 text-ivory/40 transition group-hover:translate-x-0.5 group-hover:text-brass" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function HomeEvaluationTemplate({ page }: { page: ContentPage }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(page.seo),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Home valuation", path: "/home-evaluation" },
            ]),
          ]),
        }}
      />
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        summary={page.summary}
        image={page.heroImage}
        italicWord="really?"
      />
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        {page.body.map((paragraph) => (
          <p key={paragraph} className="mb-6 text-base font-light leading-9 text-ivory/80 sm:text-lg">
            {paragraph}
          </p>
        ))}
      </section>
      <ContactPanel />
    </>
  );
}

function TestimonialsTemplate({ page }: { page: ContentPage }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(page.seo),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Testimonials", path: "/testimonials" },
            ]),
          ]),
        }}
      />
      <PageHero eyebrow={page.eyebrow} title={page.title} summary={page.summary} image={page.heroImage} />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t) => (
            <article key={t.clientName} className="rounded-sm border border-ivory/10 bg-ink-3 p-7">
              <div className="flex gap-1 text-brass" aria-label="Five star review">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 text-sm font-light leading-7 text-ivory/85">“{t.quote}”</p>
              <p className="mt-6 text-sm font-medium text-ivory">{t.clientName}</p>
              <p className="text-xs uppercase tracking-luxe text-brass">
                {t.transactionType === "both" ? "Buyer & Seller" : t.transactionType === "buyer" ? "Buyer" : "Seller"}{" "}
                · {t.city}
              </p>
            </article>
          ))}
        </div>
      </section>
      <ContactPanel />
    </>
  );
}

function ContactTemplate({ page }: { page: ContentPage }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(page.seo),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ]),
        }}
      />
      <PageHero eyebrow={page.eyebrow} title={page.title} summary={page.summary} image={page.heroImage} />
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-base font-light leading-9 text-ivory/80 sm:text-lg">{page.body[0]}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`tel:${realtor.directPhone}`}
            className="inline-flex h-12 items-center gap-2 rounded-sm bg-ivory px-6 text-sm font-medium text-ink-1 transition hover:bg-brass hover:text-ivory"
          >
            Call {realtor.directPhoneDisplay}
          </Link>
          <Link
            href={`mailto:${realtor.email}`}
            className="inline-flex h-12 items-center gap-2 rounded-sm border border-ivory/20 px-6 text-sm font-medium text-ivory transition hover:border-brass/60 hover:text-brass"
          >
            Email Varun
          </Link>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
