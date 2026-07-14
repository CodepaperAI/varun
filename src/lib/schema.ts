import { cities, realtor, services } from "@/lib/site-data";
import type { FaqItem, ProgrammaticPage } from "@/lib/types";
import { absoluteUrl } from "@/lib/utils";

const SERVICE_AREAS = cities.map((city) => city.name);

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${realtor.baseUrl}/#agent`,
    name: realtor.name,
    image: absoluteUrl(realtor.headshot, realtor.baseUrl),
    url: realtor.baseUrl,
    telephone: realtor.directPhone,
    email: realtor.email,
    description: realtor.bio,
    jobTitle: realtor.title,
    worksFor: {
      "@type": "RealEstateAgent",
      name: realtor.brokerage,
      telephone: realtor.brokeragePhone,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: realtor.office.address,
      addressLocality: realtor.office.city,
      addressRegion: realtor.office.region,
      postalCode: realtor.office.postal,
      addressCountry: realtor.office.country,
    },
    areaServed: SERVICE_AREAS.map((name) => ({
      "@type": "City",
      name,
      addressRegion: "ON",
      addressCountry: "CA",
    })),
    knowsAbout: services.map((service) => service.label),
    sameAs: [realtor.instagramUrl, realtor.facebookUrl, realtor.linkedinUrl].filter(Boolean),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${realtor.baseUrl}/#business`,
    name: `${realtor.name} — ${realtor.brokerage}`,
    image: absoluteUrl(realtor.headshot, realtor.baseUrl),
    url: realtor.baseUrl,
    telephone: realtor.directPhone,
    email: realtor.email,
    description: realtor.bio,
    address: {
      "@type": "PostalAddress",
      streetAddress: realtor.office.address,
      addressLocality: realtor.office.city,
      addressRegion: realtor.office.region,
      postalCode: realtor.office.postal,
      addressCountry: realtor.office.country,
    },
    areaServed: SERVICE_AREAS,
    priceRange: "$$",
  };
}

export function localRealEstateServiceSchema(page: ProgrammaticPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${page.service.label} in ${page.city.name}`,
    provider: {
      "@id": `${realtor.baseUrl}/#agent`,
    },
    areaServed: {
      "@type": "City",
      name: page.city.name,
      addressRegion: page.city.region,
      addressCountry: page.city.country,
    },
    serviceType: page.service.label,
    description: page.seo.description,
    image: absoluteUrl(page.service.image, realtor.baseUrl),
    url: absoluteUrl(page.path, realtor.baseUrl),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, realtor.baseUrl),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
