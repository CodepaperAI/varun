import { cities, realtor, regionalServiceAreas, services } from "@/lib/site-data";
import type { City, FaqItem, Neighbourhood, ProgrammaticPage, SeoPage } from "@/lib/types";
import { modifiedIso, postDescription, postPath, type UpliftPost } from "@/lib/uplift";
import { absoluteUrl } from "@/lib/utils";

function structuredArea(name: string) {
  const city = cities.find((item) => item.name === name);

  if (city) {
    return {
      "@type": "City",
      name: city.name,
      addressRegion: city.region,
      addressCountry: city.country,
    };
  }

  return {
    "@type": name === "GTA East" ? "Place" : "AdministrativeArea",
    name,
    addressRegion: "ON",
    addressCountry: "CA",
  };
}

const SERVICE_AREAS = [...regionalServiceAreas, ...cities.map((city) => city.name)].map(structuredArea);

function audienceFor(page: ProgrammaticPage) {
  switch (page.service.intent) {
    case "buyer":
      return "Home buyers";
    case "seller":
      return "Home sellers";
    case "investor":
      return "Pre-construction investors";
    case "branded":
    default:
      return "Real estate clients";
  }
}

function serviceOutputFor(page: ProgrammaticPage) {
  switch (page.service.id) {
    case "resale-buy":
      return "Curated home shortlist, private showings, comparable analysis, and offer strategy";
    case "resale-sell":
      return "Private home valuation, pricing strategy, listing preparation, and negotiation";
    case "pre-construction":
      return "Pre-construction launch access, deposit review, rental viability, and investor read";
    case "realtor":
    default:
      return "Local real estate representation for buying, selling, and pre-construction";
  }
}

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
    areaServed: SERVICE_AREAS,
    knowsAbout: [
      ...services.map((service) => service.label),
      "Durham Region real estate",
      "Greater Toronto Area real estate",
      "GTA East pre-construction",
      "Home valuation",
      "Buyer representation",
      "Seller representation",
      ...cities.map((city) => `${city.name} real estate`),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Durham and GTA real estate services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.label,
          serviceType: service.keyword,
          areaServed: SERVICE_AREAS,
        },
      })),
    },
    sameAs: [
      realtor.instagramUrl,
      realtor.tiktokUrl,
      realtor.youtubeUrl,
      realtor.facebookUrl,
      realtor.linkedinUrl,
    ].filter(Boolean),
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
    "@id": `${absoluteUrl(page.path, realtor.baseUrl)}#service`,
    name: `${page.service.label} in ${page.city.name}`,
    alternateName: [
      `${page.city.name} ${page.service.keyword}`,
      `${page.city.name} real estate services`,
      `${page.city.name} Realtor`,
    ],
    provider: {
      "@id": `${realtor.baseUrl}/#agent`,
    },
    areaServed: structuredArea(page.city.name),
    serviceType: page.service.label,
    category: "Real estate services",
    description: page.seo.description,
    image: absoluteUrl(page.service.image, realtor.baseUrl),
    url: absoluteUrl(page.path, realtor.baseUrl),
    audience: {
      "@type": "Audience",
      audienceType: audienceFor(page),
    },
    serviceOutput: serviceOutputFor(page),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${realtor.baseUrl}/#website`,
    name: `${realtor.name} Real Estate`,
    url: realtor.baseUrl,
    inLanguage: "en-CA",
    publisher: {
      "@id": `${realtor.baseUrl}/#agent`,
    },
    about: [
      "Durham Region real estate",
      "Greater Toronto Area real estate",
      "Buying a home",
      "Selling a home",
      "Home valuation",
      "Pre-construction projects",
    ],
  };
}

export function webPageSchema(page: SeoPage) {
  const url = absoluteUrl(page.path, realtor.baseUrl);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-CA",
    isPartOf: {
      "@id": `${realtor.baseUrl}/#website`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(page.image, realtor.baseUrl),
    },
  };
}

export function neighbourhoodPlaceSchema(neighbourhood: Neighbourhood, city?: City) {
  const url = absoluteUrl(neighbourhood.seo.path, realtor.baseUrl);

  return {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${url}#place`,
    name: city ? `${neighbourhood.name}, ${city.name}` : neighbourhood.name,
    url,
    description: neighbourhood.vibe,
    image: absoluteUrl(neighbourhood.heroImage, realtor.baseUrl),
    address: {
      "@type": "PostalAddress",
      addressLocality: city?.name ?? "Durham Region",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    containedInPlace: city
      ? {
          "@type": "City",
          name: city.name,
          addressRegion: city.region,
          addressCountry: city.country,
        }
      : structuredArea("Durham Region"),
  };
}

export function blogPostingSchema(post: UpliftPost) {
  const url = absoluteUrl(postPath(post), realtor.baseUrl);
  const { meta } = post;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    headline: post.title,
    description: postDescription(post),
    image: post.featuredImage ? [post.featuredImage] : undefined,
    datePublished: post.publishDate ?? post.createdAt,
    dateModified: modifiedIso(post),
    author: post.authorName
      ? { "@type": "Person", name: post.authorName, url: post.authorUrl }
      : { "@id": `${realtor.baseUrl}/#agent` },
    publisher: { "@id": `${realtor.baseUrl}/#agent` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: meta.articleSection ?? post.categories[0],
    keywords: meta.keywords.length ? meta.keywords.join(", ") : undefined,
    inLanguage: "en-CA",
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
