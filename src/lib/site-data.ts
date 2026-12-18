import type {
  City,
  ContentPage,
  FaqItem,
  Neighbourhood,
  ProgrammaticPage,
  Realtor,
  RealEstateService,
  SeoPage,
  Testimonial,
} from "@/lib/types";

export const realtor: Realtor = {
  name: "Varun Kalia",
  title: "REALTOR®",
  brokerage: "REMAX Hallmark First Group Realty Ltd., Brokerage",
  brokeragePhone: "(647) 354-8090",
  directPhone: "+16473548090",
  directPhoneDisplay: "(647) 354-8090",
  email: "Realtorvarunkalia@gmail.com",
  office: {
    address: "1154 Kingston Rd",
    city: "Pickering",
    region: "ON",
    postal: "L1V 2W9",
    country: "CA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=1154%20Kingston%20Rd%2C%20Pickering%2C%20ON%20L1V%202W9",
  },
  remaxAgentUrl: "https://www.remax.ca/find-a-real-estate-agent",
  recoLicense: "[NEEDS-CONFIRM]",
  designations: ["REMAX Hallmark", "Durham Region Specialist"],
  yearsActive: 5,
  headshot: "/images/varun-kalia.jpg",
  baseUrl: "https://varunkalia.ca",
  bio: "Varun Kalia is a Durham Region REALTOR® with REMAX Hallmark First Group Realty, helping buyers, sellers, and pre-construction investors across Whitby, Oshawa, Ajax, Pickering, and Clarington. He brings a residents-first lens to every transaction: neighbourhood knowledge, calm negotiation, and a process that protects your timeline.",
  instagram: "varunkaliarealtor",
  instagramUrl: "https://www.instagram.com/varunkaliarealtor/reels/",
  tiktok: "realtorvarunkalia",
  tiktokUrl: "https://www.tiktok.com/@realtorvarunkalia",
  youtube: "Realtor.varunkalia",
  youtubeUrl: "https://www.youtube.com/@Realtor.varunkalia",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Buyers", href: "/buyers" },
  { label: "Sellers", href: "/sellers" },
  { label: "Pre-Construction", href: "/pre-construction" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const regionalServiceAreas = ["Durham Region", "Greater Toronto Area", "GTA East"] as const;

export const cities: City[] = [
  {
    name: "Pickering",
    slug: "pickering",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "Pickering Village",
      "Bay Ridges",
      "West Shore",
      "Rosebank",
      "Liverpool",
      "Duffin Heights",
    ],
    marketBlurb:
      "Pickering combines a heritage core in Pickering Village with the long-term growth story of the Seaton development on its northern edge. With direct 401 access, the Pickering GO station, and Durham Live entertainment district adding jobs, the city is one of the GTA's most watched commuter markets.",
    avgPriceCopy:
      "Liverpool and West Shore family homes set the median; Bay Ridges condos and the Seaton new-build corridor offer wide entry points.",
    highlight: "Heritage village meets the Seaton growth corridor.",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2000&auto=format&fit=crop",
  },
  {
    name: "Ajax",
    slug: "ajax",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "South Ajax",
      "Central Ajax",
      "Westney Heights",
      "Audley",
      "Nottingham",
      "Riverside",
    ],
    marketBlurb:
      "Ajax is a planned lakefront community named for the WWII HMS Ajax, with a tightly knit south-end waterfront, a fast-growing north end along Taunton, and a major transit advantage thanks to the Ajax GO station. Buyer demand is shaped by Toronto-commuter families who want detached homes within an hour of the city core.",
    avgPriceCopy:
      "South Ajax lakefront homes trade at a premium; Audley and Nottingham new builds anchor the family-home median.",
    highlight: "Lakefront living with a 50-minute Union Station commute.",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2000&auto=format&fit=crop",
  },
  {
    name: "Whitby",
    slug: "whitby",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "Brooklin",
      "Downtown Whitby",
      "Port Whitby",
      "Pringle Creek",
      "Williamsburg",
      "Rolling Acres",
    ],
    marketBlurb:
      "Whitby balances mature lakeside neighbourhoods with the rapidly growing community of Brooklin to the north. Inventory ranges from postwar bungalows near downtown to new-build executive homes in Williamsburg and Brooklin, with strong demand from Toronto commuters drawn to GO Transit access and the Whitby Shores waterfront.",
    avgPriceCopy:
      "Detached homes in Whitby typically trade between the high six figures and the low seven figures, with Brooklin and Whitby Shores commanding premiums.",
    highlight: "Lakeside heritage meeting north-end growth.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2000&auto=format&fit=crop",
  },
  {
    name: "Oshawa",
    slug: "oshawa",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "North Oshawa",
      "Lakeview",
      "Samac",
      "McLaughlin",
      "Donevan",
      "Eastdale",
    ],
    marketBlurb:
      "Oshawa is Durham Region's largest city and its most accessible entry point — a university town built on automotive heritage that has reinvented itself around Ontario Tech, Trent Durham, and steady residential investment. The north end keeps producing new family communities while the lakefront and downtown core are seeing meaningful renewal.",
    avgPriceCopy:
      "Oshawa remains the most affordable Durham city for first-time buyers, with detached homes in mature pockets often listing below the regional median.",
    highlight: "Durham's most affordable detached market.",
    image:
      "https://images.unsplash.com/photo-1597047084897-51e81819a499?q=80&w=2000&auto=format&fit=crop",
  },
  {
    name: "Clarington",
    slug: "clarington",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "Bowmanville",
      "Courtice",
      "Newcastle",
      "Orono",
      "Northglen",
      "Liberty Crossing",
    ],
    marketBlurb:
      "Clarington stretches across Bowmanville, Courtice, Newcastle, and Orono — a municipality where suburban growth meets working farms and conservation lands. The Highway 418 extension and the planned GO Train extension east of Oshawa have pushed Clarington firmly into the GTA commuter belt.",
    avgPriceCopy:
      "Bowmanville new builds and Courtice family homes lead the resale market; Newcastle and Orono offer larger lots at a relative discount.",
    highlight: "Suburban growth at the eastern edge of the GTA.",
    image:
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    name: "Toronto",
    slug: "toronto",
    region: "ON",
    country: "CA",
    neighbourhoods: [
      "Scarborough",
      "East York",
      "North York",
      "Etobicoke",
      "Downtown",
      "The Beaches",
    ],
    marketBlurb:
      "Toronto is the centre of the GTA and the anchor every Durham buyer benchmarks against. From downtown condo investments to family detached homes in Scarborough and East York, the city's submarkets each move on their own rhythm — and a Durham realtor with Toronto reach can compare both sides of the 401 honestly.",
    avgPriceCopy:
      "Toronto pricing spans the widest range in the GTA — entry-level condos through multi-million-dollar detached. Submarket selection drives the budget conversation more than the city average ever could.",
    highlight: "Where the GTA market is written.",
    image:
      "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?q=80&w=2000&auto=format&fit=crop",
  },
];

