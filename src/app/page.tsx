import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin, Phone, Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactPanel } from "@/components/contact-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  cities,
  contentPages,
  homePageSeo,
  realtor,
  services,
  testimonials,
} from "@/lib/site-data";
import {
  breadcrumbSchema,
  localBusinessSchema,
  realEstateAgentSchema,
  webPageSchema,
  webSiteSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata = buildMetadata(homePageSeo);

export default function HomePage() {
  const about = contentPages.find((page) => page.slug === "about");
  const serviceAreaNames = cities.map((city) => city.name).join(", ");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            localBusinessSchema(),
            webSiteSchema(),
            webPageSchema(homePageSeo),
            breadcrumbSchema([{ name: "Home", path: "/" }]),
          ]),
        }}
      />

      <section className="relative isolate overflow-hidden border-b border-ivory/10">
        <div className="grid min-h-[calc(92svh-6rem)] lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 flex flex-col justify-end bg-ink-1 px-4 py-16 sm:px-6 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
            <Reveal className="w-full max-w-2xl">
              <p className="eyebrow">REMAX Hallmark · Durham Region</p>
              <h1 className="mt-7 font-display fluid-hero font-normal text-ivory">
                Durham and GTA Realtor for
                <br />
                <em className="italic">long-term relationships.</em>
              </h1>
              <p className="mt-8 max-w-xl text-base font-light leading-8 text-ivory/75 sm:text-lg">
                Patient, residents-first practice across Pickering, Ajax, Whitby, Oshawa, Clarington, and Toronto —
                buying, selling, and pre-construction.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/home-evaluation">Free home valuation</ButtonLink>
                <ButtonLink href="/about" variant="secondary">
                  About Varun
                </ButtonLink>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-luxe text-ivory/70">
                <span>{realtor.yearsActive}+ years in Durham</span>
                <span aria-hidden="true" className="text-brass">·</span>
                <span>REMAX Hallmark First Group</span>
                <span aria-hidden="true" className="text-brass">·</span>
                <span>Resale & Pre-Construction</span>
              </div>
            </Reveal>
          </div>
          <div className="order-1 relative aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop"
              alt="Modern Durham Region home exterior"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Durham & GTA"
            title={`${cities.length} cities, one quiet practice.`}
            summary="Each city has its own market, its own streets, and its own buyer pool. Below, the cities I work in and the way I approach each."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cities.map((city, index) => (
            <Reveal key={city.slug} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-ivory/10 bg-ink-3">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={city.image}
                    alt={`${city.name}, Ontario`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-3 via-ink-3/20 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="eyebrow">{city.name}, ON</p>
                  <h3 className="mt-3 font-display text-2xl font-normal text-ivory">{city.highlight}</h3>
                  <p className="mt-4 line-clamp-3 text-sm font-light leading-7 text-ivory/65">
                    {city.marketBlurb}
                  </p>
                  <div className="mt-auto pt-7">
                    <Link
                      href={`/homes-for-sale-${city.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-brass transition hover:text-ivory"
                    >
                      Homes in {city.name}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink-2">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-28 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="The practice"
              title="What you'll get on the first call."
              summary="A clear read on where the market is, where you are, and what the next 30 days could look like — without trying to push you into a decision."
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <Reveal key={service.id}>
                <Link
                  href={service.id === "resale-sell" ? "/sellers" : service.id === "pre-construction" ? "/pre-construction" : service.id === "resale-buy" ? "/buyers" : "/about"}
                  className="group block h-full rounded-sm border border-ivory/10 bg-ink-3 p-7 transition hover:border-brass/50"
                >
                  <p className="eyebrow">{service.shortLabel}</p>
                  <h3 className="mt-4 font-display text-2xl font-normal text-ivory">{service.label}</h3>
                  <p className="mt-3 text-sm font-light leading-7 text-ivory/65">{service.summary}</p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brass">
                    Read more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-ink-2">
        <div className="mx-auto grid max-w-7xl gap-0 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {[
            { label: "Years serving Durham & GTA", value: `${realtor.yearsActive}+`, icon: Award },
            { label: serviceAreaNames, value: `${cities.length}`, icon: MapPin },
            { label: "Direct call & WhatsApp", value: realtor.directPhoneDisplay, icon: Phone },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-ivory/10 py-10 lg:border-r lg:px-8 lg:last:border-r-0"
            >
              <stat.icon className="h-5 w-5 text-brass" aria-hidden="true" />
              <p className="mt-6 font-display text-4xl font-normal text-ivory sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 max-w-xs text-sm font-light leading-6 text-ivory/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {about ? (
        <section className="mx-auto grid max-w-7xl gap-14 px-4 py-28 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={about.heroImage}
              alt={`${realtor.name}, REMAX Hallmark Durham realtor`}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="self-center">
            <p className="eyebrow">About Varun</p>
            <h2 className="mt-5 font-display fluid-h2 font-normal text-ivory">
              {about.title}
            </h2>
            <p className="mt-7 text-base font-light leading-8 text-ivory/70 sm:text-lg">
              {about.body[0]}
            </p>
            <ButtonLink href="/about" variant="secondary" className="mt-10">
              Read more about Varun
            </ButtonLink>
          </Reveal>
        </section>
      ) : null}

      <section className="border-y border-ivory/10 bg-ink-2">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What clients say after they have the keys."
              summary="Buyer, seller, and investor experiences from across Durham."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.slice(0, 6).map((testimonial) => (
              <Reveal key={testimonial.clientName}>
                <article className="h-full rounded-sm border border-ivory/10 bg-ink-3 p-7">
                  <div className="flex gap-1 text-brass" aria-label="Five star review">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-5 text-sm font-light leading-7 text-ivory/80">
                    “{testimonial.quote}”
                  </p>
                  <p className="mt-6 text-sm font-medium text-ivory">{testimonial.clientName}</p>
                  <p className="text-xs uppercase tracking-luxe text-brass">
                    {testimonial.transactionType === "both"
                      ? "Buyer & Seller"
                      : testimonial.transactionType === "buyer"
                        ? "Buyer"
                        : "Seller"}{" "}
                    · {testimonial.city}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/testimonials" variant="secondary">
              All testimonials
            </ButtonLink>
          </div>
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
