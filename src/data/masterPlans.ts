export type MasterPlanCorridor =
  | "All Maps"
  | "New Chandigarh & Eco City"
  | "Mohali Airport & Aerocity"
  | "Central Mohali & Regional";

export type MasterPlanItem = {
  id: string;
  corridor: Exclude<MasterPlanCorridor, "All Maps">;
  title: string;
  shortTitle: string;
  drawingNo: string;
  approvedDate: string;
  coverage: string;
  summary: string;
  highlights: string[];
  pdfUrl: string;
  pdfFileName: string;
  fileSize: string;
  previewImage: string;
  previewAlt: string;
  guideHref: string;
  guideLabel: string;
  areaHref: string;
  keywords: string[];
};

export const masterPlanCorridors: MasterPlanCorridor[] = [
  "All Maps",
  "New Chandigarh & Eco City",
  "Mohali Airport & Aerocity",
  "Central Mohali & Regional",
];

export const masterPlans: MasterPlanItem[] = [
  {
    id: "gmada-new-chandigarh-master-plan",
    corridor: "New Chandigarh & Eco City",
    title: "New Chandigarh Proposed Zonal Land Use Plan (2008–2031)",
    shortTitle: "New Chandigarh Master Plan",
    drawingNo: "2252/15/D.T.P.(S)",
    approvedDate: "28 Dec 2015 (30th PRTPDB)",
    coverage: "Sectors 1 to 27 (Mullanpur LPA)",
    summary:
      "Official Town & Country Planning zonal map of New Chandigarh demarcating Eco City 1 & 2, MediCity, EduCity, PCA Cricket Stadium, private mega-townships (Omaxe, DLF, Altus, Manohar, Suntech), 60m–270m roads, and PLPA buffers.",
    highlights: [
      "Maps PR-4, PR-6 & PR-7 corridors + 270m Orchard Ave & 75m Shivalik Blvd",
      "Identifies de-notified PLPA agriculture zones vs approved residential sectors",
      "Locates Tata Memorial Cancer Hospital, PGI satellite & PCA Stadium",
    ],
    pdfUrl: "/downloads/gmada-new-chandigarh-master-plan-2031.pdf",
    pdfFileName: "gmada-new-chandigarh-master-plan-2031.pdf",
    fileSize: "2.5 MB",
    previewImage: "/images/gmada-new-chandigarh-master-plan-preview.jpg",
    previewAlt:
      "Official Proposed Zonal Land Use Plan for New Chandigarh (2008–2031) Drawing 2252/15/D.T.P.(S)",
    guideHref: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    guideLabel: "New Chandigarh & Eco City Guide",
    areaHref: "/areas/new-chandigarh",
    keywords: [
      "new chandigarh",
      "zonal plan",
      "sectors 1 to 27",
      "omaxe",
      "dlf",
      "plpa",
      "pr-4",
      "pr-7",
      "mullanpur",
    ],
  },
  {
    id: "gmada-eco-city-1-layout-plan",
    corridor: "New Chandigarh & Eco City",
    title: "GMADA Eco City Phase 1 Revised Layout Plan (Sectors 5 & 6)",
    shortTitle: "Eco City Phase 1 Map",
    drawingNo: "D.T.P.(SAS NAGAR) 2152/13",
    approvedDate: "11 Apr 2016 (13th PDC)",
    coverage: "404.17 Acres • 3,029 Plots",
    summary:
      "Full numbered layout of Sector 5 (278.45 Ac, Blocks A–F) and Sector 6 (120.00 Ac, Blocks A–B) with individual plot numbers from 50 sq yd (2 Marla) up to 500 sq yd (1 Kanal) and commercial pockets.",
    highlights: [
      "3,029 residential plots (169.77 Ac): 700×100, 794×200, 683×300, 355×400 & 491×500 sq yd",
      "200'-0\" Chandigarh–Siswan dividing road & 190'-0\" central Sector 5–6 spine",
      "Includes Block-wise house numbers (Sec 5: 1–5172; Sec 6: 1–1647) & 36.22 Ac commercial",
    ],
    pdfUrl: "/downloads/gmada-eco-city-1-new-chandigarh-layout-map.pdf",
    pdfFileName: "gmada-eco-city-1-new-chandigarh-layout-map.pdf",
    fileSize: "4.0 MB",
    previewImage: "/images/gmada-eco-city-1-layout-preview.jpg",
    previewAlt:
      "Official GMADA Revised Layout-cum-Numbering Plan for Eco City Phase 1 Sectors 5 and 6 Mullanpur",
    guideHref: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    guideLabel: "Eco City 1–4 Rates & Analysis",
    areaHref: "/areas/new-chandigarh",
    keywords: [
      "eco city 1",
      "sector 5",
      "sector 6",
      "mullanpur",
      "3029 plots",
      "1 kanal",
      "new chandigarh",
    ],
  },
  {
    id: "gmada-eco-city-2-layout-plan",
    corridor: "New Chandigarh & Eco City",
    title: "GMADA Eco City Phase 2 Revised Layout Plan (Sector 11)",
    shortTitle: "Eco City Phase 2 Map",
    drawingNo: "D.T.P.(S.A.S. NAGAR) 2289/17",
    approvedDate: "29 Jan 2018 (482 CTP)",
    coverage: "310.51 Acres • 1,364 Plots",
    summary:
      "Numbered Sector 11 blueprint across Blocks A, B, C & D spanning 100 to 2,000 sq yd estate plots, Bus Terminal (8.02 Ac), 26 parks (23.56 Ac), schools, commercial zones, and marked PLPA pockets.",
    highlights: [
      "1,364 plots across 9 sizes: 100, 150, 200, 300, 400, 450, 500, 1,000 & 2,000 sq yd",
      "Exact plot ranges verified for Sector 11 Block A (1–287), B (1001–1092), C (2001–2606) & D (3001–3380)",
      "Demarcates Village Hoshiarpur abadi, PLPA corners, 200'-0\" master road & Kurali highway edge",
    ],
    pdfUrl: "/downloads/gmada-eco-city-2-sector-11-new-chandigarh-layout-map.pdf",
    pdfFileName: "gmada-eco-city-2-sector-11-new-chandigarh-layout-map.pdf",
    fileSize: "2.7 MB",
    previewImage: "/images/gmada-eco-city-2-layout-preview.jpg",
    previewAlt:
      "Official GMADA Revised Layout Plan for Eco City Phase 2 Sector 11 New Chandigarh",
    guideHref: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    guideLabel: "Eco City Phase 2 Plot Check",
    areaHref: "/areas/new-chandigarh",
    keywords: [
      "eco city 2",
      "sector 11",
      "1000 sq yd",
      "2000 sq yd",
      "1364 plots",
      "hoshiarpur",
      "new chandigarh",
    ],
  },
  {
    id: "gmada-eco-city-2-extension-layout-plan",
    corridor: "New Chandigarh & Eco City",
    title: "GMADA Eco City Phase 2 Extension Layout Plan (Sector 8)",
    shortTitle: "Eco City 2 Extension Map",
    drawingNo: "D.T.P.(S.A.S. NAGAR) 2290/17",
    approvedDate: "29 Jan 2018 (482 CTP)",
    coverage: "98.49 Acres • 106 Estate Plots",
    summary:
      "Low-density ultra-large estate plot sector (Sector 8 Blocks A & B) bordering Eco City 2 (Sector 11) and a 164'-0\" wide avenue, pairing 106 luxury kothi plots (500 & 1,000 sq yd) with 4 group housing parcels.",
    highlights: [
      "Sector 8 Block A holds strictly 48×500 sq yd (Plots 1–48) & 58×1,000 sq yd (Plots 49–106)",
      "Block B allocates four 2.50-acre Group Housing sites & CLU-granted corridor",
      "Direct 50'-0\" green buffers along the northern Eco City 2 boundary & ITFT College",
    ],
    pdfUrl: "/downloads/gmada-eco-city-2-extension-sector-8-layout-map.pdf",
    pdfFileName: "gmada-eco-city-2-extension-sector-8-layout-map.pdf",
    fileSize: "0.8 MB",
    previewImage: "/images/gmada-eco-city-2-extension-layout-preview.jpg",
    previewAlt:
      "Official GMADA Revised Layout Plan for Eco City Phase 2 Extension Sector 8 New Chandigarh",
    guideHref: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    guideLabel: "Sector 8 Estate Plot Guide",
    areaHref: "/areas/new-chandigarh",
    keywords: [
      "eco city 2 extension",
      "sector 8",
      "1000 sq yd",
      "500 sq yd",
      "group housing",
      "new chandigarh",
    ],
  },
  {
    id: "gmada-medicity-new-chandigarh-plan",
    corridor: "New Chandigarh & Eco City",
    title: "GMADA MediCity Phase 1 & 2 Institutional Layout Plan",
    shortTitle: "MediCity New Chandigarh Map",
    drawingNo: "D.T.P.(SAS Nagar) 2268/16",
    approvedDate: "26 May 2016 (Updated 2018)",
    coverage: "258.68 Acres • Healthcare Hub",
    summary:
      "Official healthcare & institutional zoning plan fronting the 200'-0\" Chandigarh–Siswan Road beside Eco City 1, anchored by the 50-acre Tata Cancer Hospital, 10-acre PGI Hospital, Medical Colleges & MedMall.",
    highlights: [
      "Phase 1 (97.43 Ac) anchored by operational 50-acre Tata Memorial / Homi Bhabha Cancer Hospital",
      "Phase 2 (161.25 Ac) zones 2 Medical Colleges (56.37 Ac), 10-Ac PGI Hospital & Max/Multi-Speciality plots",
      "Includes two Group Housing pockets (11.94 Ac), MedMall (3.45 Ac) & Commercial C1 (3.66 Ac)",
    ],
    pdfUrl: "/downloads/gmada-medicity-new-chandigarh-layout-map.pdf",
    pdfFileName: "gmada-medicity-new-chandigarh-layout-map.pdf",
    fileSize: "1.8 MB",
    previewImage: "/images/gmada-medicity-new-chandigarh-preview.jpg",
    previewAlt:
      "Official GMADA Layout Plan for MediCity Phase 1 and 2 New Chandigarh D.T.P.(SAS Nagar) 2268/16",
    guideHref: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
    guideLabel: "MediCity & New Chandigarh Impact",
    areaHref: "/areas/new-chandigarh",
    keywords: [
      "medicity",
      "tata cancer hospital",
      "homi bhabha",
      "pgi new chandigarh",
      "max hospital",
      "hospital plots",
    ],
  },
  {
    id: "gmada-aerocity-layout-plan",
    corridor: "Mohali Airport & Aerocity",
    title: "GMADA Aerocity Revised Layout-cum-Numbering Plan (Blocks A–J)",
    shortTitle: "Aerocity Blocks A–J Map",
    drawingNo: "D.T.P.(S.A.S. NAGAR) 2254/17",
    approvedDate: "29 Jan 2018 (482 CTP)",
    coverage: "1,060.00 Acres • 5,365 Plots",
    summary:
      "Master block-by-block residential and commercial blueprint covering Blocks A through J flanking the 200-ft PR-7 Airport Road directly adjacent to Shaheed Bhagat Singh International Airport.",
    highlights: [
      "5,365 numbered residential plots spanning 100 to 500 sq yd across Blocks A–J",
      "Identifies 4 large Commercial Pockets, World Trade Centre corridor & GMADA land-pool belts",
      "Verify Dashmesh Canal reservations, corner orientation & 60ft/80ft internal roads",
    ],
    pdfUrl: "/downloads/gmada-aerocity-mohali-master-plan-map.pdf",
    pdfFileName: "gmada-aerocity-mohali-master-plan-map.pdf",
    fileSize: "3.9 MB",
    previewImage: "/images/gmada-aerocity-master-plan-preview.jpg",
    previewAlt:
      "Official GMADA Aerocity Mohali Revised Layout-cum-Numbering Plan Blocks A to J",
    guideHref: "/blog/is-aerocity-mohali-good-investment-2027-guide",
    guideLabel: "Aerocity 2027 Investment Guide",
    areaHref: "/areas/aerocity-mohali",
    keywords: [
      "aerocity",
      "blocks a to j",
      "pr-7 airport road",
      "5365 plots",
      "mcc",
      "mohali",
    ],
  },
  {
    id: "gmada-it-city-layout-plan",
    corridor: "Mohali Airport & Aerocity",
    title: "GMADA IT City Layout Plan (Sectors 66B, 82A, 83A & 101A)",
    shortTitle: "IT City 82A/83A/101A Map",
    drawingNo: "D.T.P.(S.A.S. NAGAR) 2315/18",
    approvedDate: "29 Jan 2018 (482 CTP)",
    coverage: "1,722.00 Acres • 4,201 Res. Plots",
    summary:
      "Detailed GMADA IT City layout spanning Sectors 66 Beta, 82 Alpha, 83 Alpha & 101 Alpha along the Airport Expressway, mapping residential plots alongside Infosys, IT industry parcels & university campuses.",
    highlights: [
      "4,201 residential plots (100–500 sq yd) + 50-Ac Infosys campus + World Class University site",
      "Separates 82 Alpha IT/Commercial pockets, 83 Alpha residential sectors & 101 Alpha Orange Industry",
      "Clear road widths (200'-0\", 164'-0\", 100'-0\", 60'-0\") and existing village abadi buffers",
    ],
    pdfUrl: "/downloads/gmada-it-city-mohali-master-plan-map.pdf",
    pdfFileName: "gmada-it-city-mohali-master-plan-map.pdf",
    fileSize: "1.3 MB",
    previewImage: "/images/gmada-it-city-master-plan-preview.jpg",
    previewAlt:
      "Official GMADA IT City Mohali Layout Plan covering Sectors 66B, 82A, 83A and 101A",
    guideHref: "/blog/gmada-it-city-mohali-plot-rates-commercial-investment-guide",
    guideLabel: "IT City Rates & Commercial Guide",
    areaHref: "/areas/it-city-mohali",
    keywords: [
      "it city",
      "82 alpha",
      "83 alpha",
      "101 alpha",
      "infosys",
      "plaksha",
      "amity",
    ],
  },
  {
    id: "gmada-sector-88-89-layout-plan",
    corridor: "Central Mohali & Regional",
    title: "GMADA Sectors 88 & 89 Revised Layout-cum-Numbering Plan",
    shortTitle: "Sectors 88 & 89 Map",
    drawingNo: "D.T.P.(S) 2319/18",
    approvedDate: "14 May 2018",
    coverage: "518.45 Acres • 2,127 Plots",
    summary:
      "Central Mohali residential blueprint directly across Sector 76 District Court & Administrative Complex, containing 2,127 plots across Blocks A–D, Purab Premium (37.45 Ac), Hero Homes (18.49 Ac) & 48.56 Ac SCO belts.",
    highlights: [
      "Sector 88 holds 400 & 500 sq yd kothis; Sector 89 spans 100, 200, 300 & 500 sq yd blocks",
      "Maps Purab Premium Apartments, Hero Realty Group Housing Site 1 & Punjab Govt MS Flats",
      "Flags the northern 10'-0\" underground 66kV electric line buffer & 150'/200' borders",
    ],
    pdfUrl: "/downloads/gmada-sector-88-89-mohali-layout-map.pdf",
    pdfFileName: "gmada-sector-88-89-mohali-layout-map.pdf",
    fileSize: "1.5 MB",
    previewImage: "/images/gmada-sector-88-89-layout-map-preview.jpg",
    previewAlt:
      "Official GMADA Revised Layout-cum-Numbering Plan of Sector 88 and Sector 89 Mohali",
    guideHref:
      "/blog/gmada-sector-88-89-mohali-layout-map-pdf-purab-premium-plot-rates-guide",
    guideLabel: "Sectors 88–89 Rates & Purab Guide",
    areaHref: "/areas/sectors-88-89-mohali",
    keywords: [
      "sector 88",
      "sector 89",
      "purab premium",
      "hero homes",
      "140308",
      "court complex",
    ],
  },
  {
    id: "gmada-sas-nagar-master-plan",
    corridor: "Central Mohali & Regional",
    title: "S.A.S. Nagar (Mohali) Master Plan & Aerotropolis Corridor",
    shortTitle: "S.A.S. Nagar Master Plan 2031",
    drawingNo: "D.T.P.(SAS NAGAR) 2280/16",
    approvedDate: "05 Dec 2016 (1:25,000)",
    coverage: "Sectors 48–127 • PR-1 to PR-9",
    summary:
      "Regional Zonal Development Plan for S.A.S. Nagar mapping every residential, mixed-use, industrial and institutional sector from Phase 1 to Sector 127, Kharar link corridors, Airport Reserve sites, and Aerotropolis expansion belts.",
    highlights: [
      "Covers PR-1 GMADA Expressway, PR-4, PR-5, PR-7, PR-8 & PR-9 ring highways",
      "Shows Airport Reserve & Aerotropolis expansion zones around Bakarpur, Rurka & Kishanpura",
      "Explicit PLPA forest hatch note requiring Punjab Forest Dept approval where applicable",
    ],
    pdfUrl: "/downloads/gmada-aerotropolis-sas-nagar-master-plan.pdf",
    pdfFileName: "gmada-aerotropolis-sas-nagar-master-plan.pdf",
    fileSize: "1.5 MB",
    previewImage: "/images/gmada-aerotropolis-master-plan-preview.jpg",
    previewAlt:
      "Official Revised Zonal Development Plan for S.A.S. Nagar Mohali Drawing D.T.P.(SAS NAGAR) 2280/16",
    guideHref:
      "/blog/gmada-aerotropolis-mohali-pockets-a-d-land-pooling-investment-guide",
    guideLabel: "Aerotropolis & Zonal Plan Guide",
    areaHref: "/areas/aerotropolis-mohali",
    keywords: [
      "sas nagar",
      "mohali master plan",
      "aerotropolis",
      "pr-1 expressway",
      "sectors 48 to 127",
      "kharar",
      "banur",
    ],
  },
];

export function plansForArea(slug: string) {
  return masterPlans.filter((plan) => plan.areaHref === `/areas/${slug}`);
}