const PROOF_BUYER = [
  "Neighbourhood-first searches grounded in lived knowledge of Durham streets",
  "Pre-listing tours, comparable analysis, and bidding strategy on every property of interest",
  "Mortgage, inspector, and lawyer introductions — never a closed referral fee",
  "Transparent communication, with weekly status notes during your search",
];

const PROOF_SELLER = [
  "Custom pricing strategy backed by 6-month comparables in your immediate pocket",
  "Pre-list staging guidance and photography that competes with new construction",
  "Multi-channel exposure: MLS, REMAX network, social, and direct neighbour outreach",
  "Negotiation that protects your timeline as much as your final number",
];

const PROOF_PRE_CON = [
  "Access to platinum-tier pre-construction allocations across Durham launches",
  "Honest evaluation of assignment risk, deposit structure, and occupancy carrying costs",
  "Cash-flow modelling for investors weighing pre-con vs resale",
  "Closing-day support and rental-readiness if you intend to lease post-occupancy",
];

const PROOF_BRANDED = [
  "Local realtor with REMAX Hallmark's national resource base behind every deal",
  "Five years of Durham-first practice — Whitby, Oshawa, Ajax, Pickering, Clarington, and GTA clients",
  "Same realtor on every call, viewing, and showing — not handed to a junior",
  "A process designed around your timeline, not your realtor's quarter",
];

export const services: RealEstateService[] = [
  {
    id: "resale-buy",
    slugPrefix: "homes-for-sale",
    label: "Homes for sale",
    shortLabel: "Buy",
    keyword: "homes for sale",
    intent: "buyer",
    headline: "Buy a Durham or GTA home with a realtor who lives the market.",
    summary:
      "Patient, residents-first buyer representation across Durham and the GTA — from first showings to closing day. No pressure, no shortcuts.",
    conversionAngle:
      "Start your search with a realtor who already knows the streets you'll be touring. Tell me what you're looking for and I'll send a curated shortlist within 24 hours.",
    proofPoints: PROOF_BUYER,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2000&auto=format&fit=crop",
    primaryCta: "contact",
  },
  {
    id: "resale-sell",
    slugPrefix: "sell-your-home",
    label: "Sell your home",
    shortLabel: "Sell",
    keyword: "sell your home",
    intent: "seller",
    headline: "Sell your Durham home with a clear strategy and a clean process.",
    summary:
      "Most homes sell on three things: price, presentation, and the right window. We get all three right before the sign goes up.",
    conversionAngle:
      "Request a no-obligation home valuation. I'll review 6-month comparables in your pocket and share a private, honest range — not an inflated wish number.",
    proofPoints: PROOF_SELLER,
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop",
    primaryCta: "home-value",
  },
  {
    id: "pre-construction",
    slugPrefix: "pre-construction-projects",
    label: "Pre-construction projects",
    shortLabel: "Pre-Con",
    keyword: "pre-construction projects",
    intent: "investor",
    headline: "Pre-construction in Durham and the GTA, evaluated like an investment.",
    summary:
      "Access to platinum allocations across Durham and GTA launches, with an honest read on assignment risk, deposit structure, and rental viability.",
    conversionAngle:
      "I'll send you the current platinum-tier launches in your target city and a one-page cash-flow read on the ones worth your deposit.",
    proofPoints: PROOF_PRE_CON,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop",
    primaryCta: "contact",
  },
  {
    id: "realtor",
    slugPrefix: "realtor",
    label: "Durham & GTA Realtor",
    shortLabel: "Realtor",
    keyword: "realtor",
    intent: "branded",
    headline: "Durham and GTA Realtor focused on long-term relationships.",
    summary:
      "Five years of Durham practice, REMAX Hallmark's resources, and a process built around your timeline — not the next quarter's targets.",
    conversionAngle:
      "Have a half-hour? Tell me where you are in the process — buying, selling, considering — and I'll show you how the next 30 days could look.",
    proofPoints: PROOF_BRANDED,
    image:
      "/images/varun-kalia.jpg",
    primaryCta: "contact",
  },
];

