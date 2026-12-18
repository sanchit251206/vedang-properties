export type ListingCategory = "Flat" | "Plot" | "Land" | "Commercial";

export type ListingFact = {
  label: string;
  value: string;
};

export type ListingCompliance = {
  type: "Punjab RERA Record" | "GMADA Allotment" | "Revenue & CLU Check";
  registrationNumber?: string;
  promoterName?: string;
  authorityLabel: string;
  verificationPortalLabel: string;
  verificationPortalUrl: string;
  note: string;
};

export type PropertyListing = {
  slug: string;
  title: string;
  shortTitle: string;
  category: ListingCategory;
  status: string;
  transaction: string;
  location: string;
  locality: string;
  mapQuery: string;
  geo: {
    latitude: string;
    longitude: string;
  };
  schemaType: "SingleFamilyResidence" | "Place";
  additionalSchemaType?: "Apartment";
  numberOfRooms?: number;
  floorSizeValue: number;
  floorSizeUnitCode: "FTK" | "YDK";
  floorSizeText: string;
  price: string;
  /** Confirmed total asking price in rupees. Omit for premium-only or unpriced offers. */
  askingPriceInr?: number;
  priceNote: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string[];
  facts: ListingFact[];
  compliance: ListingCompliance;
  nearby: string[];
  verification: string[];
};

const SUMAN_RERA_RECORD =
  "https://rera.punjab.gov.in/reraindex/PublicView/ProjectQuarterlyUpdatesSalesReport?QTRn=SecondQTR&QTRp=11721&QTRy=2025";
const ATLANTIS_RERA_RECORD =
  "https://rera.punjab.gov.in/pdf/registered-projects/List_of_Registered_Projects.pdf#page=110";
const PUDA_PORTAL_URL = "https://puda.gov.in/";
const GMADA_COLONIES_URL = "https://gmada.gov.in/en/approved-colonies";
const PLRS_PORTAL_URL = "https://plrs.org.in/";

