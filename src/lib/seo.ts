import type { Metadata } from "next";
import type { SeoPage } from "@/lib/types";
import { realtor } from "@/lib/site-data";
import { absoluteUrl } from "@/lib/utils";

export function buildMetadata(page: SeoPage): Metadata {
  const title = page.title;
  const description = page.description;
  const image = absoluteUrl(page.image, realtor.baseUrl);

  return {
    title,
    description,
    keywords: page.keywords,
    metadataBase: new URL(realtor.baseUrl),
    alternates: {
      canonical: page.path,
    },
    openGraph: {
      title,
      description,
      url: page.path,
      siteName: realtor.name,
      locale: "en_CA",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${realtor.name} — REMAX Hallmark Durham and GTA Realtor`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    other: {
      "geo.region": "CA-ON",
      "geo.placename": "Durham Region, Greater Toronto Area",
      "business:contact_data:locality": realtor.office.city,
      "business:contact_data:region": realtor.office.region,
      "business:contact_data:country_name": "Canada",
      "real-estate-service-area": "Pickering, Ajax, Whitby, Oshawa, Clarington, Toronto, Durham Region, GTA",
    },
  };
}