function buildSeo(args: {
  slug: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  image: string;
  priority: number;
}): SeoPage {
  return args;
}

function buildFaqs(service: RealEstateService, city: City): FaqItem[] {
  const top = city.neighbourhoods.slice(0, 4).join(", ");

  switch (service.id) {
    case "resale-buy":
      return [
        {
          q: `Which ${city.name} neighbourhoods should I start with?`,
          a: `Most ${city.name} buyer searches start with ${top}. The right starting point depends on your commute, school priorities, and how long you plan to hold — we'll narrow it on a 20-minute call.`,
        },
        {
          q: `What is the buying process like in ${city.name}?`,
          a: `Once we've defined your criteria I send a curated shortlist within 24 hours, book private showings, prepare comparables for each property of interest, and structure offers to protect your conditions. Closing typically runs 30 to 90 days from accepted offer.`,
        },
        {
          q: `Do you only represent buyers in ${city.name}?`,
          a: `${city.marketBlurb} I work across all of Durham Region — Whitby, Oshawa, Ajax, Pickering, and Clarington — so we can compare ${city.name} against neighbouring markets if it makes sense for you.`,
        },
      ];
    case "resale-sell":
      return [
        {
          q: `How is my ${city.name} home valued?`,
          a: `${city.avgPriceCopy} I price your home on six-month comparables in your specific pocket — not city-wide averages. The home valuation request below gets you a private, honest range within 24 hours.`,
        },
        {
          q: `What does the listing process look like?`,
          a: `Pre-list staging guidance, professional photography, MLS and REMAX network exposure, social campaigns, and direct neighbour outreach. Most ${city.name} listings see meaningful traffic in the first 7 to 10 days — we plan the offer window around that.`,
        },
        {
          q: `Will I be working directly with Varun?`,
          a: `Yes. Every showing, every offer call, every status update — same realtor. No handoffs to a junior team member.`,
        },
      ];
    case "pre-construction":
      return [
        {
          q: `Why pre-construction in ${city.name}?`,
          a: `${city.marketBlurb} For investors, pre-construction in ${city.name} lets you lock today's price for delivery 24 to 60 months out, with deposit installments instead of a single closing payment.`,
        },
        {
          q: `Do I need to put my full deposit down upfront?`,
          a: `No. Most Durham launches structure deposits across 5 to 7 installments — typically 5 percent at signing, then staged payments leading to occupancy. I'll model the cash flow before you sign.`,
        },
        {
          q: `What is platinum-tier access?`,
          a: `Platinum is the first allocation window — best floor plans, best pricing, before the broker and public releases. I have platinum access on most active ${city.name} launches.`,
        },
      ];
    case "realtor":
    default:
      return [
        {
          q: `Why a ${city.name} realtor versus a Toronto-based agent?`,
          a: `${city.marketBlurb} A Durham-based realtor knows the difference between a ${top.split(", ")[0]} sale and a ${top.split(", ")[1]} sale — pricing, buyer pool, and timeline.`,
        },
        {
          q: `What does the first conversation look like?`,
          a: `A 20- to 30-minute call to understand where you are in the process and what the next 30 days could look like. No paperwork, no commitment.`,
        },
        {
          q: `Are you full-time?`,
          a: `Yes. Real estate is my full-time practice — calls, viewings, and offer negotiations happen during the hours that fit your schedule, not just business hours.`,
        },
      ];
  }
}

