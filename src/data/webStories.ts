export type WebStorySlide = {
  id: string;
  kicker: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  fit?: "contain";
};

export type WebStory = {
  slug: string;
  articleSlug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  poster: string;
  ctaLabel: string;
  slides: WebStorySlide[];
};

const ecoCityPoster = "/images/web-story-new-chandigarh-eco-city";
const sectorPoster = "/images/web-story-sector-88-89-mohali";
const commercialPoster = "/images/web-story-pre-leased-commercial";
const itCityPoster = "/images/web-story-gmada-it-city";

export const webStories: WebStory[] = [
  {
    slug: "new-chandigarh-eco-city-maps-guide",
    articleSlug: "new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    title: "New Chandigarh & GMADA Eco City 1–4: Maps, Rates & PLPA Checks",
    description:
      "Tap through official GMADA Eco City 1, 2 & MediCity maps, Majri ₹60,000/sq yd collector rates, Eco City 3 LOI cautions, and PLPA legal checks.",
    category: "New Chandigarh",
    date: "2026-12-05",
    poster: ecoCityPoster,
    ctaLabel: "Open 5 Map PDFs & Guide",
    slides: [
      {
        id: "cover",
        kicker: "New Chandigarh • Mullanpur",
        headline: "Eco City 1 to 4: Official Maps & 2026 Reality Check",
        summary:
          "Compare ready Sectors 5, 6, 8 & 11 against Eco City 3 (SEIAA) and Eco City 4 before putting down token money.",
        image: `${ecoCityPoster}.jpg`,
        imageAlt:
          "Golden-hour tree-lined residential boulevard toward Shivalik hills in New Chandigarh",
        imageWidth: 900,
        imageHeight: 1200,
      },
      {
        id: "eco-city-1-2",
        kicker: "4,499 Plotted Lots",
        headline: "Eco City 1 (3,029) & Eco City 2 (1,364 Plots)",
        summary:
          "Eco City 1 (Sec 5–6) spans 50–500 sq yd. Eco City 2 (Sec 11) & Ext (Sec 8) add 1,470 plots up to 1,000 & 2,000 sq yd.",
        image: "/images/gmada-eco-city-1-layout-preview.jpg",
        imageAlt:
          "Official GMADA Revised Layout-cum-Numbering Plan for Eco City Phase 1 Sectors 5 and 6",
        imageWidth: 2000,
        imageHeight: 1350,
        fit: "contain",
      },
      {
        id: "majri-collector",
        kicker: "Sub-Tehsil Majri Circle Rate",
        headline: "₹60,000/Sq Yd Collector Floor vs Market Rates",
        summary:
          "Official 2026 Majri rates sit at ₹60,000/sq yd for Eco City 1–2 & DLF (+50%) and ₹45,000/sq yd for Omaxe & Manohar.",
        image: "/images/new-chandigarh-eco-city-hero.jpg",
        imageAlt:
          "Contemporary luxury kothi avenue overlooking Shivalik foothills in New Chandigarh",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "medicity-stadium",
        kicker: "Healthcare & PCA Anchors",
        headline: "258-Acre MediCity & PCA Mullanpur Stadium",
        summary:
          "Tata Cancer Hospital (50 Ac), PGI Hospital (10 Ac), two Medical Colleges, and the International Cricket Stadium drive long-term value.",
        image: "/images/gmada-medicity-new-chandigarh-preview.jpg",
        imageAlt:
          "Official GMADA Layout Plan for MediCity Phase 1 and 2 New Chandigarh",
        imageWidth: 2500,
        imageHeight: 1875,
        fit: "contain",
      },
      {
        id: "plpa-loi",
        kicker: "Critical Legal Check",
        headline: "Check PLPA Boundaries & Eco City 3 LOI Files",
        summary:
          "Confirm Khasra delisting from Punjab PLPA forest zones, verify real Eco City 3 Land Pooling awards, and download all 9 GMADA maps.",
        image: `${ecoCityPoster}.jpg`,
        imageAlt:
          "Evening boulevard and luxury independent homes in New Chandigarh",
        imageWidth: 900,
        imageHeight: 1200,
      },
    ],
  },
  {
    slug: "gmada-sector-88-89-mohali-guide",
    articleSlug: "gmada-sector-88-89-mohali-layout-map-pdf-purab-premium-plot-rates-guide",
    title: "GMADA Sectors 88 and 89, Mohali",
    description: "Read the GMADA layout, match a plot to the plan, and know what to ask on a site visit.",
    category: "Plot guide",
    date: "2026-12-05",
    poster: sectorPoster,
    ctaLabel: "Read map guide",
    slides: [
      {
        id: "cover",
        kicker: "Mohali plot guide",
        headline: "Looking at Sectors 88 and 89?",
        summary: "Start with the GMADA layout plan and the exact plot number.",
        image: `${sectorPoster}.jpg`,
        imageAlt: "Illustration of apartment buildings and landscaped avenues",
        imageWidth: 900,
        imageHeight: 1200,
      },
      {
        id: "plot-sizes",
        kicker: "Read the layout",
        headline: "Find the right block and plot",
        summary: "Match the block, plot number, and dimensions to the seller’s documents. Mark the adjoining plots and approach road.",
        image: "/images/gmada-sector-88-89-layout-map-preview.jpg",
        imageAlt: "GMADA’s layout-cum-numbering plan for Sectors 88 and 89",
        imageWidth: 2000,
        imageHeight: 1334,
        fit: "contain",
      },
      {
        id: "site-visit",
        kicker: "At the site",
        headline: "Walk the approach yourself",
        summary: "Check the road and entry you would use. Ask how the plot boundaries were marked and check what’s next door.",
        image: "/images/gmada-sector-88-89-mohali-hero.jpg",
        imageAlt: "Illustration of a residential boulevard",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "apartment-checks",
        kicker: "Comparing flats?",
        headline: "Ask for tower-specific documents",
        summary: "Check the phase, parking, maintenance dues, and which completion or occupancy documents apply to that tower.",
        image: `${sectorPoster}.jpg`,
        imageAlt: "Illustration of Mohali apartment buildings",
        imageWidth: 900,
        imageHeight: 1200,
      },
    ],
  },
  {
    slug: "pre-leased-commercial-mohali-yields",
    articleSlug: "pre-leased-commercial-property-mohali-cp67-airport-road-yield-guide",
    title: "Pre-leased commercial property in Mohali",
    description: "Compare lease terms, verify rent received, and calculate yield using your full acquisition cost.",
    category: "Commercial guide",
    date: "2026-12-05",
    poster: commercialPoster,
    ctaLabel: "Read yield guide",
    slides: [
      {
        id: "cover",
        kicker: "Commercial property",
        headline: "Buying a unit with a tenant in place?",
        summary: "Start with the lease and receipts. Then work out what stays in your pocket after costs.",
        image: `${commercialPoster}.jpg`,
        imageAlt: "Illustration of a high-street commercial property",
        imageWidth: 900,
        imageHeight: 1200,
      },
      {
        id: "lease-deed",
        kicker: "Read the actual lease",
        headline: "Who pays for what?",
        summary: "Check the rent, deposit, lock-in, escalation date, and who covers maintenance and repairs.",
        image: "/images/gallery-commercial.jpg",
        imageAlt: "Illustration of a contemporary commercial building",
        imageWidth: 1400,
        imageHeight: 933,
      },
      {
        id: "net-math",
        kicker: "Compare net yield",
        headline: "Include your full purchase cost",
        summary: "Deduct recurring owner costs and a vacancy allowance from annual rent. Divide what’s left by the total amount invested.",
        image: "/images/blog-commercial-checks.jpg",
        imageAlt: "Illustrative commercial property scene",
        imageWidth: 1400,
        imageHeight: 935,
      },
      {
        id: "red-flag",
        kicker: "Verify the income",
        headline: "Check what actually cleared",
        summary: "Ask for rent receipts, confirm who pays it, and compare similar units. Test how your result changes if the tenant leaves early.",
        image: `${commercialPoster}.jpg`,
        imageAlt: "Illustration of ground-floor retail units",
        imageWidth: 900,
        imageHeight: 1200,
      },
    ],
  },
  {
    slug: "gmada-it-city-mohali-2027-guide",
    articleSlug: "gmada-it-city-mohali-plot-rates-commercial-investment-guide",
    title: "GMADA IT City Mohali: A plot buyer’s guide",
    description: "Shortlist plots in Sectors 82-A, 83-A, and 101-A using the layout, site access, and property records.",
    category: "Buyer guide",
    date: "2026-12-01",
    poster: itCityPoster,
    ctaLabel: "Read IT City guide",
    slides: [
      {
        id: "cover",
        kicker: "IT City, Mohali",
        headline: "Compare the plot, street, and route",
        summary: "Look at the exact location in Sectors 82-A, 83-A, or 101-A before you arrange a visit.",
        image: `${itCityPoster}.jpg`,
        imageAlt: "Illustration of an urban district with offices and tree-lined streets",
        imageWidth: 900,
        imageHeight: 1200,
      },
      {
        id: "sectors",
        kicker: "Check daily access",
        headline: "Drive the route you’ll use",
        summary: "Visit at the time you normally commute. Check the last turn, road condition, and access to your plot.",
        image: "/images/area-it-city.jpg",
        imageAlt: "Illustrative city street and buildings",
        imageWidth: 1400,
        imageHeight: 933,
      },
      {
        id: "plot-sizes",
        kicker: "Read the GMADA plan",
        headline: "Match the sector and plot number",
        summary: "Check the dimensions, adjoining uses, and road shown on the map. Then compare what you see on site.",
        image: "/images/gmada-it-city-master-plan-preview.jpg",
        imageAlt: "GMADA IT City’s numbered layout plan",
        imageWidth: 1400,
        imageHeight: 2027,
        fit: "contain",
      },
      {
        id: "due-diligence",
        kicker: "Before paying a token",
        headline: "Review documents and any dues",
        summary: "Ask for the allotment and transfer papers. Have a qualified adviser check ownership, dues, and the terms of any payment.",
        image: `${itCityPoster}.jpg`,
        imageAlt: "Illustration of planned residential and business districts",
        imageWidth: 900,
        imageHeight: 1200,
      },
    ],
  },
];
