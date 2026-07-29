import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactPanel } from "@/components/contact-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cities, getCity, getNeighbourhood, neighbourhoods } from "@/lib/site-data";
import { breadcrumbSchema, neighbourhoodPlaceSchema, realEstateAgentSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return neighbourhoods.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const neighbourhood = getNeighbourhood(slug);
  if (!neighbourhood) return {};
  return buildMetadata(neighbourhood.seo);
}

export default async function NeighbourhoodPage({ params }: PageProps) {
  const { slug } = await params;
  const neighbourhood = getNeighbourhood(slug);
  if (!neighbourhood) notFound();

  const parentCity = getCity(neighbourhood.citySlug);
  const siblingNeighbourhoods = neighbourhoods.filter(
    (n) => n.citySlug === neighbourhood.citySlug && n.slug !== neighbourhood.slug,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(neighbourhood.seo),
            neighbourhoodPlaceSchema(neighbourhood, parentCity),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: parentCity?.name ?? "Durham", path: `/homes-for-sale-${neighbourhood.citySlug}` },
              { name: neighbourhood.name, path: neighbourhood.seo.path },
            ]),
          ]),
        }}
      />

      <section className="relative isolate overflow-hidden border-b border-ivory/10">
        <div className="grid min-h-[62vh] lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 flex flex-col justify-end bg-ink-1 px-4 py-16 sm:px-6 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
            <Reveal className="w-full max-w-2xl">
              <p className="eyebrow">{parentCity?.name ?? "Durham"} · Neighbourhood guide</p>
              <h1 className="mt-6 font-display fluid-hero font-normal text-ivory">
                {neighbourhood.name}
              </h1>
              <p className="mt-7 max-w-2xl text-base font-light leading-8 text-ivory/75 sm:text-lg">
                {neighbourhood.vibe}
              </p>
            </Reveal>
          </div>
          <div className="order-1 relative aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-full">
            <Image
              src={neighbourhood.heroImage}
              alt={`${neighbourhood.name}, ${parentCity?.name ?? "Durham"}`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        <Reveal>
          <div className="sticky top-32 grid gap-7">
            <div>
              <p className="eyebrow">Price range</p>
              <p className="mt-3 font-display text-2xl font-normal leading-tight text-ivory">
                {neighbourhood.priceRange}
              </p>
            </div>
            <div>
              <p className="eyebrow">Commute</p>
              <p className="mt-3 text-sm font-light leading-7 text-ivory/70">{neighbourhood.commuteBlurb}</p>
            </div>
            <div>
              <p className="eyebrow">Schools</p>
              <p className="mt-3 text-sm font-light leading-7 text-ivory/70">{neighbourhood.schoolsBlurb}</p>
            </div>
            <ButtonLink href="/home-evaluation">Free home valuation</ButtonLink>
          </div>
        </Reveal>

        <Reveal className="grid gap-7 text-base font-light leading-9 text-ivory/80 sm:text-lg">
          <p>
            {neighbourhood.name} sits within {parentCity?.name ?? "Durham"}, and like every neighbourhood in the
            region, it has its own buyer pool and its own rhythm. The notes below come from spending time on these
            streets, not from a marketing brochure.
          </p>
          <p>{parentCity?.marketBlurb}</p>
          <div>
            <h2 className="font-display text-2xl font-normal text-ivory">Nearby amenities</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {neighbourhood.nearbyAmenities.map((amenity) => (
                <li key={amenity} className="flex gap-3 text-sm font-light text-ivory/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {siblingNeighbourhoods.length ? (
        <section className="border-y border-ivory/10 bg-ink-2">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={`More in ${parentCity?.name ?? "Durham"}`}
              title="Other neighbourhood guides in this city"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {siblingNeighbourhoods.map((n) => (
                <Link
                  key={n.slug}
                  href={n.seo.path}
                  className="group flex h-full flex-col rounded-sm border border-ivory/10 bg-ink-3 p-6 transition hover:border-brass/40"
                >
                  <p className="eyebrow">{parentCity?.name}</p>
                  <h3 className="mt-3 font-display text-xl font-normal text-ivory">{n.name}</h3>
                  <p className="mt-3 line-clamp-3 text-sm font-light leading-7 text-ivory/65">{n.vibe}</p>
                  <p className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-medium text-brass">
                    Read the guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Durham and GTA service area"
          title="Looking in another city?"
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/homes-for-sale-${c.slug}`}
              className="group flex items-center justify-between gap-3 rounded-sm border border-ivory/10 bg-ink-3 px-5 py-4 transition hover:border-brass/50"
            >
              <span className="text-sm font-medium text-ivory">{c.name}</span>
              <ArrowRight className="h-4 w-4 text-ivory/40 transition group-hover:translate-x-0.5 group-hover:text-brass" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