function buildProgrammaticKeywords(service: RealEstateService, city: City): string[] {
  const cityName = city.name.toLowerCase();
  const neighbourhoodKeywords = city.neighbourhoods.slice(0, 3).flatMap((neighbourhood) => {
    const area = neighbourhood.toLowerCase();
    return [`${area} homes for sale`, `${area} real estate`, `${area} realtor`];
  });

  const commonKeywords = [
    `${service.keyword} ${cityName}`,
    `${service.keyword} ${cityName} ontario`,
    `${cityName} realtor`,
    `${cityName} real estate agent`,
    `${cityName} real estate`,
    `${cityName} homes`,
    `${cityName} homes for sale`,
    `${realtor.name.toLowerCase()} ${cityName}`,
    "durham region realtor",
    "durham and gta realtor",
    "gta realtor",
    "remax hallmark realtor",
  ];

  const serviceKeywords =
    service.id === "resale-buy"
      ? [
          `buy home ${cityName}`,
          `${cityName} houses for sale`,
          `${cityName} townhomes for sale`,
          `${cityName} first time buyer realtor`,
        ]
      : service.id === "resale-sell"
        ? [
            `sell home ${cityName}`,
            `home valuation ${cityName}`,
            `what is my ${cityName} home worth`,
            `${cityName} listing agent`,
            `list house ${cityName}`,
          ]
        : service.id === "pre-construction"
          ? [
              `pre construction ${cityName}`,
              `${cityName} pre construction condos`,
              `${cityName} new condos`,
              `${cityName} new homes`,
              `platinum access ${cityName}`,
            ]
          : [
              `${cityName} remax realtor`,
              `${cityName} real estate services`,
              `${cityName} buyer agent`,
              `${cityName} seller agent`,
              `${cityName} pre construction realtor`,
            ];

  return Array.from(new Set([...serviceKeywords, ...commonKeywords, ...neighbourhoodKeywords]));
}

function buildProgrammaticPage(service: RealEstateService, city: City): ProgrammaticPage {
  const slug = `${service.slugPrefix}-${city.slug}`;
  const path = `/${slug}`;
  const title =
    service.id === "resale-sell"
      ? `Sell Your Home in ${city.name}, ON | ${realtor.name}`
      : service.id === "pre-construction"
        ? `Pre-Construction Projects in ${city.name}, ON | ${realtor.name}`
        : service.id === "realtor"
          ? `${city.name} Realtor | Durham & GTA | ${realtor.name}`
          : `Homes for Sale in ${city.name}, ON | ${realtor.name}`;

  const description =
    service.id === "resale-sell"
      ? `Selling in ${city.name}? Get a private home valuation and listing strategy from ${realtor.name}, serving ${city.name}, Durham Region and the GTA.`
      : service.id === "pre-construction"
        ? `Pre-construction projects in ${city.name}: platinum access, deposit review, and investor reads from ${realtor.name}, Durham and GTA Realtor.`
        : service.id === "realtor"
          ? `${realtor.name} is a Durham and GTA Realtor helping buyers, sellers, and investors in ${city.name} with resale and pre-construction.`
          : `Browse ${city.name} homes for sale with ${realtor.name}, REMAX Hallmark Realtor serving ${city.name}, Durham Region and the GTA.`;

  return {
    slug,
    path,
    city,
    service,
    seo: buildSeo({
      slug,
      path,
      title,
      description,
      keywords: buildProgrammaticKeywords(service, city),
      image: service.image,
      priority: 0.8,
    }),
    faqs: buildFaqs(service, city),
  };
}

export const programmaticPages: ProgrammaticPage[] = services.flatMap((service) =>
  cities.map((city) => buildProgrammaticPage(service, city)),
);

