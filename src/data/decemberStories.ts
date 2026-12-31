import { guides } from "./propertyResources";
import type { WebStory } from "./webStories";

const pictures = {
  eco: ["area-new-chandigarh.jpg", 1400, 1174, "Independent house in the New Chandigarh area guide"],
  ecoPlan: [
    "gmada-new-chandigarh-master-plan-preview.jpg",
    1043,
    1600,
    "New Chandigarh master plan detail",
  ],
  aero: ["area-aerocity.jpg", 1400, 933, "Modern home illustrating Aerocity"],
  plan: ["gmada-aerocity-master-plan-preview.jpg", 1600, 1200, "Aerocity street and block layout"],
  land: [
    "mohali-highway-farmland-december-2026.webp",
    1536,
    864,
    "Illustrated highway crossing fields outside Mohali",
  ],
  loi: [
    "gmada-aerotropolis-master-plan-preview.jpg",
    1400,
    1211,
    "Detail of the Aerotropolis planning area",
  ],
  it: ["area-it-city.jpg", 1400, 933, "Modern office building illustrating IT City"],
  sectors: ["gmada-it-city-master-plan-preview.jpg", 1105, 1600, "IT City sector layout detail"],
  records: [
    "gmada-aerocity-property-verification.jpg",
    1376,
    768,
    "Illustration of property verification in Mohali",
  ],
  desk: ["vedang-aerocity-advisory-desk-portrait.webp", 756, 1344, "Vedang Properties GMADA Aerocity Advisory & Resale Desk portrait poster"],
  docs: [
    "punjab-property-laws-registration-hero.webp",
    1344,
    756,
    "Illustration of Punjab property registration paperwork",
  ],
  tax: [
    "mohali-collector-rate-property-tax-hero.jpg",
    1376,
    768,
    "Illustration of property tax and valuation records",
  ],
  street: ["blog-plot-checks.jpg", 1400, 933, "Tree-lined residential street"],
  city: ["blog-area-comparison.jpg", 1067, 1600, "Urban buildings in the Mohali area guide"],
  shops: ["blog-commercial-checks.jpg", 1400, 935, "Commercial shop fronts"],
  road: ["area-airport-road.jpg", 1400, 933, "Modern buildings along an urban road"],
} as const;

type Frame = [keyof typeof pictures, string, string, string];

function story(
  slug: string,
  articleSlug: string,
  category: string,
  description: string,
  frames: Frame[],
): WebStory {
  const poster = "/images/web-story-" + slug;
  return {
    slug,
    articleSlug,
    category,
    description,
    date: "2026-12-30",
    updatedDate: "2026-12-30",
    largeText: true,
    poster,
    title: frames[0][2],
    ctaLabel: "Read the full guide",
    slides: frames.map(([key, kicker, headline, summary], i) => {
      const [file, width, height, imageAlt] = pictures[key];
      return {
        id: i === 0 ? "cover" : String(i + 1),
        kicker,
        headline,
        summary,
        imageAlt,
        image: i === 0 ? poster + ".jpg" : "/images/" + file,
        imageWidth: i === 0 ? 768 : width,
        imageHeight: i === 0 ? 1024 : height,
        fit: file.includes("plan-preview") ? "contain" : undefined,
      };
    }),
  };
}