export const listings: PropertyListing[] = [
  {
    slug: "suman-marvellous-1745-sqft-3bhk",
    title: "3 BHK Flat at Suman Marvellous",
    shortTitle: "Suman Marvellous · 1,745 sq ft",
    category: "Flat",
    status: "Available",
    transaction: "For sale",
    location: "VIP Junction Road area, Zirakpur",
    locality: "Zirakpur",
    mapQuery: "The Suman Marvelous Zirakpur",
    geo: { latitude: "30.6512", longitude: "76.8266" },
    schemaType: "SingleFamilyResidence",
    additionalSchemaType: "Apartment",
    numberOfRooms: 3,
    floorSizeValue: 1745,
    floorSizeUnitCode: "FTK",
    floorSizeText: "1,745 sq ft",
    price: "Allotment price + premium",
    priceNote:
      "The complete price basis and premium must be confirmed before publishing or paying.",
    image: "/images/listings/suman-marvellous-1745-sqft.webp",
    imageAlt:
      "Branded conceptual listing graphic for a 1745 sq ft 3 BHK flat at Suman Marvellous",
    summary:
      "A 3 BHK flat measuring approximately 1,745 sq ft is available for sale at Suman Marvellous in Zirakpur.",
    description: [
      "This option may be considered by buyers looking for a three-bedroom flat around the VIP Junction Road side of Zirakpur.",
      "The original information refers to an allotment price plus premium. The full breakup, payment stage, floor, possession position and transfer terms require confirmation.",
    ],
    facts: [
      { label: "Property type", value: "Residential flat" },
      { label: "Configuration", value: "3 BHK" },
      { label: "Size", value: "1,745 sq ft" },
      { label: "Floor", value: "Confirm on enquiry" },
      { label: "Possession", value: "Confirm on enquiry" },
      { label: "Transaction", value: "For sale" },
    ],
    compliance: {
      type: "Punjab RERA Record",
      registrationNumber: "PBRERA-SAS79-PR0893",
      promoterName: "M/s Suman Divine Homes",
      authorityLabel: "Punjab RERA: PBRERA-SAS79-PR0893",
      verificationPortalLabel: "Open the Punjab RERA project report",
      verificationPortalUrl: SUMAN_RERA_RECORD,
      note: "Punjab RERA’s project report lists registration PBRERA-SAS79-PR0893 and validity through 23 December 2027. Check later filings, unit transfer consent, and amounts due.",
    },
    nearby: [
      "Amcare Hospital and other Zirakpur healthcare options",
      "D-Mart, Best Price and local markets",
      "Zirakpur Bus Stop",
      "Chandigarh International Airport corridor",
      "Road access toward Elante Mall and Chandigarh",
    ],
    verification: [
      "Confirm whether the quoted commercial basis is per square foot or a total payment stage.",
      "Verify the exact floor, possession status, allotment and transfer documents.",
      "Inspect the actual unit; the website image is a conceptual listing graphic.",
    ],
  },
  {
    slug: "atlantis-360-2325-sqft-flat",
    title: "2,325 sq ft Flat at Atlantis 360",
    shortTitle: "Atlantis 360 · 2,325 sq ft",
    category: "Flat",
    status: "Available",
    transaction: "For sale",
    location: "PR-7 Airport Road, Zirakpur",
    locality: "Zirakpur",
    mapQuery: "Atlantis 360 PR7 Zirakpur",
    geo: { latitude: "30.6355", longitude: "76.8142" },
    schemaType: "SingleFamilyResidence",
    additionalSchemaType: "Apartment",
    floorSizeValue: 2325,
    floorSizeUnitCode: "FTK",
    floorSizeText: "2,325 sq ft",
    price: "On request",
    priceNote:
      "Configuration, floor, price and current availability will be confirmed on enquiry.",
    image: "/images/listings/atlantis-360-2325-sqft.webp",
    imageAlt:
      "Branded conceptual listing graphic for a 2325 sq ft flat at Atlantis 360",
    summary:
      "A flat measuring approximately 2,325 sq ft is available for sale at Atlantis 360 on PR-7 Airport Road.",
    description: [
      "This listing is for buyers comparing a larger apartment in the PR-7 and Airport Road corridor of Zirakpur.",
      "The supplied listing does not confirm the exact configuration or floor. Those details, along with the payment plan and possession position, must be checked before a site visit.",
    ],
    facts: [
      { label: "Property type", value: "Residential flat" },
      { label: "Configuration", value: "Confirm on enquiry" },
      { label: "Size", value: "2,325 sq ft" },
      { label: "Floor", value: "Confirm on enquiry" },
      { label: "Possession", value: "Confirm on enquiry" },
      { label: "Transaction", value: "For sale" },
    ],
    compliance: {
      type: "Punjab RERA Record",
      registrationNumber: "PBRERA-SAS79-PR1159",
      promoterName: "Krishna Builders & Developers",
      authorityLabel: "Punjab RERA: PBRERA-SAS79-PR1159",
      verificationPortalLabel: "Open Punjab RERA’s registered projects list",
      verificationPortalUrl: ATLANTIS_RERA_RECORD,
      note: "Punjab RERA’s 3 February 2026 list records Atlantis Three Sixty under PBRERA-SAS79-PR1159. Check the latest filing for the exact phase and tower.",
    },
    nearby: [
      "Chandigarh International Airport",
      "PR-7 connectivity toward Aerocity and Mohali",
      "IT City Mohali and employment corridors",
      "Zirakpur markets, hospitals and bus connectivity",
      "Retail and entertainment across Zirakpur and Chandigarh",
    ],
    verification: [
      "Confirm the exact BHK configuration, floor, unit number and possession stage.",
      "Review the full payment breakup, allotment or ownership documents and applicable dues.",
      "Inspect the actual unit or approved plan; the website image is conceptual.",
    ],
  },
  {
    slug: "mardapur-ghanaur-road-7-bigha-land",
    title: "7 Bigha Land at Mardapur",
    shortTitle: "Mardapur · 7 bigha",
    category: "Land",
    status: "Available",
    transaction: "For sale",
    location: "Mardapur, Ghanaur Road, Rajpura",
    locality: "Rajpura",
    mapQuery: "Mardapur Ghanaur Road Rajpura Punjab",
    geo: { latitude: "30.4642", longitude: "76.5974" },
    schemaType: "Place",
    floorSizeValue: 7056,
    floorSizeUnitCode: "YDK",
    floorSizeText: "7 bigha",
    price: "On request",
    priceNote: "Confirm the exact price, measurement and commercial terms on enquiry.",
    image: "/images/listings/mardapur-ghanaur-road-7-bigha-only.webp",
    imageAlt:
      "Branded conceptual listing graphic for 7 bigha of land at Mardapur on Ghanaur Road",
    summary:
      "A 7 bigha land parcel is available for sale at Mardapur on Ghanaur Road in the Rajpura area.",
    description: [
      "This is a larger land listing in the Rajpura–Ghanaur region. The exact site pin, access, measurement method and current land use should be checked on the ground and through the relevant records.",
      "No development, approval, frontage or return claim is made on this website. Buyers should complete independent legal and technical verification before paying any amount.",
    ],
    facts: [
      { label: "Property type", value: "Land parcel" },
      { label: "Size", value: "7 bigha" },
      { label: "Location", value: "Mardapur" },
      { label: "Road", value: "Ghanaur Road" },
      { label: "Region", value: "Rajpura" },
      { label: "Transaction", value: "For sale" },
    ],
    compliance: {
      type: "Revenue & CLU Check",
      authorityLabel: "Revenue Jamabandi & CLU Check",
      verificationPortalLabel: "Check Revenue Jamabandi on PLRS Punjab",
      verificationPortalUrl: PLRS_PORTAL_URL,
      note: "Raw land parcel (outside promoter group housing RERA registration). Verify Khasra-wise Fard (Jamabandi & Girdawari) on plrs.org.in, non-acquisition status, and PUDA CLU norms prior to token payment.",
    },
    nearby: [
      "Ghanaur Road connectivity",
      "Rajpura town, markets and daily-use services",
      "Rajpura Junction railway station",
      "Schools and hospitals in the Rajpura–Ghanaur region",
      "Regional road access toward Patiala, Ambala and Chandigarh",
    ],
    verification: [
      "Confirm the exact khasra numbers, title chain, possession and measured area.",
      "Verify legal access, land use, acquisition status and applicable permissions.",
      "The map and image are approximate context only, not a survey or boundary plan.",
    ],
  },
  {
    slug: "dharamgarh-mohali-1-kanal-land",
    title: "1 Kanal Land at Dharamgarh, Mohali",
    shortTitle: "Dharamgarh, Mohali · 1 kanal",
    category: "Land",
    status: "Available",
    transaction: "For sale",
    location: "Dharamgarh, Mohali",
    locality: "Mohali",
    mapQuery: "Dharamgarh Mohali Punjab",
    geo: { latitude: "30.6184", longitude: "76.7621" },
    schemaType: "Place",
    floorSizeValue: 605,
    floorSizeUnitCode: "YDK",
    floorSizeText: "1 kanal (~605 sq yd)",
    price: "On request",
    priceNote: "Confirm the current price, exact site pin and ownership details.",
    image: "/images/listings/dharamgarh-mohali-1-kanal-land.webp",
    imageAlt:
      "Branded conceptual listing graphic for one kanal of land at Dharamgarh Mohali",
    summary:
      "One kanal of land is available for sale at Dharamgarh, Mohali, adjoining the Expo Extension Zone.",
    description: [
      "This land listing is presented for buyers exploring the wider Mohali airport-region corridor. Its exact relationship to planned development must be verified from the precise khasra and official records.",
      "Because planning and acquisition information can change, buyers should obtain current authority information and independent legal advice before taking any financial step.",
    ],
    facts: [
      { label: "Property type", value: "Land parcel" },
      { label: "Size", value: "1 kanal" },
      { label: "Location", value: "Dharamgarh, Mohali" },
      { label: "Area context", value: "Adjoining Expo Extension Zone" },
      { label: "Exact pin", value: "Confirm on enquiry" },
      { label: "Transaction", value: "For sale" },
    ],
    compliance: {
      type: "Revenue & CLU Check",
      authorityLabel: "PLRS Revenue Fard & Master Plan Check",
      verificationPortalLabel: "Verify Khasra Record on PLRS Punjab",
      verificationPortalUrl: PLRS_PORTAL_URL,
      note: "Verify exact Khasra revenue trail on plrs.org.in, GMADA Master Plan / SIA notifications on gmada.gov.in, and PAPRA Section 20 sub-division limits before paying any earnest money.",
    },
    nearby: [
      "Expo City and airport-region planning context",
      "Airport Road and Aerocity corridor",
      "Chandigarh International Airport",
      "Road access toward Mohali, Chandigarh and Zirakpur",
      "Schools, hospitals and markets across the wider Mohali region",
    ],
    verification: [
      "Confirm the exact khasra number, title, possession and measured area.",
      "Check master-plan land use and any acquisition or Social Impact Assessment status.",
      "The map and image are approximate context only, not a survey or boundary plan.",
    ],
  },
  {
    slug: "aerocity-e-block-300-sqyd-resale-plot",
    title: "300 sq yd Plot in E Block, Aerocity",
    shortTitle: "Aerocity E Block · 300 sq yd",
    category: "Plot",
    status: "Resale",
    transaction: "For resale",
    location: "E Block, Aerocity, Mohali",
    locality: "Mohali",
    mapQuery: "E Block Aerocity Mohali",
    geo: { latitude: "30.6542", longitude: "76.7875" },
    schemaType: "SingleFamilyResidence",
    floorSizeValue: 300,
    floorSizeUnitCode: "YDK",
    floorSizeText: "300 sq yd",
    price: "On request",
    priceNote: "The asking price is negotiable, as stated in the supplied listing.",
    image: "/images/listings/aerocity-e-block-300-sqyd-plot.webp",
    imageAlt:
      "Branded conceptual listing graphic for a 300 square yard residential resale plot in E Block Aerocity Mohali",
    summary:
      "A 300 sq yd residential plot is available for resale in E Block, Aerocity, Mohali.",
    description: [
      "This listing is for buyers comparing a residential plot in Mohali's planned Aerocity development with access to employment, healthcare, transport and retail destinations across the Tricity.",
      "The exact plot number, dimensions, facing, ownership, authority dues, transfer conditions and building controls should be confirmed before a site visit or payment.",
    ],
    facts: [
      { label: "Property type", value: "Residential plot" },
      { label: "Size", value: "300 sq yd" },
      { label: "Block", value: "E Block" },
      { label: "Location", value: "Aerocity, Mohali" },
      { label: "Price", value: "On request · negotiable" },
      { label: "Transaction", value: "Resale" },
    ],
    compliance: {
      type: "GMADA Allotment",
      authorityLabel: "GMADA Planned Sector Plot · e-Property NDC",
      verificationPortalLabel: "Verify GMADA Allotment & NDC on PUDA Portal",
      verificationPortalUrl: PUDA_PORTAL_URL,
      note: "Individual GMADA-allotted sector resale plot (exempt from developer RERA marketing registration under Section 3(2)). Always inspect original GMADA Re-allotment / Conveyance Deed, UPN No Dues Certificate, and extension fee ledger via puda.gov.in.",
    },
    nearby: [
      "Chandigarh International Airport",
      "ISBT Sector 43 Chandigarh",
      "Mohali IT Park Sector 67 and JLPL Sector 66A",
      "PGI Satellite Centre Sector 48 and GMCH Sector 32",
      "CP67 Mall and Elante Mall",
    ],
    verification: [
      "Confirm the plot number, title, dues, transfer conditions and exact site dimensions.",
      "Check facing, legal access and applicable GMADA building or development controls.",
      "Nearby references are approximate area context; confirm travel times from the exact pin.",
    ],
  },
  {
    slug: "it-city-sector-83-15000-sqft-commercial-lease",
    title: "15,000 sq ft Commercial Space at IT City Sector 83",
    shortTitle: "IT City Sector 83 · 15,000 sq ft",
    category: "Commercial",
    status: "Available",
    transaction: "For lease",
    location: "Sector 83, IT City, Mohali",
    locality: "Mohali",
    mapQuery: "Sector 83 IT City Mohali Punjab",
    geo: { latitude: "30.6596", longitude: "76.7694" },
    schemaType: "Place",
    floorSizeValue: 15000,
    floorSizeUnitCode: "FTK",
    floorSizeText: "15,000 sq ft",
    price: "On request",
    priceNote:
      "Lease rent, maintenance terms, security deposit, and lock-in period to be confirmed on enquiry based on furnishing selection.",
    image: "/images/listings/it-city-sector-83-15000-sqft-lease.webp",
    imageAlt:
      "Branded conceptual listing graphic for 15,000 sq ft commercial office space for lease in Sector 83 IT City Mohali",
    summary:
      "A premium 15,000 sq ft commercial office space is available for lease in Sector 83, IT City Mohali, offering furnished, semi-furnished, and bare-shell options.",
    description: [
      "This prominent commercial space in Mohali's premier IT City (Sector 83) is ideally suited for tech firms, corporate headquarters, BPO/KPO operations, fintech companies, and enterprise teams seeking an established business address.",
      "The property offers comprehensive layout flexibility: plug-and-play fully furnished workstations and executive cabins, semi-furnished layouts ready for fast customized deployment, or bare-shell space for bespoke corporate fit-outs.",
      "Strategically situated with quick, signal-free access to Chandigarh International Airport Road (PR-7), Aerocity, and Sector 82 Industrial Area, providing seamless daily commute across Chandigarh, Mohali, Panchkula, and Zirakpur.",
    ],
    facts: [
      { label: "Property type", value: "Commercial office space" },
      { label: "Total area", value: "15,000 sq ft" },
      { label: "Fit-out options", value: "Furnished · Semi-furnished · Bare shell" },
      { label: "Sector / Location", value: "Sector 83, IT City" },
      { label: "Possession", value: "Available immediately" },
      { label: "Transaction", value: "For lease" },
    ],
    compliance: {
      type: "GMADA Allotment",
      authorityLabel: "GMADA IT City Sector 83 · Verify OC & Usage",
      verificationPortalLabel: "Check GMADA Citizen Services",
      verificationPortalUrl: "https://gmada.gov.in/en/citizen-services",
      note: "Verify GMADA Occupation Certificate, fire NOC, permitted IT/ITES commercial land-use zoning, and registered lease stamp duty requirements before signing a lease deed.",
    },
    nearby: [
      "Chandigarh International Airport (IXC) via Airport Road",
      "Sector 82 Industrial Area & Aerocity commercial hub",
      "Major IT & tech campuses across IT City Mohali",
      "Signal-free connectivity to PR-7 Airport Road and Mohali bypass",
      "Restaurants, executive cafeterias, and public transit links",
    ],
    verification: [
      "Confirm specific floor level, carpet vs super built-up area efficiency, and demised layout plan.",
      "Verify reserved parking allocation, 100% power backup capacity (kVA), and HVAC specifications.",
      "Review lease term structure, lock-in period, maintenance charges (CAM), and security deposit terms before agreement signing.",
    ],
  },
  {
    slug: "banur-tepla-road-5-5-bigha-plot",
    title: "5.5 Bigha Plot on Banur–Tepla Road",
    shortTitle: "Banur–Tepla Road · 5.5 bigha",
    category: "Plot",
    status: "Available",
    transaction: "For sale",
    location: "Banur–Tepla Road, near Rajpura / Mohali corridor",
    locality: "Banur",
    mapQuery: "Banur Tepla Road Punjab",
    geo: { latitude: "30.5519", longitude: "76.7212" },
    schemaType: "Place",
    floorSizeValue: 5544,
    floorSizeUnitCode: "YDK",
    floorSizeText: "5.5 bigha",
    price: "On request",
    priceNote:
      "Confirm asking rate per bigha, total consideration, and payment timeline directly on enquiry.",
    image: "/images/listings/banur-tepla-road-5-5-bigha-plot.webp",
    imageAlt:
      "Branded conceptual listing graphic for 5.5 bigha plot on Banur Tepla Road",
    summary:
      "A 5.5 bigha plot is available for sale on Banur–Tepla Road, which buyers may consider for warehousing, industrial, commercial, or long-term holding use, subject to verification.",
    description: [
      "This 5.5 bigha parcel is on the Banur–Tepla Road corridor, with road links toward Mohali, Banur, Rajpura, and the Ambala and Delhi (NH-44) highway network. Actual access, frontage and travel times should be checked on site.",
      "Buyers may evaluate the site for warehousing, industrial sheds, agro-processing, institutional use, or longer-term holding. Whether any of these uses is permitted depends on the land-use status, zoning and approvals, which must be confirmed from official records.",
      "No appreciation, return or development outcome is promised. Please complete independent legal and technical verification before making any payment.",
    ],
    facts: [
      { label: "Property type", value: "Highway plot / Land parcel" },
      { label: "Size", value: "5.5 bigha" },
      { label: "Road frontage", value: "Banur–Tepla Road" },
      { label: "Region", value: "Banur / Rajpura / Mohali corridor" },
      { label: "Potential use", value: "Warehousing · Industrial · Commercial · Investment" },
      { label: "Transaction", value: "For sale" },
    ],
    compliance: {
      type: "Revenue & CLU Check",
      authorityLabel: "Revenue Jamabandi, NHAI Access & CLU Check",
      verificationPortalLabel: "Check Land Records on PLRS Punjab",
      verificationPortalUrl: PLRS_PORTAL_URL,
      note: "Verify Khasra Jamabandi ownership on plrs.org.in, industrial/warehousing CLU eligibility under PUDA Master Plan zoning, and road-access NOC prior to transaction.",
    },
    nearby: [
      "Banur–Tepla Road industrial and warehousing corridor",
      "Chandigarh–Patiala National Highway connectivity",
      "NH-44 (Delhi–Amritsar Highway) junction via Tepla / Ambala",
      "Rajpura logistics cluster and railway freight connectivity",
      "Direct transit route toward Mohali International Airport Road",
    ],
    verification: [
      "Confirm exact khasra numbers, revenue record (jamabandi), title registry, and physical possession.",
      "Verify road frontage dimension, access permissions, CLU (Change of Land Use) status, and zoning guidelines.",
      "Conduct an independent boundary demarcation survey and legal document verification prior to financial commitment.",
    ],
  },
  {
    slug: "amellia-kothi-mohali-150-sqyd-resale-plot",
    title: "150 sq yd Plot in Amellia Kothi, Mohali",
    shortTitle: "Amellia Kothi · 150 sq yd Plot",
    category: "Plot",
    status: "Resale",
    transaction: "For resale",
    location: "Amellia Kothi, Mohali",
    locality: "Mohali",
    mapQuery: "Amellia Kothi Mohali Punjab",
    geo: { latitude: "30.6928", longitude: "76.7169" },
    schemaType: "SingleFamilyResidence",
    floorSizeValue: 150,
    floorSizeUnitCode: "YDK",
    floorSizeText: "150 sq yd",
    price: "On request",
    priceNote:
      "Asking price is negotiable, confirm availability and terms upon enquiry.",
    image: "/images/listings/amellia-kothi-150-sqyd-brochure.webp",
    imageAlt:
      "Branded conceptual listing graphic for a 150 square yard residential resale plot in Amellia Kothi Mohali",
    summary:
      "A 150 sq yd (approx. 1,350 sq ft) residential plot is available on resale in Amellia Kothi, Mohali, situated 100 metres from Grecian Super Specialty Hospital with direct connectivity to Phase 9 Industrial Area and JLPL Sector 66A.",
    description: [
      "This 150 square yard residential plot in Amellia Kothi, Mohali is offered on resale through Vedang Properties for buyers comparing an established residential pocket with immediate access to Mohali's commercial and healthcare corridors.",
      "The location provides exceptional everyday connectivity: situated just 100 metres from Grecian Super Specialty Hospital, within 1 km of Phase 9 Industrial Area and JLPL Sector 66A, and only 3.3 km from CP67 Mall in Sector 67.",
      "With Chandigarh International Airport (IXC) reachable in under 15 minutes (7.9 km) and ISBT Sector 43 Chandigarh just 3 km away, the property suits independent family home construction, builder floor development, or medium-term residential holding.",
      "Exact site boundaries, facing, approach road dimensions, title documentation, mutation records, and GMADA/municipal clearances will be cross-verified directly with the owner upon enquiry before any commitment.",
    ],
    facts: [
      { label: "Property type", value: "Residential plot" },
      { label: "Size", value: "150 sq yd (approx. 1,350 sq ft)" },
      { label: "Location", value: "Amellia Kothi, Mohali" },
      { label: "Price", value: "On request · negotiable" },
      { label: "Transaction", value: "Resale" },
      { label: "Proximity", value: "100m to Grecian Hospital" },
    ],
    compliance: {
      type: "GMADA Allotment",
      authorityLabel: "Approved Colony / Resale Conveyance Check",
      verificationPortalLabel: "Check GMADA Approved Colonies Directory",
      verificationPortalUrl: GMADA_COLONIES_URL,
      note: "Individual residential resale plot. Confirm GMADA colony approval/regularisation status on gmada.gov.in, registered Sale Deed chain, and MC property tax UPID clearance before earnest payment.",
    },
    nearby: [
      "Grecian Super Specialty Mohali (0.1 km / 100 metres)",
      "IVY Hospital Kharar Road Mohali (0.7 km)",
      "Phase 9 Industrial Area, Mohali (1 km)",
      "JLPL Sector 66A, Mohali (1 km)",
      "ISBT Sector 43 Chandigarh (3 km)",
      "CP67 Mall, Sector 67 (3.3 km)",
      "Chandigarh Sector 17 Plaza (7.2 km)",
      "Chandigarh International Airport / IXC (7.9 km)",
    ],
    verification: [
      "Confirm exact plot number, boundary demarcation, registry, and physical possession on site.",
      "Verify title chain, encumbrance status, and municipal or authority approvals prior to token agreement.",
      "Review road width, utility connections, and building bylaws for residential construction.",
    ],
  },
];

export function getListing(slug: string) {
  return listings.find((listing) => listing.slug === slug);
}