export const neighbourhoods: Neighbourhood[] = [
  {
    slug: "brooklin",
    name: "Brooklin",
    citySlug: "whitby",
    vibe: "Heritage village core with new-build family streets pushing north.",
    priceRange: "Mid-$900K to $1.6M for detached, townhomes from the high $700Ks.",
    schoolsBlurb:
      "Catchments include Meadowcrest PS and Brooklin HS, with strong French immersion enrolment across the area.",
    commuteBlurb:
      "401 access via Baldwin or Anderson, GO Transit from Whitby station — about 60 minutes to Union by train.",
    nearbyAmenities: [
      "Brooklin Memorial Park",
      "Heber Down Conservation Area",
      "Brooklin Town Centre shops",
      "Brooklin Community Centre",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-brooklin",
      path: "/communities/brooklin",
      title: "Brooklin Neighbourhood Guide | Varun Kalia",
      description:
        "A practical guide to buying or selling in Brooklin — schools, commute, price range, and the streets to know. From Varun Kalia, REMAX Hallmark Whitby realtor.",
      keywords: ["brooklin homes", "brooklin realtor", "brooklin whitby", "brooklin neighbourhood guide"],
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "courtice",
    name: "Courtice",
    citySlug: "clarington",
    vibe: "Suburban Clarington with strong family appeal and conservation green space.",
    priceRange: "Detached from the low $800Ks; newer Northglen builds trend higher.",
    schoolsBlurb:
      "Catchments include Dr. G.J. MacGillivray PS and Courtice Secondary, with French immersion options.",
    commuteBlurb:
      "Direct 401 access at Courtice Road; future GO extension to Bowmanville will improve transit.",
    nearbyAmenities: [
      "South Courtice Arena",
      "Darlington Provincial Park (nearby)",
      "Courtice Community Complex",
      "Highway 418 connection",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-courtice",
      path: "/communities/courtice",
      title: "Courtice Neighbourhood Guide | Varun Kalia",
      description:
        "Courtice neighbourhood guide — family streets, schools, commute, and the streets to know. From Varun Kalia, REMAX Hallmark Clarington realtor.",
      keywords: ["courtice homes", "courtice realtor", "courtice clarington", "courtice neighbourhood"],
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "bowmanville",
    name: "Bowmanville",
    citySlug: "clarington",
    vibe: "Historic downtown surrounded by fast-growing family subdivisions.",
    priceRange: "Detached from the mid-$700Ks; Liberty Crossing executive homes trend higher.",
    schoolsBlurb:
      "Catchments include Vincent Massey PS and Bowmanville High School, with growing French immersion demand.",
    commuteBlurb:
      "Highway 401 access; Highway 418 connects to the 407 ETR; Bowmanville GO station planned.",
    nearbyAmenities: [
      "Bowmanville Creek Conservation",
      "Historic downtown King Street",
      "Bowmanville Indoor Soccer",
      "Garnet B. Rickard Recreation Complex",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-bowmanville",
      path: "/communities/bowmanville",
      title: "Bowmanville Neighbourhood Guide | Varun Kalia",
      description:
        "Bowmanville neighbourhood guide — historic downtown to growing family subdivisions. From Varun Kalia, REMAX Hallmark Clarington realtor.",
      keywords: ["bowmanville homes", "bowmanville realtor", "bowmanville clarington"],
      image:
        "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "north-oshawa",
    name: "North Oshawa",
    citySlug: "oshawa",
    vibe: "Newer family communities anchored by Ontario Tech and Durham College.",
    priceRange: "Detached from the high $700Ks; townhomes and condos from the high $500Ks.",
    schoolsBlurb:
      "Strong catchments around Maxwell Heights SS and Coronation PS; proximity to Ontario Tech University.",
    commuteBlurb:
      "407 ETR and Highway 7 access; Oshawa GO station via Simcoe St; campus shuttle services.",
    nearbyAmenities: [
      "Ontario Tech University",
      "Durham College",
      "Costco North Oshawa",
      "Civic Auditorium and trails",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-north-oshawa",
      path: "/communities/north-oshawa",
      title: "North Oshawa Neighbourhood Guide | Varun Kalia",
      description:
        "North Oshawa guide — newer family communities anchored by Ontario Tech. From Varun Kalia, REMAX Hallmark Oshawa realtor.",
      keywords: ["north oshawa homes", "north oshawa realtor", "oshawa university area"],
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "pickering-village",
    name: "Pickering Village",
    citySlug: "ajax",
    vibe: "Heritage main-street core inside Ajax — restaurants, brick storefronts, mature trees.",
    priceRange: "Detached from the mid-$900Ks; semis and townhomes from the low $800Ks.",
    schoolsBlurb:
      "Catchments include Pickering Village PS and Ajax High School; French immersion options nearby.",
    commuteBlurb:
      "Ajax GO station 5 minutes south; Highway 401 access at Westney Rd.",
    nearbyAmenities: [
      "Pickering Village heritage main street",
      "Greenwood Conservation Area (nearby)",
      "St. Francis Centre arts venue",
      "Duffins Creek trails",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-pickering-village",
      path: "/communities/pickering-village",
      title: "Pickering Village Neighbourhood Guide | Varun Kalia",
      description:
        "Pickering Village (in Ajax) — heritage main street, mature trees, family streets. From Varun Kalia, REMAX Hallmark Ajax realtor.",
      keywords: ["pickering village ajax", "pickering village homes", "ajax heritage"],
      image:
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "ajax-south",
    name: "South Ajax",
    citySlug: "ajax",
    vibe: "Lakefront family neighbourhoods with trail access and a 50-minute commute to Toronto.",
    priceRange: "Detached lakefront from $1.1M+; off-water family homes from the high $800Ks.",
    schoolsBlurb:
      "Catchments include Lakeside PS and Pickering High; strong elementary French immersion options.",
    commuteBlurb:
      "Ajax GO station; Highway 401 at Westney Rd or Salem Rd; Lake Ontario waterfront trail.",
    nearbyAmenities: [
      "Ajax Waterfront Park",
      "Veterans Point Gardens",
      "Rotary Park Skatepark",
      "Pat Bayly Square downtown",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=2000&auto=format&fit=crop",
    seo: buildSeo({
      slug: "communities-ajax-south",
      path: "/communities/ajax-south",
      title: "South Ajax Neighbourhood Guide | Varun Kalia",
      description:
        "South Ajax — lakefront family streets, trail access, fast Toronto commute. From Varun Kalia, REMAX Hallmark Ajax realtor.",
      keywords: ["south ajax homes", "south ajax realtor", "ajax lakefront"],
      image:
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
];

export const testimonials: Testimonial[] = [
  {
    clientName: "Priya & Rohan M.",
    transactionType: "buyer",
    city: "Whitby",
    quote:
      "Varun walked us through three neighbourhoods over a weekend and never pushed us. We ended up in Brooklin and have been here two years now.",
  },
  {
    clientName: "Daniel S.",
    transactionType: "seller",
    city: "Oshawa",
    quote:
      "Honest read on what my home was actually worth — not the inflated number two other agents quoted me. Sold in eight days for over asking.",
  },
  {
    clientName: "Aman K.",
    transactionType: "buyer",
    city: "Ajax",
    quote:
      "First-time buyer with a lot of questions. Varun answered every one of them on a Sunday afternoon. Closed on our place in South Ajax this past spring.",
  },
  {
    clientName: "Lisa & Marc T.",
    transactionType: "both",
    city: "Pickering",
    quote:
      "Sold our Pickering Village starter home and bought our forever home in Liverpool with Varun. Same realtor on both sides, calm through every step.",
  },
  {
    clientName: "Ravi P.",
    transactionType: "buyer",
    city: "Clarington",
    quote:
      "Investor purchase in Courtice. Varun ran the cash flow with me before I even signed the agreement. Tenants moved in 30 days after closing.",
  },
  {
    clientName: "Jennifer H.",
    transactionType: "seller",
    city: "Whitby",
    quote:
      "Staging guidance was unfussy and effective. Photographer made the place look like a magazine spread. Offer over asking on day six.",
  },
  {
    clientName: "Karan & Simran G.",
    transactionType: "buyer",
    city: "Pickering",
    quote:
      "We were torn between Pickering and Ajax. Varun gave us an honest read on both and we landed in Liverpool. No regrets.",
  },
  {
    clientName: "Theresa O.",
    transactionType: "seller",
    city: "Oshawa",
    quote:
      "Lakefront condo sale during a slow stretch. Varun ran the numbers, set the right price, and kept me informed the whole way.",
  },
];

export const contentPages: ContentPage[] = [
  {
    slug: "about",
    eyebrow: "About",
    title: "Five years in Durham. Hundreds of conversations. One quiet practice.",
    summary:
      "Varun Kalia is a REMAX Hallmark Realtor serving Durham Region and the GTA — Whitby, Oshawa, Ajax, Pickering, Clarington, and Toronto — with a residents-first approach to every transaction.",
    heroImage:
      "/images/varun-kalia.jpg",
    body: [
      "I grew up watching Durham Region change — Brooklin from a village to a community, Ajax from a planned town to a lakefront destination, North Oshawa from farmland to a university city. Real estate here isn't an abstraction for me; it's the streets I drive every day.",
      "After five years of practice, the pattern I've kept is simple: same realtor on every call, no handoffs, no pressure, and a process designed around your timeline instead of mine. That's what brings clients back, and what brings their friends and family back.",
      "I'm with REMAX Hallmark First Group Realty — one of the largest brokerage networks in the country — but the work itself is unfussy and one-on-one. If you're starting to think about buying, selling, or considering pre-construction, the first step is a 20-minute conversation. No paperwork. No commitment.",
    ],
    sections: [
      {
        title: "What you'll get on the first call",
        body: "A clear read on where the market is, where you are, and what the next 30 days could look like — without trying to push you into a decision.",
        points: [
          "Honest take on your timeline and what's realistic",
          "Comparables and street-level context for the area you're considering",
          "Introductions to mortgage, legal, and inspection professionals if needed",
        ],
      },
      {
        title: "Where I work",
        body: "Durham Region and the GTA — Whitby, Oshawa, Ajax, Pickering, Clarington, and Toronto. Pre-construction launches across the GTA East corridor. Listings primarily resale, with selective pre-construction allocations for investors.",
      },
    ],
    seo: buildSeo({
      slug: "about",
      path: "/about",
      title: "About Varun Kalia | Durham & GTA Realtor",
      description:
        "Varun Kalia is a REMAX Hallmark Realtor serving Durham Region and the GTA, including Whitby, Oshawa, Ajax, Pickering, Clarington, and Toronto.",
      keywords: [
        "varun kalia",
        "durham realtor",
        "gta realtor",
        "remax hallmark",
        "whitby realtor",
        "about varun",
      ],
      image:
        "/images/varun-kalia.jpg",
      priority: 0.9,
    }),
  },
  {
    slug: "buyers",
    eyebrow: "For buyers",
    title: "Buying in Durham and the GTA, without the pressure.",
    summary:
      "A buyer-focused process built around neighbourhoods, fit, and clear-eyed math across Durham and the GTA — not deadlines invented by the realtor.",
    heroImage:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2000&auto=format&fit=crop",
    body: [
      "Most buyers I work with start with a list of three or four neighbourhoods and a vague budget. The first 20-minute call narrows both — by pressure-testing the budget against current comparables and the neighbourhoods against your daily commute and the schools that actually matter to you.",
      "From there, I curate a shortlist within 24 hours, book private showings, and run a clean comparable analysis on every property of interest before you write. Offers are structured to protect your conditions and your closing date — not to manufacture a fast win.",
    ],
    sections: [
      {
        title: "The process",
        body: "A clear five-step path from first conversation to keys.",
        points: [
          "20-minute intake call to define neighbourhoods, budget, and timeline",
          "Curated shortlist within 24 hours, refreshed weekly",
          "Private showings on your schedule, including evenings and weekends",
          "Comparable analysis and offer structure before you write",
          "Inspection, lawyer, and lender coordination through to closing",
        ],
      },
      {
        title: "First-time buyers",
        body: "First-time buyer in Ontario? You may qualify for the Land Transfer Tax rebate (up to $4,000) and the Home Buyers' Plan RRSP withdrawal. We'll cover both on the first call.",
      },
    ],
    seo: buildSeo({
      slug: "buyers",
      path: "/buyers",
      title: "Buying a Home in Durham & GTA | Varun Kalia",
      description:
        "Buyer representation across Durham Region and the GTA by Varun Kalia, REMAX Hallmark Realtor. Neighbourhood-first search strategy from first call to closing.",
      keywords: [
        "durham region buyer",
        "buy home durham",
        "gta buyer agent",
        "first time buyer ontario",
        "varun kalia buyer",
      ],
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2000&auto=format&fit=crop",
      priority: 0.85,
    }),
  },
  {
    slug: "sellers",
    eyebrow: "For sellers",
    title: "Selling well in Durham is about three things.",
    summary:
      "Price. Presentation. The right window. We get all three right before the sign goes up.",
    heroImage:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop",
    body: [
      "A correct list price is built from six-month comparables in your specific pocket — not city averages, not last year's market. We start there and work backward into the presentation: pre-list staging guidance, photography that competes with new construction, and copy that reflects what the buyer pool in your neighbourhood actually wants.",
      "Most Durham listings see meaningful traffic in the first 7 to 10 days. We plan the offer window around that, with a multi-channel exposure strategy — MLS, REMAX network, social campaigns, and direct neighbour outreach to capture the buyer already looking on your street.",
    ],
    sections: [
      {
        title: "Home valuation",
        body: "The valuation request below gets you a private, honest range within 24 hours. Based on six-month comparables, current absorption, and the condition of comparable inventory.",
      },
      {
        title: "Pre-list checklist",
        body: "A short list of moves that almost always pay for themselves before a buyer walks through.",
        points: [
          "Declutter, depersonalize, and stage key rooms — kitchen, primary, living",
          "Touch-up paint in high-traffic colours; replace dated fixtures where it matters",
          "Professional photography and a measured 3D walkthrough",
          "Pre-list inspection if there are known concerns — no surprises in negotiations",
        ],
      },
    ],
    seo: buildSeo({
      slug: "sellers",
      path: "/sellers",
      title: "Selling Your Home in Durham | Varun Kalia, REMAX Hallmark",
      description:
        "Honest home valuations and clean listing strategy across Durham Region and the GTA. Varun Kalia serves Whitby, Oshawa, Ajax, Pickering, Clarington, and Toronto.",
      keywords: [
        "sell home durham",
        "home valuation durham",
        "gta listing agent",
        "list home whitby",
        "sell oshawa home",
      ],
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop",
      priority: 0.85,
    }),
  },
  {
    slug: "pre-construction",
    eyebrow: "Pre-construction",
    title: "Pre-construction in Durham and the GTA, evaluated like an investment.",
    summary:
      "Platinum allocations, deposit-structure analysis, and an honest read on which launches are actually worth your deposit.",
    heroImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop",
    body: [
      "Pre-construction is a different transaction from resale — different math, different timeline, different risk. The deposit structure across five to seven installments, the 24- to 60-month delivery window, the assignment terms, the interim occupancy carrying cost. None of it is hidden, but most of it is not on the marketing brochure.",
      "I have platinum-tier access on most active Durham launches, which means the first allocation window — best floor plans, best pricing, before the broker and public releases. But I don't recommend a launch unless the numbers actually work. Investors get a one-page cash-flow read; end-users get a delivery-timeline read.",
    ],
    sections: [
      {
        title: "What I send when you reach out",
        body: "Current active launches across Durham with my honest read.",
        points: [
          "Platinum launch list with current pricing and floor plan availability",
          "Deposit structure broken down — installment dates and amounts",
          "Assignment policy summary if you may sell before final closing",
          "Rental viability read if you intend to lease post-occupancy",
        ],
      },
      {
        title: "End-users vs investors",
        body: "Pre-construction works for both, but the math is different. End-users care about the delivery timeline and finish package; investors care about cash flow, assignment terms, and exit strategy. The first call sorts which one you are.",
      },
    ],
    seo: buildSeo({
      slug: "pre-construction",
      path: "/pre-construction",
      title: "Pre-Construction Projects in Durham & GTA | Varun Kalia",
      description:
        "Pre-construction launches across Durham Region and the GTA. Platinum access, deposit structure review, and honest investor reads from Varun Kalia.",
      keywords: [
        "pre-construction durham",
        "pre construction gta",
        "platinum access durham",
        "pre construction whitby",
        "pre construction oshawa",
      ],
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop",
      priority: 0.85,
    }),
  },
  {
    slug: "testimonials",
    eyebrow: "Testimonials",
    title: "What clients say after they have the keys.",
    summary:
      "Real conversations from across Durham — buyers, sellers, investors. Filtered by transaction type and city.",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop",
    body: [
      "Most of my business comes from referral. The clients below agreed to share their experience after we closed — the version they'd give a close friend who asked about working with me.",
    ],
    sections: [],
    seo: buildSeo({
      slug: "testimonials",
      path: "/testimonials",
      title: "Client Testimonials | Varun Kalia, REMAX Hallmark Durham",
      description:
        "Buyer, seller, and investor testimonials from clients across Whitby, Oshawa, Ajax, Pickering, and Clarington.",
      keywords: ["varun kalia reviews", "durham realtor reviews", "remax hallmark testimonials"],
      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop",
      priority: 0.75,
    }),
  },
  {
    slug: "contact",
    eyebrow: "Contact",
    title: "Start with a 20-minute call.",
    summary:
      "No paperwork. No commitment. A clear read on where you are and what the next 30 days could look like.",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop",
    body: [
      "The fastest way to start is a direct phone call. If you'd rather write, the form on the home page goes straight to my inbox — I read every one personally and reply within one business day.",
    ],
    sections: [],
    seo: buildSeo({
      slug: "contact",
      path: "/contact",
      title: "Contact Varun Kalia | REMAX Hallmark Durham Realtor",
      description:
        "Call, email, or message Varun Kalia, REMAX Hallmark Realtor serving Durham Region and the GTA.",
      keywords: ["contact varun kalia", "durham realtor contact", "gta realtor contact", "remax hallmark contact"],
      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop",
      priority: 0.7,
    }),
  },
  {
    slug: "home-evaluation",
    eyebrow: "Home valuation",
    title: "What is your Durham home worth, really?",
    summary:
      "A private, honest range — based on six-month comparables in your immediate pocket, not city-wide averages.",
    heroImage:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop",
    body: [
      "Most online estimators rely on broad regional data and outdated transactions. They will give you a number, but not a number you'd actually list at.",
      "The form below gets you a tailored read within 24 hours — based on the six-month comparables in your actual pocket, current absorption rate, and the condition of comparable inventory. No obligation, no follow-up unless you ask for it.",
    ],
    sections: [],
    seo: buildSeo({
      slug: "home-evaluation",
      path: "/home-evaluation",
      title: "Home Valuation in Durham & GTA | Varun Kalia",
      description:
        "Free private home valuation across Durham Region and the GTA, based on six-month comparables in your immediate pocket.",
      keywords: [
        "home valuation durham",
        "home valuation gta",
        "what is my home worth",
        "home value whitby",
        "home value oshawa",
        "home value ajax",
      ],
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop",
      priority: 0.9,
    }),
  },
];

export const homePageSeo: SeoPage = buildSeo({
  slug: "home",
  path: "/",
  title: "Varun Kalia | Durham & GTA Realtor | REMAX Hallmark",
  description:
    "Durham and GTA Realtor with REMAX Hallmark First Group Realty. Buying, selling, home valuation, and pre-construction across Pickering, Ajax, Whitby, Oshawa, Clarington, and Toronto.",
  keywords: [
    "varun kalia",
    "durham and gta realtor",
    "durham region realtor",
    "gta realtor",
    "remax hallmark",
    "whitby realtor",
    "oshawa realtor",
    "ajax realtor",
    "pickering realtor",
    "clarington realtor",
    "toronto realtor",
    "home valuation durham",
    "pre construction durham",
  ],
  image:
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2000&auto=format&fit=crop",
  priority: 1,
});

export const blogPageSeo: SeoPage = buildSeo({
  slug: "blog",
  path: "/blog",
  title: "Durham & GTA Real Estate Blog | Varun Kalia",
  description:
    "Articles on buying, selling, home valuation, and pre-construction across Durham Region and the GTA from Varun Kalia, REMAX Hallmark Realtor.",
  keywords: [
    "durham real estate blog",
    "gta real estate blog",
    "durham region housing market",
    "varun kalia blog",
  ],
  image:
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2000&auto=format&fit=crop",
  priority: 0.8,
});

export const pageSeo: SeoPage[] = [
  homePageSeo,
  ...contentPages.map((page) => page.seo),
  ...programmaticPages.map((page) => page.seo),
  ...neighbourhoods.map((page) => page.seo),
];

export const publicRoutes: string[] = [
  "/",
  ...contentPages.map((page) => `/${page.slug}`),
  ...programmaticPages.map((page) => page.path),
  ...neighbourhoods.map((page) => page.seo.path),
];

export function getSeo(slug: string): SeoPage | undefined {
  if (slug === "" || slug === "/" || slug === "home") {
    return homePageSeo;
  }

  const programmatic = programmaticPages.find((page) => page.slug === slug);
  if (programmatic) return programmatic.seo;

  const content = contentPages.find((page) => page.slug === slug);
  if (content) return content.seo;

  const neighbourhood = neighbourhoods.find((page) => page.slug === slug);
  if (neighbourhood) return neighbourhood.seo;

  return undefined;
}

export function getProgrammaticPage(slug: string): ProgrammaticPage | undefined {
  return programmaticPages.find((page) => page.slug === slug);
}

export function getContentPage(slug: string): ContentPage | undefined {
  return contentPages.find((page) => page.slug === slug);
}

export function getNeighbourhood(slug: string): Neighbourhood | undefined {
  return neighbourhoods.find((page) => page.slug === slug);
}

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}