export const decemberStories = [
  story(
    "eco-city-3-public-booking",
    guides.eco,
    "New Chandigarh",
    "See who can submit a land pooling form by 31 December 2026 and where to check for a public scheme.",
    [
      [
        "eco",
        "30 December 2026",
        "Is Eco City 3 open for public booking?",
        "The December extension covers landowners. It gives no public booking date.",
      ],
      [
        "ecoPlan",
        "The scheme",
        "Check the project name",
        "Look for Eco City 3 or the Low/High Density project in New Chandigarh on the notice.",
      ],
      [
        "land",
        "Eligibility",
        "Which land is involved?",
        "Match your revenue village, khasra numbers and ownership share to the project.",
      ],
      [
        "docs",
        "The deadline",
        "31 December 2026",
        "The extension covers fresh or revised land pooling forms from affected owners.",
      ],
      [
        "desk",
        "Filing",
        "Where to submit",
        "GMADA names the Land Acquisition Collector’s office at PUDA Bhawan, Sector 62. Check for revisions.",
      ],
      [
        "records",
        "For buyers",
        "Waiting for a draw?",
        "Look for a separate public scheme advertisement with its own dates and conditions.",
      ],
      [
        "street",
        "Original documents",
        "Read the notice first",
        "The guide links to GMADA’s extension and the project form. Check both before filing.",
      ],
    ],
  ),
  story(
    "aerotropolis-loi-numbered-plot",
    guides.loi,
    "Land pooling",
    "Follow an Aerotropolis entitlement from the holder’s letter to a numbered plot and a separate possession check.",
    [
      [
        "land",
        "Aerotropolis",
        "LOI or numbered plot?",
        "Two offers can mention the same area but give you different rights.",
      ],
      [
        "docs",
        "The letter",
        "Start with the LOI",
        "A letter of intent sets out an entitlement. Read the holder’s name, conditions and share.",
      ],
      [
        "shops",
        "The package",
        "What is included?",
        "Separate residential and commercial components before comparing two quotes.",
      ],
      [
        "loi",
        "The plan",
        "A map is only a start",
        "A coloured pocket on a plan cannot tell you which site a holder will receive.",
      ],
      [
        "records",
        "The draw",
        "Find the matching result",
        "Check the project, category and reference number against the authority’s result sheet.",
      ],
      [
        "street",
        "Allotment",
        "Pin down the plot",
        "Match the number, dimensions and use on the allotment letter to the latest numbered plan.",
      ],
      [
        "desk",
        "Transfer",
        "Check outstanding dues",
        "Ask the estate office who can transfer the right and which conditions remain open.",
      ],
      [
        "road",
        "Possession",
        "Can you access the site?",
        "Check possession documents, demarcation and the actual approach road separately.",
      ],
    ],
  ),
  story(
    "it-city-enhancement-charges",
    guides.it,
    "IT City",
    "What the December report says about enhancement charges, excluded services and fresh demand notices.",
    [
      [
        "it",
        "4 December report",
        "IT City enhancement charges",
        "The Tribune reported temporary relief for over 7,000 Mohali allottees.",
      ],
      [
        "sectors",
        "Service requests",
        "What changed?",
        "GMADA would continue most Right to Service facilities without first recovering enhancement charges.",
      ],
      [
        "docs",
        "Exception one",
        "Conveyance deeds",
        "The reported relief excludes conveyance deeds. Check your file before scheduling a visit.",
      ],
      [
        "street",
        "Exception two",
        "Building certificates",
        "Completion and occupation certificates are also outside the reported relief.",
      ],
      [
        "tax",
        "Time limit",
        "Watch for a fresh demand",
        "The pause runs pending fresh notices. Do not assume that your balance has been waived.",
      ],
      [
        "desk",
        "Before transfer",
        "Ask for a dated ledger",
        "Check your service category, outstanding amount and latest notice with the estate office.",
      ],
    ],
  ),
  story(
    "gmada-property-online",
    guides.records,
    "Verification",
    "Use the official PUDA lookup and match your property reference with the allotment, dues and land records.",
    [
      [
        "records",
        "Mohali property records",
        "Verify a GMADA property online",
        "Start with the authority’s property reference and keep private details on official portals.",
      ],
      [
        "desk",
        "PUDA",
        "Find Know Your UPN",
        "On the official GMADA website, choose Know Your UPN to open PUDA’s property lookup.",
      ],
      [
        "plan",
        "Step 1",
        "Choose the authority",
        "Choose GMADA, then match the location and sector with the paperwork.",
      ],
      [
        "shops",
        "Step 2",
        "Match the category",
        "Check the recorded usage and property type before entering the reference.",
      ],
      [
        "docs",
        "Step 3",
        "Use the right identifier",
        "Use the property, form or allotment reference accepted by the lookup.",
      ],
      [
        "tax",
        "Step 4",
        "Keep a dated record",
        "Compare the returned UPN with the seller’s file. Request a current statement of dues.",
      ],
      [
        "land",
        "Step 5",
        "Check the land trail",
        "For revenue land, compare the jamabandi, mutation and registered deed for the same parcel.",
      ],
      [
        "aero",
        "Final review",
        "Resolve differences early",
        "If the name or area differs, get written clarification before proceeding.",
      ],
    ],
  ),
  story(
    "mohali-plot-five-documents",
    guides.plot,
    "Buyer checklist",
    "Five records to review for a numbered Mohali plot, from the title chain to demarcation.",
    [
      [
        "docs",
        "Plot checklist",
        "5 documents for a Mohali plot",
        "Ask for records that identify the seller, the site and the right being offered.",
      ],
      [
        "records",
        "01 · Ownership",
        "Registered deed",
        "Trace the chain of transfers. Check how the current seller acquired the property.",
      ],
      [
        "desk",
        "02 · Allotment",
        "Authority letter",
        "For authority plots, match the allotment or re-allotment reference with the named holder.",
      ],
      [
        "plan",
        "03 · Location",
        "Approved layout",
        "Find the plot number, dimensions, road and land use on the current plan.",
      ],
      [
        "tax",
        "04 · Balance",
        "Statement of dues",
        "Ask for a recent ledger and check outstanding instalments and any fresh demand.",
      ],
      [
        "street",
        "05 · Site status",
        "Possession record",
        "Match the possession letter and demarcation to the actual boundary on site.",
      ],
      [
        "aero",
        "Before signing",
        "Review the whole file",
        "Ask a lawyer to check title and restrictions. The documents needed vary by property.",
      ],
    ],
  ),
  story(
    "aerocity-it-city-aerotropolis",
    guides.compare,
    "Area comparison",
    "Compare three airport-side locations by property rights, planning records, outstanding charges and access.",
    [
      [
        "city",
        "Mohali airport corridor",
        "Aerocity vs IT City vs Aerotropolis",
        "Start with the type of property on offer in each location.",
      ],
      [
        "aero",
        "Aerocity",
        "Which numbered block?",
        "Compare the plot size, street frontage and approach road with similar sites.",
      ],
      [
        "plan",
        "Aerocity",
        "Walk the boundary",
        "Use the numbered layout to check the actual plot and neighbouring uses.",
      ],
      [
        "it",
        "IT City",
        "Read the use conditions",
        "Residential, commercial and institutional sites can sit close together. Check your exact sector.",
      ],
      [
        "sectors",
        "IT City",
        "Check enhancement dues",
        "Ask for the latest demand and confirm whether your requested service qualifies for relief.",
      ],
      [
        "land",
        "Aerotropolis",
        "What is being sold?",
        "A land pooling share may still need an allotment. Confirm the document stage.",
      ],
      [
        "loi",
        "Aerotropolis",
        "Verify the pocket",
        "Match any promised plot number to the authority record before using a block rate.",
      ],
      [
        "road",
        "Access",
        "Test the daily route",
        "Drive the route at your usual travel time. Check which roads are already open.",
      ],
      [
        "tax",
        "Comparison",
        "Use the same basis",
        "Compare like-sized plots with similar rights. Keep dues and registration costs separate.",
      ],
    ],
  ),
];
