export type Realtor = {
  name: string;
  title: string;
  brokerage: string;
  brokeragePhone: string;
  directPhone: string;
  directPhoneDisplay: string;
  email: string;
  office: {
    address: string;
    city: string;
    region: string;
    postal: string;
    country: string;
    mapsUrl: string;
  };
  remaxAgentUrl: string;
  recoLicense: string;
  designations: string[];
  yearsActive: number;
  headshot: string;
  baseUrl: string;
  bio: string;
  instagram?: string;
  instagramUrl?: string;
  tiktok?: string;
  tiktokUrl?: string;
  youtube?: string;
  youtubeUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
};

export type SeoPage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  image: string;
  priority: number;
};

export type City = {
  name: string;
  slug: string;
  region: "ON";
  country: "CA";
  neighbourhoods: string[];
  marketBlurb: string;
  avgPriceCopy: string;
  highlight: string;
  image: string;
};

export type Intent = "buyer" | "seller" | "investor" | "branded";

export type FaqItem = { q: string; a: string };

export type RealEstateService = {
  id: "resale-buy" | "resale-sell" | "pre-construction" | "realtor";
  slugPrefix: string;
  label: string;
  shortLabel: string;
  keyword: string;
  intent: Intent;
  headline: string;
  summary: string;
  conversionAngle: string;
  proofPoints: string[];
  image: string;
  primaryCta: "home-value" | "contact";
};

export type ProgrammaticPage = {
  slug: string;
  path: string;
  city: City;
  service: RealEstateService;
  seo: SeoPage;
  faqs: FaqItem[];
};

export type Neighbourhood = {
  slug: string;
  name: string;
  citySlug: string;
  vibe: string;
  priceRange: string;
  schoolsBlurb: string;
  commuteBlurb: string;
  nearbyAmenities: string[];
  heroImage: string;
  seo: SeoPage;
};

export type Testimonial = {
  clientName: string;
  transactionType: "buyer" | "seller" | "both";
  city: string;
  quote: string;
  date?: string;
};

export type ContentPage = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  heroImage: string;
  body: string[];
  sections: Array<{
    title: string;
    body: string;
    points?: string[];
  }>;
  seo: SeoPage;
};

export type HomeValueSubmission = {
  address: string;
  name: string;
  phone: string;
  email: string;
  propertyType: "Detached" | "Semi-Detached" | "Townhouse" | "Condo" | "Other";
  sqftTier: "<1000" | "1000-1500" | "1500-2000" | "2000-3000" | "3000+";
  bedrooms: "1" | "2" | "3" | "4" | "5+";
  timeline: "ASAP" | "1-3 months" | "3-6 months" | "6-12 months" | "Just curious";
  notes?: string;
  caslConsent: true;
  website?: string;
};
