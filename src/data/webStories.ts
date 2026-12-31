import { decemberStories } from "./decemberStories";
export type WebStorySlide = {
  id: string;
  kicker: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  fit?: "contain" | "detail";
};

export type WebStory = {
  slug: string;
  articleSlug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updatedDate?: string;
  poster: string;
  largeText?: boolean;
  ctaLabel: string;
  slides: WebStorySlide[];
};

const expoEcoPoster = "/images/web-story-expo-city-eco-city-4";
const aeroZirakpurPoster = "/images/web-story-aero-city-zirakpur-mohali";
const infraDecPoster = "/images/web-story-mohali-highway-december-2026";
const zirakpurKhararPoster = "/images/web-story-zirakpur-kharar";
const ecoCityPoster = "/images/web-story-new-chandigarh-eco-city";
const sectorPoster = "/images/web-story-sector-88-89-mohali";
const commercialPoster = "/images/web-story-pre-leased-commercial";
const itCityPoster = "/images/web-story-gmada-it-city";

export const webStories: WebStory[] = [
  ...decemberStories,
  {
    slug: "expo-city-eco-city-4-mohali-brief",
    articleSlug:
      "expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
    title: "Expo City Dharamgarh, Banur–Tepla & Eco City 4 Kansal",
    description:
      "Separate Dec 2026 GMADA hearings in Dharamgarh and Kansal from ready IT City Sector 83 commercial leases and Banur–Tepla industrial land.",
    category: "Acquisition & Land",
    date: "2026-12-31",
    updatedDate: "2026-12-31",
    poster: expoEcoPoster,
    largeText: true,
    ctaLabel: "Read the acquisition brief",
    slides: [
      {
        id: "cover",
        kicker: "31 December 2026",
        headline: "Expo City, Banur–Tepla & Eco City 4",
        summary:
          "Which corridors have plots or space today, and which villages are still in land hearings?",
        image: `${expoEcoPoster}.jpg`,
        imageAlt:
          "Architectural view of a modern convention campus beside open green Mohali fields at golden hour",
        imageWidth: 768,
        imageHeight: 1024,
      },
      {
        id: "expo-dharamgarh",
        kicker: "Expo City · ~183 Acres",
        headline: "Dharamgarh & Banur hearings",
        summary:
          "Banur (22 Dec) and 75.05 acres in Dharamgarh (24 Dec) passed initial Sec 16(5) hearing dates. No public booth draw is live.",
        image: "/images/expo-city-eco-city-4-banur-mohali-hero.webp",
        imageAlt:
          "Modern convention centre and wide landscaped boulevard leading into Punjab green fields",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "sec101-83",
        kicker: "IT City Sectors 83 & 101",
        headline: "Ready commercial leases",
        summary:
          "IT City Sector 83 and 101-A hold active sector grids—including 15,000 sq ft commercial office space ready to inspect.",
        image: "/images/area-it-city.jpg",
        imageAlt: "Contemporary corporate office complex in IT City Mohali",
        imageWidth: 1400,
        imageHeight: 933,
      },
      {
        id: "banur-tepla",
        kicker: "Banur–Tepla & Rajpura",
        headline: "Industrial & warehouse belts",
        summary:
          "Private industrial plots quote ~₹1,600–₹2,400+/sq ft; raw highway bighas require PLRS Jamabandi, CLU and NHAI checks.",
        image: "/images/gmada-aerotropolis-master-plan-preview.jpg",
        imageAlt:
          "S.A.S. Nagar regional zoning plan showing Sector 101, Aerotropolis and southern Banur feeder corridors",
        imageWidth: 1400,
        imageHeight: 1211,
        fit: "contain",
      },
      {
        id: "eco-city-4",
        kicker: "Eco City 4 · Kansal",
        headline: "518–526 acres in hearings",
        summary:
          "Kansal (~183 Ac) held its Section 16(5) hearing on 16 Dec 2026. No brochure, map, or plot draw exists yet.",
        image: "/images/gmada-eco-city-1-layout-preview.jpg",
        imageAlt: "GMADA Eco City numbered layout drawing for Phase 1 in New Chandigarh",
        imageWidth: 1600,
        imageHeight: 1080,
        fit: "contain",
      },
    ],
  },
  {
    slug: "aero-city-zirakpur-vs-mohali-3bhk",
    articleSlug:
      "aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
    title: "Aero City Zirakpur vs GMADA Aerocity: 3 BHK Guide",
    description:
      "Compare PR-7 Zirakpur 3 BHK societies with GMADA Aerocity Blocks A–J by price per sq ft, carpet area, OC and S+4 bank-loan rules.",
    category: "3 BHK Buyers",
    date: "2026-12-31",
    updatedDate: "2026-12-31",
    poster: aeroZirakpurPoster,
    largeText: true,
    ctaLabel: "Read 3 BHK comparison",
    slides: [
      {
        id: "cover",
        kicker: "3 BHK Comparison · 2026",
        headline: "Aero City Zirakpur vs Mohali?",
        summary:
          "Clarify PR-7 Zirakpur high-rises against GMADA Aerocity floors before paying a token.",
        image: `${aeroZirakpurPoster}.jpg`,
        imageAlt:
          "Golden-hour residential apartment towers along a landscaped airport highway boulevard",
        imageWidth: 768,
        imageHeight: 1024,
      },
      {
        id: "two-sides",
        kicker: "Check the boundary",
        headline: "Two different jurisdictions",
        summary:
          "PR-7 Zirakpur flats sit under MC Zirakpur; GMADA Aerocity (Blocks A–J) follows Tehsil Mohali plotted rules.",
        image: "/images/aero-city-zirakpur-vs-mohali-3bhk-hero.webp",
        imageAlt:
          "200-foot landscaped boulevard separating gated high-rise towers from plotted independent homes",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "price-bands",
        kicker: "Rates by pocket",
        headline: "PR-7 vs VIP vs Peer Muchalla",
        summary:
          "PR-7 runs ~₹5,200–₹6,800+/sq ft, VIP Road ~₹5,400–₹5,800+, Peer Muchalla ~₹5,000–₹6,400, vs ₹8k–₹12k+ in Aerocity.",
        image: "/images/area-zirakpur.jpg",
        imageAlt: "Modern residential development in the Zirakpur PR-7 corridor",
        imageWidth: 1400,
        imageHeight: 1400,
      },
      {
        id: "s4-loans",
        kicker: "Builder floor check",
        headline: "S+4 withdrawn in April 2026",
        summary:
          "Reverted PUDA 2021 / Municipal 2018 height rules mean an unsanctioned 4th floor risks OC gaps and home-loan refusal.",
        image: "/images/area-aerocity.jpg",
        imageAlt: "Plotted independent residential house in GMADA Aerocity Mohali",
        imageWidth: 1400,
        imageHeight: 933,
      },
      {
        id: "rera-oc",
        kicker: "Before paying bayana",
        headline: "Verify tower OC & PSPCL",
        summary:
          "Match the Punjab RERA phase (PBRERA-SAS79-*), licensed colony PDF, domestic meters, and carpet area.",
        image: "/images/gmada-aerocity-master-plan-preview.jpg",
        imageAlt: "Official GMADA Aerocity Blocks A to J layout plan near Airport Road",
        imageWidth: 1600,
        imageHeight: 1200,
        fit: "contain",
      },
    ],
  },
  {
    slug: "mohali-december-2026-infrastructure-sia-metro",
    articleSlug:
      "mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide",
    title: "Mohali roads, Aerotropolis and the Tricity Metro",
    description:
      "A December 2026 guide to NH-205A, the airport link, the 62-acre Aerotropolis study and the proposed Tricity Metro.",
    category: "Market News",
    date: "2026-12-30",
    updatedDate: "2026-12-30",
    poster: infraDecPoster,
    largeText: true,
    ctaLabel: "Read the full Mohali guide",
    slides: [
      {
        id: "cover",
        kicker: "30 December 2026",
        headline: "What’s changing in Mohali?",
        summary:
          "Follow the expressway, check airport access and see which villages the Aerotropolis study covers.",
        image: `${infraDecPoster}.jpg`,
        imageAlt:
          "Illustration of a highway connecting fields and housing on the edge of Mohali",
        imageWidth: 768,
        imageHeight: 1024,
      },
      {
        id: "nh205a-corridor",
        kicker: "NH-205A",
        headline: "IT City to Kurali is open",
        summary:
          "15 December was the target for the Ambala section. As of 30 December, official NHAI opening remained unconfirmed.",
        image: "/images/zirakpur-pr7-kharar-corridor-hero.jpg",
        imageAlt: "Divided road lined with apartment buildings and trees",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "pr7-pr9-ring",
        kicker: "Airport Road",
        headline: "Two different links",
        summary:
          "The alternate airport road opened in stages. The planned PR-7 spur connects NH-205A to the Zirakpur Bypass.",
        image: "/images/mohali-airport-road-illustration.webp",
        imageAlt: "Illustration of taxis approaching an airport terminal at sunset",
        imageWidth: 941,
        imageHeight: 1672,
      },
      {
        id: "aerotropolis-dharamgarh-sia",
        kicker: "Aerotropolis • 8 December",
        headline: "62 acres across three villages",
        summary:
          "The social impact assessment covers 32 acres in Chatt, 26 in Bakarpur and 4 in Naraingarh.",
        image: "/images/gmada-aerotropolis-master-plan-preview.jpg",
        imageAlt: "Detail of the Mohali zonal plan around the airport and Bakarpur",
        imageWidth: 1400,
        imageHeight: 1211,
        fit: "contain",
      },
      {
        id: "tricity-metro-check",
        kicker: "Tricity Metro",
        headline: "Is there a start date?",
        summary:
          "The parliamentary replies give no construction date. Check current travel times when comparing homes.",
        image: "/images/tricity-metro-planning-illustration.webp",
        imageAlt: "Illustration of a model metro train on a planner’s desk",
        imageWidth: 941,
        imageHeight: 1672,
      },
    ],
  },
  {
    slug: "zirakpur-pr7-kharar-sector-115-guide",
    articleSlug: "zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
    title: "Zirakpur PR-7 vs Kharar Sec 115: 2026 Sub-₹1 Cr Rates & RERA",
    description:
      "Compare Zirakpur PR-7 & VIP Road against Kharar Sector 115 & Sunny Enclave (123–125): ₹38L–₹95L flat rates, collector floors, NHAI bypass & RERA checks.",
    category: "Zirakpur & Kharar",
    date: "2026-12-30",
    poster: zirakpurKhararPoster,
    updatedDate: "2026-12-30",
    ctaLabel: "Read corridor guide",
    slides: [
      {
        id: "cover",
        kicker: "Sub-₹1 Cr Tricity Corridors",
        headline: "Zirakpur PR-7 vs Kharar Sector 115 in 2026–2027",
        summary:
          "Compare clubhouse high-rises on PR-7 against spacious low-rise floors in Kharar before locking your home budget.",
        image: `${zirakpurKhararPoster}.jpg`,
        imageAlt:
          "Twilight multi-lane PR-7 boulevard flanked by modern Tricity apartment towers",
        imageWidth: 900,
        imageHeight: 1200,
      },
      {
        id: "zirakpur-pr7",
        kicker: "Zirakpur PR-7 & VIP Rd",
        headline: "₹5,500–₹8,500+/Sq Ft Mivan High-Rise Towers",
        summary:
          "For any PR-7 project, use the Punjab RERA portal to check the exact phase and any extension orders.",
        image: "/images/area-zirakpur.jpg",
        imageAlt:
          "Modern gated residential apartment community along PR-7 Zirakpur",
        imageWidth: 1400,
        imageHeight: 1400,
      },
      {
        id: "kharar-115",
        kicker: "Kharar Sec 115 & 123–125",
        headline: "2–3 BHK Flats & Floors at ₹38L–₹85L+",
        summary:
          "Sector 115 & Sunny Enclave maximize carpet space under ₹1 Cr—verify GMADA colony approval, CLU & PSEB domestic meters.",
        image: "/images/area-kharar.jpg",
        imageAlt:
          "Independent family floors and residential avenue in Kharar Sector 115",
        imageWidth: 1400,
        imageHeight: 934,
      },
      {
        id: "bypass-reality",
        kicker: "NHAI & GMADA Links",
        headline: "NH-205A PR-07 Spur vs Zirakpur Bypass Revisions",
        summary:
          "Track the 10.3-km NH-205A greenfield spur & Kharar-Landran widening alongside HC tree-alignment updates on the 19.2-km bypass.",
        image: "/images/zirakpur-pr7-kharar-corridor-hero.jpg",
        imageAlt:
          "Elevated multi-lane Airport Road PR-7 highway corridor across Zirakpur and Greater Mohali",
        imageWidth: 1376,
        imageHeight: 768,
      },
      {
        id: "tax-and-collector",
        kicker: "Registry & Tax Portals",
        headline: "Check Collector Floor & UPID Dues Before Biana",
        summary:
          "Check the municipal property-tax receipt and the applicable collector schedule. Use the latest registry challan to confirm charges.",
        image: `${zirakpurKhararPoster}.jpg`,
        imageAlt:
          "Evening skyline and clean residential boulevard along PR-7 Zirakpur",
        imageWidth: 900,
        imageHeight: 1200,
      },
    ],
  },
  {
    slug: "new-chandigarh-eco-city-maps-guide",
    articleSlug: "new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    title: "New Chandigarh & GMADA Eco City 1–4: Maps, Rates & PLPA Checks",
    description:
      "Tap through official GMADA Eco City 1, 2 & MediCity maps, Majri ₹60,000/sq yd collector rates, Eco City 3 LOI cautions, and PLPA legal checks.",
    category: "New Chandigarh",
    date: "2026-12-30",
    poster: ecoCityPoster,
    updatedDate: "2026-12-30",
    ctaLabel: "Read map guide",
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
        imageWidth: 1600,
        imageHeight: 1080,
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
        imageWidth: 1600,
        imageHeight: 1200,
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
    date: "2026-12-30",
    poster: sectorPoster,
    updatedDate: "2026-12-30",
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
        imageWidth: 1600,
        imageHeight: 1067,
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
    date: "2026-12-30",
    updatedDate: "2026-12-30",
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
    date: "2026-12-30",
    poster: itCityPoster,
    updatedDate: "2026-12-30",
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
        imageWidth: 1105,
        imageHeight: 1600,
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
