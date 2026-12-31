import { updates } from "./decemberGuides";
import type { Article } from "./site";
import { registrySources } from "./propertyRegistry";

const baseAuthor = "Vedang Properties";

export const upgradedMarketSellerGuides: Article[] = [
  {
    slug: "mohali-property-search-trends-2026",
    category: "Market Notes",
    title:
      "Mohali & Tricity Property Search Trends (2026–2027): E-Auctions, Buyer Budgets & Growth Corridors",
    metaTitle: "Mohali Property Trends 2026: Growth Belts",
    metaDescription:
      "Data-backed Mohali & Tricity property trends in 2026–2027: ₹8,528 Cr GMADA e-auctions, Sector 66B/88/Eco City demand, PR-7 Zirakpur & Kharar Sec 115 searches.",
    faqHeading:
      "Frequently asked questions: Mohali real estate trends, demand drivers & buyer search intent",
    excerpt:
      "Track what homebuyers, NRIs, and commercial investors are searching across Mohali, Zirakpur PR-7, Kharar Sector 115, Sector 66B/IT City, Sectors 88–89, Aerotropolis, and New Chandigarh—mapped against ₹8,528 Cr GMADA e-auction realizations and late-2026 policy updates.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    author: baseAuthor,
    readTime: "14 min read",
    image: "/images/mohali-skyline-hero-v2.png",
    imageAlt:
      "Modern urban commercial and residential skyline in Greater Mohali Punjab",
    tags: [
      "Mohali Real Estate Trends 2026",
      "Property Consultants in Mohali",
      "Best Sectors to Invest in Mohali",
      "GMADA e-Auction 2026 Results",
      "Flats in Zirakpur PR-7",
      "Flats in Kharar Sector 115",
    ],
    quickAnswer:
      "Late-2026 buyer search demand across Greater Mohali splits cleanly into sub-₹1 Cr residential corridors (Zirakpur PR-7, Kharar Sector 115, Dera Bassi), ₹1–3 Cr family upgrades (GMADA Aerocity, IT City, Sectors 88–89, TDI City 117–119, New Chandigarh), and commercial/land enquiries around Banur–Tepla and Dharamgarh—backed by ₹8,528 Cr GMADA e-auction realizations and statutory collector-rate revisions.",
    geo: {
      latitude: "30.6805",
      longitude: "76.7270",
      locality: "Greater Mohali & Chandigarh Tricity, Punjab",
    },
    keyTakeaways: [
      "Over 60% of high-intent Mohali residential searches now target ₹1 Crore+ assets (Sector 66B/IT City, Sectors 88–89, Aerocity, Eco City 1–2), while sub-₹1 Crore demand drives high search volume in Zirakpur PR-7 and Kharar Sector 115.",
      "GMADA shifted residential supply almost entirely from lottery draws to online e-auctions on puda.enivida.com—generating ₹3,136.97 Cr in March 2026 and ₹5,391.49 Cr in August 2026 (including Sector 62's 27.78-acre ₹1,742.31 Cr deal).",
      "Three regulatory shifts dominate late-2026 searches: S.A.S. Nagar's 90-day RERA recovery drive across ₹86+ Cr dues, withdrawal of Unified Building Rules 2025 (reverting floors to PUDA Building Rules 2021), and Easy Registry's 48-hour scrutiny.",
      "High-volume government/utility queries—'MC Zirakpur property tax', 'GMADA plot transfer fee', and 'Jamabandi Punjab Fard check'—now rank alongside transactional flat and plot keywords.",
      "Smart buyers price confirmed asphalt links (NH-205A PR-07 ₹1,463 Cr spur, Kharar–Landran GMADA widenings) today while discounting court-stalled Zirakpur Bypass sections and mid-2030s Tricity Metro timelines.",
    ],
    sources: [
      {
        label: "GMADA Official Notifications & Layout Plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "PUDA / GMADA e-Auction & Citizen Portal",
        href: "https://puda.enivida.com/",
      },
      {
        label: "Punjab RERA Official Project Search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
      {
        label: "District S.A.S. Nagar Collector Schedules",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "Jamabandi Punjab Land Records",
        href: "https://jamabandi.punjab.gov.in/",
      },
    ],
    map: {
      title: "Greater Mohali Growth Spine (Aerocity, IT City, Sector 88 & PR-7)",
      query: "Mohali Aerocity IT City Airport Road Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=Mohali+Aerocity+IT+City+Airport+Road+Punjab",
    },
    sections: [
      {
        heading:
          "1. How Buyer Search Intent in Mohali & Tricity Bifurcated in 2026–2027",
        paragraphs: [
          "Generic keywords like 'property in Mohali' no longer convert because buyers arrive with surgical intent—matching budget, title preference, and office route from day one. Above ₹1 Crore, searches cluster tightly around 'GMADA approved plots in Mohali', 'Sector 66B IT City flats', 'Sector 88–89 layout map PDF', and 'Eco City New Chandigarh collector rates'. Under ₹1 Crore, volume concentrates around 'ready to move flats in Zirakpur PR-7' and 'affordable 2–3 BHK flats in Kharar Sector 115'.",
          "Alongside transactional buying searches, informational compliance searches—'GMADA plot transfer fee NDC', 'MC Zirakpur property tax online', 'Jamabandi Punjab Fard check', and 'Punjab RERA lapsed project list'—now form a major slice of high-intent organic research before any token cheque is signed:",
        ],
        table: {
          caption:
            "2026–2027 High-Intent Mohali & Tricity Search Clusters by Segment",
          headers: [
            "Search Intent Cluster",
            "High-Frequency Corridors",
            "Typical 2026 Ticket Band",
            "Core Verification Trigger",
          ],
          rows: [
            [
              "Budget & First-Time Homes (<₹1 Cr)",
              "Kharar Sec 115, Sunny Enclave 123–125, Zirakpur VIP Rd & Nagla Rd",
              "₹38 Lakh – ₹95 Lakh",
              "GMADA Approved Colony listing, RERA OC & domestic PSPCL meters",
            ],
            [
              "Executive & NRI Gated High-Rises",
              "Airport Rd Sec 66A–70, IT City 66B, Sector 88 (Hero / Purab), PR-7",
              "₹1.15 Cr – ₹4.25 Cr+",
              "Carpet-to-Super efficiency, DC Order 1550 circle floor & basement seepage audit",
            ],
            [
              "Freehold GMADA Plots & Bungalows",
              "Aerocity A–J, IT City 82A/83A/101A, Sec 88–89, Eco City 1–2",
              "₹1.45 Cr – ₹10 Cr+",
              "Official D.T.P. PDF check, PUDA Rules 2021 floor cap & 2.5% UPN transfer",
            ],
            [
              "Patient Land-Pooling Capital",
              "Aerotropolis Pockets A–J & Eco City 3 (Mullanpur)",
              "₹1.00 Cr – ₹5.65 Cr+ LOIs",
              "Bakarpur/Rurka pool speed, SEIAA clearance & Pocket A court check",
            ],
            [
              "Pre-Leased Retail & SCO Assets",
              "CP67 Sec 67, PR-7 Airport Rd, Jubilee Walk Sec 70, Sec 82 JLPL",
              "₹75 Lakh – ₹30 Cr+",
              "Net yield after acquisition and operating costs, with lease GST and TDS checked separately",
            ],
          ],
          note: "Compiled from verified buyer inquiries at Vedang Properties, S.A.S. Nagar DC Collector Rate notices, and active PBRERA/GMADA project updates.",
        },
        links: [
          {
            label: "New Zirakpur PR-7 & Kharar Sec 115 Deep-Dive",
            href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
            variant: "primary",
          },
          {
            label: "Browse All 9 Official GMADA Maps",
            href: "/master-plans",
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. Institutional Proof Behind Rising Sector Prices: 2026 GMADA E-Auctions",
        paragraphs: [
          "To understand why resale plots and SCOs across Sectors 62, 66–70, Aerocity, and IT City held firm despite broader macroeconomic cycles, look at GMADA's official e-auction realizations on puda.enivida.com during 2026. Rather than subsidizing inventory through lottery draws, institutional bidders repeatedly pushed commercial and mixed land-use parcels 39% to 142% above government reserve prices:",
        ],
        table: {
          caption:
            "Verified 2026 GMADA E-Auction Cycles & Landmark Land Deals (puda.enivida.com)",
          headers: [
            "2026 Auction Cycle / Asset",
            "Scale / Parcels Sold",
            "Final Hammer Price vs. Reserve",
            "Market Impact Signal",
          ],
          rows: [
            [
              "March 2026 E-Auction Cycle",
              "37 / 42 properties sold",
              "~₹3,136.97 Cr vs ~₹2,018.84 Cr (+55.4%)",
              "Broad developer appetite for clean freehold GMADA title",
            ],
            [
              "August 2026 Mega E-Auction Cycle",
              "27 / 36 properties sold (ended Aug 21)",
              "~₹5,391.49 Cr vs ~₹3,872.85 Cr (+39.2%)",
              "Single-year combined monetization crossed ₹8,528+ crore",
            ],
            [
              "Sector 62 Mixed Land-Use Anchor",
              "27.78 Acres (Aggarwal Plaza Pvt Ltd)",
              "₹1,742.31 Cr vs ₹1,214.16 Cr (+43.5%)",
              "Re-anchored commercial & core residential valuations across Ph 8 / Sec 62–70",
            ],
            [
              "Aerocity MLU Blocks E, J & Hospital A",
              "~6 Ac (E), ~5 Ac (J) + Hospital site (A)",
              "₹418 Cr (E) | ₹248 Cr (J) | ₹162.16 Cr Hosp (+142.5%)",
              "Driven direct airport-belt corporate & healthcare infrastructure growth",
            ],
          ],
          note: "Institutional winners typically deposit 10% + 2% Cancer Cess within 5 working days (25% total upfront). Check live tenders on gmada.gov.in and puda.enivida.com.",
        },
        links: [
          {
            label: "Check Live GMADA Auctions (puda.enivida.com)",
            href: "https://puda.enivida.com/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Review Commercial Property & SCO Yield Guide",
            href: "/blog/commercial-property-mohali-visit-checks",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "3. Late-2026 Policy Shifts Rewriting Mohali Buyer Due Diligence",
        bullets: [
          "90-Day RERA Recovery Crackdown (December 2026): S.A.S. Nagar District Administration deployed a fast-track RERA Recovery Cell targeting ₹86+ crore in dues across ~85 entities (Day 25 asset transfer freezes -> Day 90 auctions under Land Revenue rules)—raising buyer scrutiny of developer liquidity.",
          "Withdrawn Unified Building Rules 2025 (PUDA Rules 2021 Reversion): Scrapping blanket conditional Stilt + 4 permissions restored sector-specific height and floor caps, boosting demand for legally approved plots and OC-certified apartments.",
          "Base & Collector Rate Anchoring: GMADA base allotment rates stepped up ~10%–15% toward ₹65,000/sq yd across newer sectors while DC Order No. 1550 lifted core residential plots to ₹55,000/sq yd (+22%) and Majri Eco City 1–2 to ₹60,000/sq yd (+50%).",
          "Easy Registry 48-Hour Scrutiny: Digital pre-verification on easyregistry.punjab.gov.in plus flexible district-wide Sub-Registrar scheduling reduced deed-day surprise rejections across Mohali, Kharar, and Zirakpur.",
        ],
      },
      {
        heading:
          "4. Infrastructure Catalyst Filter: What Is Moving vs. What Is Sub-Judice",
        paragraphs: [
          "Avoid paying tomorrow's expressway prices for isolated fields without checking official execution status. Compare three headline Tricity infrastructure projects realistically before allocating capital:",
        ],
        callout: {
          title: "Real Connectivity vs. Speculative Marketing Pitch",
          body: "(1) Active / Near-Term Catalyst: The 10.30-km 6-lane NH-205A to Zirakpur PR-07 greenfield spur (₹1,463 Cr HAM, Ceigall India) & GMADA sector-road land acquisitions in Jandpur/Daun/Mundi Kharar directly relieve Airport & Kharar bottlenecks; (2) Staggered / Court-Reviewed: NHAI submitted a revised Ghaggar-side alignment affidavit saving 1,900+ trees on the 19.2-km Zirakpur–Panchkula Bypass (₹1,878.31 Cr) following High Court PIL scrutiny; (3) Long-Horizon Only: RITES' 77-km Tricity Metro DPR remains in inter-state & funding approvals targeting mid-2030s initial operations.",
          tone: "info",
        },
        links: [
          {
            label: "Side-by-Side Comparison: 5 Tricity Corridors",
            href: "/blog/aerocity-it-city-kharar-zirakpur-comparison",
            variant: "guide",
          },
          {
            label: "Read Our GMADA IT City Investment Guide",
            href: "/blog/gmada-it-city-mohali-plot-rates-commercial-investment-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "5. Turning Search Trends Into a Disciplined 3-Step Shortlist",
        bullets: [
          "Budget for registry charges and any other closing costs. Keep tax withheld from the seller’s payment separate from the registry budget.",
          "Pick Two Adjacent Corridors Only: Under ₹1 Cr, benchmark Zirakpur PR-7 vs Kharar Sec 115; above ₹1.5 Cr, benchmark IT City / Sectors 88–89 / Aerocity vs New Chandigarh Eco City 1–2.",
          "Verify Portal Trail Prior to Biana: Confirm RERA on rera.punjab.gov.in, title on jamabandi.punjab.gov.in, GMADA UPN ledger on puda.gov.in, and UPID tax receipts before writing a cheque.",
        ],
        links: [
          {
            label: "7-Portal Legal Document Verification Checklist",
            href: "/blog/verify-property-documents-mohali",
            variant: "primary",
          },
          {
            label: "Discuss Requirement with Vedang Properties",
            href: "/contact",
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "Are Mohali property prices in a bubble or backed by institutional demand in 2026–2027?",
        answer:
          "Core GMADA sectors are anchored by scarce freehold land supply and record institutional auctions—GMADA realized over ₹8,528 crore across March (₹3,136.97 Cr) and August (₹5,391.49 Cr) 2026 e-auctions at 39%–55% average premiums—though outer private builder inventory still requires careful RERA and price-to-rent filtering.",
      },
      {
        question:
          "What are the most searched affordable residential areas in Greater Mohali under ₹1 Crore?",
        answer:
          "Buyers under ₹1 Crore predominantly compare Kharar Sector 115 & Sunny Enclave (Sectors 123–125, ₹38L–₹85L+ flats and builder floors) against Zirakpur PR-7 & VIP Road (₹52L–₹1.05 Cr+ ready group-housing apartments).",
      },
      {
        question:
          "Which sectors dominate ₹1.5 Crore+ luxury and plot demand in Mohali?",
        answer:
          "Sector 66A–70 & IT City Sector 66B lead luxury high-rise searches, while Aerocity (Blocks A–J), Sectors 88–89, IT City 82A/83A/101A, and New Chandigarh Eco City 1–2 capture freehold kothi plot demand.",
      },
      {
        question:
          "How did the 2026 GMADA base rate hike and Collector Order No. 1550 impact buyers?",
        answer:
          "District Collector S.A.S. Nagar Order No. 1550 lifted core residential plot collector floors +22% to ₹55,000/sq yd (and Eco City 1–2 Majri +50% to ₹60,000/sq yd), increasing minimum statutory stamp duty valuations while GMADA pegged new-sector base allotment benchmarks near ₹65,000/sq yd.",
      },
      {
        question:
          "Should buyers pay a premium today for the proposed Chandigarh Tricity Metro?",
        answer:
          "Treat the 77-km Tricity Metro DPR strictly as a long-term bonus rather than immediate certainty: final central financial closures remain pending and realistic operational phases extend toward the mid-2030s. Focus on existing Airport Road, Sector 76–89 grids, and NH-205A spurs instead.",
      },
      {
        question:
          "Why are compliance keywords like Jamabandi, GMADA NDC, and MC Property Tax trending among buyers?",
        answer:
          "Following the Dec 2026 S.A.S. Nagar RERA recovery crackdown, withdrawal of blanket Stilt+4 rules, and rollout of Easy Registry's 48-hour scrutiny, informed buyers verify online Fard, active RERA dates, UPN NDC status, and UPID municipal tax bills before committing token money.",
      },
    ],
  },
  {
    slug: "aerocity-it-city-kharar-zirakpur-comparison",
    category: "Market Notes",
    title:
      "Aerocity vs IT City vs Kharar vs Zirakpur vs New Chandigarh (2026–2027): Corridor & Budget Matrix",
    metaTitle: "Aerocity vs IT City, Kharar & Zirakpur 2026",
    metaDescription:
      "Compare Aerocity, IT City 66B/82A/83A, Kharar Sec 115, Zirakpur PR-7 & New Chandigarh Eco City 1–2: rates, collector floor, rental yields, RERA & NHAI updates.",
    faqHeading:
      "Frequently asked questions: choosing between Aerocity, IT City, Kharar, Zirakpur & New Chandigarh",
    excerpt:
      "Pick the right Greater Mohali corridor with zero bias: compare all five Tricity growth belts by exact budget tier (₹40L to ₹5 Cr+), GMADA planning vs private MC colonies, DC Collector floors, rental yields, and active 2026 road/bypass realities.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    webStorySlug: "aerocity-it-city-aerotropolis",
    author: baseAuthor,
    readTime: "16 min read",
    image: "/images/blog-document-checks.jpg",
    imageAlt:
      "Contemporary house with a timber-clad entrance and landscaped driveway",
    tags: [
      "Aerocity vs IT City Mohali",
      "Kharar vs Zirakpur Property Comparison",
      "Best Sector in Mohali to Live",
      "Zirakpur PR-7 vs Mohali",
      "New Chandigarh vs IT City",
      "Tricity Corridor Matrix 2027",
    ],
    quickAnswer:
      "Compare Tricity corridors by budget and jurisdiction: Kharar Sector 115 (~₹42L–₹82L) and Dera Bassi (~₹32L–₹75L+) maximize sub-₹85L space; Zirakpur PR-7 (~₹80L–₹1.60 Cr+) serves high-rise amenities; TDI City 117–119 (~₹75L–₹1.35 Cr+) bridges PR-7 and NH-21; while GMADA Aerocity, IT City, and New Chandigarh command higher plotted premiums backed by structured urban estates.",
    geo: {
      latitude: "30.6550",
      longitude: "76.7450",
      locality: "Aerocity, IT City, Kharar, Zirakpur & New Chandigarh, Punjab",
    },
    keyTakeaways: [
      "Planning authority creates a sharp structural divide: Aerocity, IT City, Sectors 88–89, and New Chandigarh Eco City 1–2 are GMADA-engineered sector estates, whereas Zirakpur (Dera Bassi tehsil) and Kharar depend on individual RERA/CLU colonies inside Municipal limits.",
      "Under ₹1 Crore buyers belong mainly in Kharar Sector 115 / Sunny Enclave (₹38L–₹85L+ flats & floors maximizing sq ft) or Zirakpur PR-7 / VIP Road (₹52L–₹1.05 Cr+ high-rises maximizing Panchkula/Ambala/Airport links).",
      "Above ₹1.50 Crore, GMADA Aerocity, IT City (66B/82A/83A/101A), Sectors 88–89, and Eco City 1–2 dominate freehold kothi plot liquidity (₹55,000–₹60,000/sq yd collector floors) and corporate luxury living.",
      "Rental yields invert across corridors: compact PR-7 Zirakpur and Kharar flats yield roughly ~3.2%–4.5% gross (fast corporate/student turnover), while ₹3–₹6 Cr+ independent sector kothis yield ~1.5%–2.5% plus stronger long-term land compounding.",
      "Verify UPID property tax portals by jurisdiction—MC Mohali and MC Kharar operate via mseva.lgpunjab.gov.in, whereas MC Zirakpur operates separately on propertytax.mczirakpur.org.",
    ],
    sources: [
      {
        label: "GMADA Zoning & Approved Master Plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "GMADA Approved Colonies Directory",
        href: "https://gmada.gov.in/en/approved-colonies",
      },
      {
        label: "District S.A.S. Nagar Collector Schedules (All Tehsils)",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "Punjab RERA Official Project Search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
      {
        label: "MC Zirakpur & mSeva Tax Portals",
        href: "https://propertytax.mczirakpur.org/",
      },
    ],
    map: {
      title: "Tricity Growth Hubs: Aerocity, IT City, Zirakpur & Kharar Belt",
      query: "Aerocity IT City Zirakpur Kharar Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=Aerocity+IT+City+Zirakpur+Kharar+Mohali",
    },
    sections: [
      updates.compare,
      {
        heading:
          "1. Side-by-Side Comparison Matrix Across 5 Greater Mohali Corridors",
        paragraphs: [
          "Confusing brochures pitch Aerocity, IT City, Zirakpur, Kharar, and New Chandigarh as interchangeable substitutes. In reality, they serve distinct income brackets, governance systems (direct GMADA sectors vs Municipal builder colonies), and daily commute directions. Inspect verified 2026 data side by side:",
        ],
        table: {
          caption:
            "5-Belt Greater Mohali & Tricity Property Comparison (2026–2027)",
          headers: [
            "Corridor & Jurisdiction",
            "Primary Supply & Formats",
            "Official DC Collector Rate",
            "2026 Open-Market Benchmarks",
            "Ideal Buyer Profile",
          ],
          rows: [
            [
              "GMADA Aerocity (Blocks A–J)",
              "Freehold Plots (125–500 sq yd), Kothis & MCC/PR-7 SCOs",
              "₹55,000/sq yd Res (+22%) | ₹84,000/sq yd Comm",
              "Plots ~₹1.50L–₹2.15L/sq yd; high-liquidity resales",
              "Families & NRIs wanting zero builder delay next to IXC Airport",
            ],
            [
              "GMADA IT City (66B, 82A, 83A, 101A)",
              "Plots (100–500 sq yd), Luxury Towers (Ambika, Marbella), Tech Plots",
              "₹55,000/sq yd (66A/82A) | ₹36,000/sq yd (83A)",
              "Plots ₹65k–₹1.40L+/sq yd | Flats ₹1.35–₹3.5 Cr+",
              "Tech executives, NRIs & corporate-growth plot investors",
            ],
            [
              "Zirakpur (PR-7, VIP Rd & Nagla Rd — Tehsil Dera Bassi)",
              "RERA High-Rises (Uptown Skylla, Green Lotus, Sushma, Affinity)",
              "Flats ~₹2,800–₹4,400/sq ft | Plots ₹25k–₹42k+/sq yd",
              "Flats ₹4,000–₹8,500+/sq ft (~₹52L–₹1.50 Cr+)",
              "Ambala/Panchkula/Airport commuters & ready-flat yield seekers",
            ],
            [
              "Kharar (Sec 115, 117–119, Sunny Enclave 123–125)",
              "Affordable 2–3 BHK Flats, Low-Rise Builder Floors & Colony Plots",
              "Plots ₹18k–₹28k/sq yd (Order 1550 Gillco ₹4,200/sq ft; Bajwa ₹2,500)",
              "2 BHK ₹38L–₹55L | 3 BHK ₹55L–₹85L+ | Plots ₹45k–₹75k/sq yd",
              "Sub-₹1 Cr first-time homebuyers prioritizing larger floor space",
            ],
            [
              "New Chandigarh (Eco City 1–2, MediCity — Sub-Tehsil Majri)",
              "GMADA Plots (50–2,000 sq yd), Omaxe/DLF/Manohar Townships",
              "₹60,000/sq yd (Eco City 1–2 & DLF) | ₹45,000 (Omaxe/Manohar)",
              "Eco City ₹55k–₹95k+/sq yd; peaceful Shivalik foothills",
              "PGI/Northern Chandigarh families & 5-year horizon plot buyers",
            ],
          ],
          note: "Check live collector line items on sasnagar.nic.in and cross-reference Sectors 88–89 & Aerotropolis Pockets A–J depending on target horizon.",
        },
        links: [
          {
            label: "Zirakpur PR-7 & Kharar Sec 115 Deep-Dive Guide",
            href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
            variant: "primary",
          },
          {
            label: "New Chandigarh Eco City 1–4 Maps & Rates",
            href: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
            variant: "guide",
          },
          {
            label: "Browse All 9 Official GMADA Master Plans",
            href: "/master-plans",
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. Budget-to-Corridor Decision Matrix (₹40 Lakh to ₹5 Crore+)",
        paragraphs: [
          "The fastest way to avoid mismatched weekend travel is locking your true cheque-to-keys budget first, then inspecting only the pockets engineered for that ticket tier:",
        ],
        table: {
          caption:
            "Where Each Budget Works Best Across Greater Mohali (2026–2027)",
          headers: [
            "All-In Buyer Budget",
            "Strongest Pockets & Formats",
            "Typical Gross Rental Context",
            "Key Trade-Off / Due Diligence Rule",
          ],
          rows: [
            [
              "₹40L – ₹65L",
              "Kharar Sec 115 / Sunny Enclave 2 BHK, Zirakpur Nagla Rd / Interior VIP Rd",
              "~3.5%–4.5% (fast student & starter family tenancy)",
              "Audit GMADA colony approval, storm drainage & domestic PSPCL meters",
            ],
            [
              "₹65L – ₹1.05 Cr",
              "Zirakpur PR-7 compact 2–3 BHK (Green Lotus / Affinity / Uptown) vs large Kharar 3 BHK floor",
              "~3.0%–4.2% in OC high-rises near IXC/Ambala spine",
              "Weigh high-rise clubhouse CAM vs larger floor space & Kharar bottleneck timing",
            ],
            [
              "₹1.15 Cr – ₹2.25 Cr",
              "Purab / Hero Homes Sec 88, IT City 3 BHK flats, Aerocity/Sec 89 smaller plots or builder floors",
              "~2.5%–3.5% residential; higher corporate tenant durability",
              "Verify PUDA Rules 2021 floor legality & Purab NCDRC completion status",
            ],
            [
              "₹2.50 Cr – ₹6.00 Cr+",
              "Aerocity / IT City / Sec 88–89 200–500 sq yd plots, Eco City 1–2 kothis, PR-7 pre-leased floors",
              "~1.5%–2.5% kothis vs ~6.0%–8.0% pre-leased SCO floors",
              "Model Stamp Duty on full valuation & UPN transfer fees (2.5%–5% pre-conveyance)",
            ],
          ],
          note: "Never equate gross asking yield with net cash flow—deduct CAM, 7.5%–10% MC Property Tax (rented/comm), and registry outlay.",
        },
      },
      {
        heading:
          "3. Connectivity Reality: NHAI Bypasses, Kharar Links & Airport Spine",
        bullets: [
          "PR-7 Airport Corridor & NH-205A Spur: NHAI's 10.30-km 6-lane greenfield spur (₹1,463 Cr HAM, Ceigall India Ltd.) tying NH-205A (Rajo Majra / Dera Bassi) to Zirakpur PR-7 is built to draw ~20,000 daily heavy vehicles off local bottlenecks.",
          "Zirakpur–Panchkula 19.2-km Bypass Caveat: CCEA-approved (₹1,878.31 Cr HAM) linking NH-7 Airport light point to NH-5 Old Panchkula, but subject to High Court PIL alignment revisions near Peer Muchalla saving 1,900+ trees—factor staggered delivery.",
          "Kharar–Landran Grid Acquisitions: GMADA accelerated early-2026 acquisitions across Jandpur, Daun, and Mundi Kharar for 100'–200' sector dividers alongside PR-7 extensions toward New Chandigarh.",
          "Municipal Governance Differences: Mohali urban sectors and Kharar manage property tax on mseva.lgpunjab.gov.in, whereas Zirakpur operates propertytax.mczirakpur.org—check exact UPID receipts before execution regardless of corridor.",
        ],
        links: [
          {
            label: "Verify Approved Colonies (gmada.gov.in)",
            href: "https://gmada.gov.in/en/approved-colonies",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "MC Zirakpur Online Property Tax",
            href: "https://propertytax.mczirakpur.org/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "MC Mohali & Kharar Tax (mSeva Punjab)",
            href: "https://mseva.lgpunjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Explore Aerocity Mohali Area Guide",
            href: "/areas/aerocity-mohali",
            variant: "area",
          },
          {
            label: "Explore IT City Mohali Area Guide",
            href: "/areas/it-city-mohali",
            variant: "area",
          },
          {
            label: "Explore Zirakpur Property Area Guide",
            href: "/areas/zirakpur",
            variant: "area",
          },
          {
            label: "Explore Kharar Property Area Guide",
            href: "/areas/kharar",
            variant: "area",
          },
        ],
      },
      {
        heading:
          "4. Running a Clean One-Day Tricity Comparison Tour",
        paragraphs: [
          "Avoid chasing mismatched options across 40 km in one afternoon. Shortlist two compatible pockets from the budget matrix above, verify RERA IDs, approved colonies, and DC Collector floors before travelling, and score every finalist at both 10:30 AM and 6:30 PM for actual commute time, parking width, and water/power readiness.",
        ],
        googleProfileCard: {
          businessName: "Vedang Properties",
          ratingText: "5.0 ★ Rating on Google (Verified Mohali & Tricity Advisory)",
          address:
            "171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
          profileUrl: "https://share.google/OPXRIxW7Er3fVmykt",
          reviewsUrl: "https://share.google/OPXRIxW7Er3fVmykt",
          directionsUrl:
            "https://www.google.com/maps/dir/?api=1&destination=Vedang%20Properties%20171%2C%20MCC%20-%202%2C%20Gmada%20Aerocity%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Matran%2C%20Punjab%20140306",
          badge: "Compare Mohali, Zirakpur, Kharar & New Chandigarh",
        },
        links: [
          {
            label: "Verify Property Documents Across 7 Portals",
            href: "/blog/verify-property-documents-mohali",
            variant: "primary",
          },
          {
            label: "Browse Active Vetted Property Listings",
            href: "/listings",
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "Under ₹1 Crore, should a family buy on Zirakpur PR-7 or in Kharar Sector 115?",
        answer:
          "At ~₹65L–₹95L, Zirakpur PR-7 & VIP Road fit buyers wanting high-rise gated clubhouses, corporate rental liquidity, and fast Panchkula/Airport/Ambala access, whereas Kharar Sector 115 & Sunny Enclave deliver substantially larger 3 BHK floor space or independent colony plots provided RERA, GMADA colony status, and drainage check out cleanly.",
      },
      {
        question:
          "Why are GMADA Aerocity and IT City plots costlier than Zirakpur or Kharar?",
        answer:
          "Direct GMADA planning ensures wide 40'–200' grid roads, cleaner freehold allotment/conveyance chains, lower density, municipal trunk sewerage/water, and deep resale/bank-loan liquidity.",
      },
      {
        question:
          "Which belt wins between IT City Mohali and New Chandigarh for 5-year plot holding?",
        answer:
          "IT City Sectors 83-A and 101-A (₹36,000/sq yd collector floor) sit right beside Chandigarh International Airport and southern corporate clusters, whereas Eco City 1–2 New Chandigarh (₹60,000/sq yd Majri collector floor) appeals to PGI/north-Chandigarh end-users valuing foothills serenity and MediCity.",
      },
      {
        question:
          "What is the stamp duty difference across Aerocity, Kharar, Zirakpur, and New Chandigarh?",
        answer:
          "None at the state percentage level inside urban limits—all fall in District S.A.S. Nagar paying 5% Sole Female, 6% Joint (M+F), or 7% Sole Male Stamp Duty + 1% Registration Fee on whichever is higher between deal value and local Tehsil Collector Rate.",
      },
      {
        question:
          "Where are active highway bypass improvements happening in Zirakpur vs Kharar?",
        answer:
          "NHAI is building the 10.30-km NH-205A to Zirakpur PR-07 spur (₹1,463 Cr HAM) and advancing revised alignments on the 19.2-km Zirakpur–Panchkula Bypass post-HC PIL review, while GMADA is acquiring land along Jandpur/Daun/Mundi Kharar for Kharar–Landran grid roads and PR-7 extensions.",
      },
      {
        question:
          "How do MC Property Tax portals differ across Mohali, Kharar, and Zirakpur?",
        answer:
          "MC Mohali and MC Kharar property tax bills and receipts run via mseva.lgpunjab.gov.in, whereas MC Zirakpur maintains its own dedicated UPID tax portal at propertytax.mczirakpur.org.",
      },
      {
        question:
          "Can Vedang Properties help compare ready flats and plots across all 5 belts in one visit plan?",
        answer:
          "Yes—share your true all-in budget and commute direction so we pre-filter vetted listings and master-plan pockets across two compatible corridors instead of wasting weekends in unrelated sectors.",
      },
    ],
  },
  {
    slug: "owner-checklist-selling-property-mohali",
    category: "Seller Guide",
    title:
      "Selling Property in Mohali (2026–2027): Pricing, GMADA 2.5% Transfer, 12.5% LTCG & TDS Checklist",
    metaTitle: "Sell Property in Mohali 2026: NDC & Tax",
    metaDescription:
      "Prepare a Mohali property sale with guidance on pricing, authority records, transfer fees, buyer withholding, and handover.",
    faqHeading:
      "Frequently asked questions: selling flats, plots & kothis cleanly in Mohali (2026–2027)",
    excerpt:
      "Prepare for a property sale in Mohali, Zirakpur, Kharar, or New Chandigarh. Review the asking price, seller documents, GMADA dues, withholding, and how you will hand over the property.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    author: baseAuthor,
    readTime: "16 min read",
    image: "/images/blog-owner-checklist.jpg",
    imageAlt:
      "Well-presented independent residential home ready for owner sale in Mohali",
    tags: [
      "Sell Property in Mohali",
      "GMADA Plot Transfer Process & Fee",
      "Capital Gains Tax Sale of Property 2026",
      "Section 54 54F Capital Gains",
      "NRI Sell Property Mohali TDS",
      "Property TDS Form 141",
    ],
    quickAnswer:
      "Before listing a Mohali property for sale, verify your Conveyance Deed vs un-conveyed GMADA allotment status, pull a dated UPN zero-dues ledger/NDC on puda.gov.in (or mSeva UPID tax receipt), budget GMADA's 2.5% administrative transfer fee for applicable un-conveyed sales, confirm 12.5% LTCG / buyer TDS compliance (Form 141 Sch B for residents or Sch E for NRIs), and check active S.A.S. Nagar collector floors.",
    geo: {
      latitude: "30.6371",
      longitude: "76.7582",
      locality: "GMADA Aerocity & S.A.S. Nagar (Mohali), Punjab",
    },
    keyTakeaways: [
      "Properties held >24 months qualify for LTCG: acquisitions on/after July 23, 2024 pay flat 12.5% without indexation, whereas Resident Individuals & HUFs holding property bought BEFORE July 23, 2024 can pay whichever is LOWER—12.5% (no indexation) OR 20% (with CII indexation).",
      "Save Capital Gains tax cleanly via Section 54 (reinvesting residential gains) or Section 54F (reinvesting net consideration from plots/commercial into one Indian residential house), both capped at ₹10 Crore, using PSU CGAS accounts before ITR due date.",
      "On an eligible resident sale, the buyer withholds 1% of the higher of the price or stamp-duty value when either reaches ₹50 lakh. Confirm the process separately if the seller is non-resident.",
      "Pre-conveyance GMADA transfers via puda.gov.in carry a 2.5% transfer fee of ORIGINAL allotment price for plots/flats (5.0% for built-up houses) plus applicable processing fees. Confirm the current demand and expected No Dues Certificate timeline with GMADA.",
      "Price realistically against active DC Order No. 1550 Collector floors (Section 50C minimum deemed value), verify UPID MC Property Tax clearance (mseva.lgpunjab.gov.in / mczirakpur.org), and prepare clean daylight video walkthroughs to attract pre-sanctioned buyers.",
    ],
    sources: [
      {
        label: "Income Tax India Official Portal (Capital Gains & Sec 54/54F)",
        href: "https://www.incometax.gov.in/",
      },
      {
        label: "Income Tax Department Form 141 guidance",
        href: registrySources.form141,
      },
      {
        label: "PUDA / GMADA Citizen Services (UPN NDC & Transfer)",
        href: "https://www.puda.gov.in/",
      },
      {
        label: "Jamabandi Punjab (Fard & Intkal Verification)",
        href: "https://jamabandi.punjab.gov.in/",
      },
      {
        label: "Punjab Easy Registry Portal",
        href: "https://easyregistry.punjab.gov.in/",
      },
      {
        label: "mSeva Punjab Online Property Tax",
        href: "https://mseva.lgpunjab.gov.in/",
      },
    ],
    map: {
      title: "Sell Your Property in Mohali — Vedang Properties Desk (171, MCC - 2, Gmada Aerocity, Matran)",
      query: "Vedang Properties 171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
      href: "https://www.google.com/maps/search/?api=1&query=Vedang+Properties+171,+MCC+-+2,+Gmada+Aerocity,+Sahibzada+Ajit+Singh+Nagar,+Matran,+Punjab+140306",
    },
    sections: [
      {
        heading:
          "1. Market Pricing Reality, Section 50C Floor & Financing Speed",
        paragraphs: [
          "Owners across Mohali, Aerocity, IT City, Sectors 88–89, Kharar, and Zirakpur often lose prime selling windows by anchoring asks to outlier portal ads rather than closed comparables and official District Collector floors. Serious buyers check active Collector valuations immediately under Income Tax Section 50C: if your registered Sale Deed sits below Collector valuation, the tax department treats the higher Collector Rate as deemed sale consideration for both seller Capital Gains and buyer Section 56(2)(x).",
          "Equally, unencumbered freehold titles with original conveyance chains or clean UPDs on puda.gov.in attract fast 45-to-60-day bank-funded closings—whereas missing mutation (Intkal), unsettled GMADA enhancement dues, or third-party original deed retrieval from distant bank vaults scares away salaried buyers.",
        ],
        links: [
          {
            label: "Check Active DC Collector Rate Schedule (Order 1550)",
            href: "/blog/mohali-collector-rate-2026-mc-mohali-online-property-tax-guide",
            variant: "guide",
          },
          {
            label: "List Your Property Cleanly with Vedang Properties",
            href: "/sell-property-mohali",
            variant: "primary",
          },
        ],
      },
      {
        heading:
          "2. 2026–2027 Seller Capital Gains Rules: 12.5% LTCG, Indexation Choice & Section 54/54F",
        paragraphs: [
          "Computing Capital Gains accurately BEFORE signing an Agreement to Sell prevents last-minute tax shocks and gives time to structure Section 54 / 54F reinvestment or Capital Gains Account Scheme (CGAS) deposits ahead of Income Tax Return deadlines:",
        ],
        table: {
          caption:
            "Indian Real Estate Capital Gains, Grandfathering & Exemption Framework (2026–2027)",
          headers: [
            "Tax Provision",
            "Eligibility / Holding Rule",
            "Exact Computation & Statutory Ceiling",
          ],
          rows: [
            [
              "Short-Term vs Long-Term Holding",
              "≤24 months (STCG) | >24 months (LTCG)",
              "STCG adds to total income taxed at normal slab rates; >24 months unlocks concessional LTCG",
            ],
            [
              "New Acquisitions (Bought ≥ July 23, 2024)",
              "All sellers (Resident, HUF, NRI)",
              "Flat 12.5% LTCG without CII indexation (+ applicable surcharge & 4% cess)",
            ],
            [
              "Grandfathering Choice (Bought < July 23, 2024)",
              "Resident Individuals & HUFs ONLY",
              "Compare 12.5% (no indexation) vs 20% (with Cost Inflation Index) and pay LOWER tax",
            ],
            [
              "NRI Sellers (Pre- or Post-July 2024 Assets)",
              "Non-Resident Indians / OCIs",
              "Dual 20% CII grandfathering choice does NOT apply; flat 12.5% LTCG without indexation (+ surcharge/cess)",
            ],
            [
              "Section 54 (Selling Residential House/Flat)",
              "Reinvest Capital Gains only",
              "Buy 1 residential home in India (1 yr before / 2 yrs after) or construct (within 3 yrs); ₹10 Cr cap",
            ],
            [
              "Section 54F (Selling Plot / Commercial SCO)",
              "Reinvest ENTIRE Net Sale Consideration",
              "Proportionate exemption into one Indian residential house; capped at ₹10 Crore investment",
            ],
            [
              "Capital Gains Account Scheme (CGAS)",
              "Unspent funds at ITR filing due date",
              "Deposit unutilized gain (Sec 54) or net proceeds (Sec 54F) in designated PSU bank CGAS before filing ITR",
            ],
          ],
          note: "Consult a practicing Chartered Accountant for exact CII computations, acquisition stamp-duty deductions, indexed cost of improvements, and Section 54EC bond eligibility.",
        },
        links: [
          {
            label: "Income Tax India Official Tax Portal",
            href: "https://www.incometax.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Income Tax Department Form 141 guidance",
            href: registrySources.form141,
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "3. Buyer withholding for resident and non-resident sellers",
        paragraphs: [
          "TDS rules create major friction on closing day when owners assume uniform rules apply:",
        ],
        bullets: [
          "For eligible resident-seller purchases, Section 393(1) uses 1% of the higher of consideration and stamp-duty value when either is at least ₹50 lakh. For payments or credits from 1 April 2026, use Form 141, Schedule B.",
          "For non-resident sellers, ask a tax adviser to check Section 393(2), the applicable rate and base, and any valid lower or nil deduction certificate. The Income Tax Department provides Schedule E of Form 141 for applicable property transfers from 1 October 2026.",
          "FEMA $1 Million Annual Repatriation & AD Bank Forms: Credit NRI sale proceeds strictly into your NRO account; remittance abroad up to USD 1 million per financial year requires tax clearance and current CA certifications aligned with streamlined Authorized Dealer Bank compliance equivalents (Forms 145 / 146 replacing legacy 15CA/15CB filings).",
        ],
        callout: {
          title: "Check withholding before agreeing to closing dates",
          body: "A seller who needs a lower or nil deduction certificate can ask a tax adviser whether Form 128 applies. Agree how withholding, filing, and any certificate will be handled before committing to a closing date.",
          tone: "warning",
        },
      },
      {
        heading:
          "4. Official GMADA Pre-Conveyance Transfer, UPN NDC & Municipal Tax Clearance",
        paragraphs: [
          "If your plot or flat in Aerocity, IT City, Sectors 76–89, or Eco City has not yet had a Conveyance Deed executed (un-conveyed allotment/re-allotment), or even if it is freehold resale, assemble these mandatory clearances before entertaining serious offers:",
        ],
        bullets: [
          "GMADA UPN Financial Ledger & 5-Day NDC (puda.gov.in): Log in via Unique Property Number + mobile OTP to confirm zero unpaid installments (which accrue 12% normal + up to 18% compounded half-yearly penal interest) or enhancement/extension dues, then download online NDC (~5 working days).",
          "For a pre-conveyance transfer, use the original allotment or auction price and the applicable property category. Confirm processing charges against GMADA’s demand.",
          "Municipal Property Tax & Utility Zero-Dues: Clear latest annual dues against your UPID on mseva.lgpunjab.gov.in (MC Mohali / MC Kharar) or propertytax.mczirakpur.org (MC Zirakpur) and retain latest PSPCL electricity + water bills.",
          "Jamabandi Fard & Mortgage Foreclosure Timeline: Confirm prior Intkal (mutation) reflects your name on jamabandi.punjab.gov.in and obtain a written loan-release turnaround schedule if mortgaged.",
        ],
        links: [
          {
            label: "Check GMADA UPN Ledger & Apply NDC (puda.gov.in)",
            href: "https://www.puda.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Verify Ownership Mutation on Jamabandi Punjab",
            href: "https://jamabandi.punjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Check UPID Municipal Tax on mSeva Punjab",
            href: "https://mseva.lgpunjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "5. Preparing Clean Walkthrough Media, Qualifying Buyers & Closing via Easy Registry",
        paragraphs: [
          "Owners save weeks of fruitless site visits by pairing crisp 60-second daylight video walks (showing entry street width, main rooms, parking bay, and facing) with transparent disclosure of tenant lock-in dates or renovation work. Under Punjab Easy Registry (easyregistry.punjab.gov.in), draft deeds undergo 48-hour online pre-check before appointment booking, enabling smooth single-visit execution across S.A.S. Nagar Sub-Registrar offices once your buyer's home-loan sanction letter and withholding and filing steps align.",
        ],
        googleProfileCard: {
          businessName: "Vedang Properties",
          ratingText: "5.0 ★ Rating on Google (Verified Aerocity & Mohali Advisory)",
          address:
            "171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
          profileUrl: "https://share.google/OPXRIxW7Er3fVmykt",
          reviewsUrl: "https://share.google/OPXRIxW7Er3fVmykt",
          directionsUrl:
            "https://www.google.com/maps/dir/?api=1&destination=Vedang%20Properties%20171%2C%20MCC%20-%202%2C%20Gmada%20Aerocity%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Matran%2C%20Punjab%20140306",
          badge: "Pre-Vetted Owner Resale & NRI Assistance",
        },
        links: [
          {
            label: "Share Property Details for Owner Sale Support",
            href: "/sell-property-mohali",
            variant: "primary",
          },
          {
            label: "Open Punjab Easy Registry Portal",
            href: "https://easyregistry.punjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "How is Long-Term Capital Gains taxed when selling Mohali property in 2026–2027?",
        answer:
          "Properties held over 24 months qualify as Long-Term Capital Assets: purchases on or after July 23, 2024 face a flat 12.5% LTCG tax without indexation. Resident Individuals and HUFs selling property bought BEFORE July 23, 2024 can calculate tax under both 12.5% (without indexation) and 20% (with CII indexation) and pay the lower figure.",
      },
      {
        question:
          "Can NRI owners also choose the old 20% with indexation rule on pre-2024 Mohali property?",
        answer:
          "No. The optional 20% with CII indexation grandfathering rule applies exclusively to Resident Individuals and HUFs—NRI sellers pay 12.5% LTCG without indexation (+ surcharge & cess) and should ask a tax adviser about any applicable lower or nil deduction certificate.",
      },
      {
        question:
          "How do Section 54 and Section 54F exemptions differ when selling a house vs a plot in Mohali?",
        answer:
          "Under Section 54 (selling a residential house/flat), you reinvest only the Capital Gains into another residential house in India within 1 year before / 2 years after sale (3 years to construct). Under Section 54F (selling a vacant plot or SCO), you must reinvest the ENTIRE net sale consideration to exempt full proportional LTCG—both capped at ₹10 Crore.",
      },
      {
        question:
          "What does GMADA charge for pre-conveyance plot or house transfer in Mohali?",
        answer:
          "Per PUDA/GMADA citizen rules (puda.gov.in), pre-conveyance transfer levies 2.5% of the ORIGINAL allotment price for plots/flats (5.0% for built-up kothis) plus applicable processing fees. Ask GMADA to confirm any remission on a family transfer.",
      },
      {
        question:
          "How long does a GMADA NDC take and does it clear MC Mohali Property Tax?",
        answer:
          "An online GMADA No Dues Certificate (NDC) processes in roughly 5 working days once UPN balances clear on puda.gov.in, but it strictly covers authority dues—sellers must separately settle UPID Property Tax on mseva.lgpunjab.gov.in (Mohali/Kharar) or propertytax.mczirakpur.org (Zirakpur).",
      },
      {
        question:
          "Does the buyer or seller deposit 1% TDS on Mohali property sales above ₹50 lakh?",
        answer:
          "For eligible resident sales, the buyer withholds 1% of the higher of consideration or stamp-duty value if either reaches ₹50 lakh. For payments or credits from 1 April 2026, the filing route is Form 141, Schedule B.",
      },
      {
        question:
          "How can NRI sellers avoid getting 12.5%+ TDS deducted on the entire gross sale value?",
        answer:
          "Ask a tax adviser about the requirements for a lower or nil deduction certificate, including Form 128 under the Income-tax Rules, 2026. Confirm withholding and filing before fixing the payment date.",
      },
      {
        question:
          "What documents should an owner gather before advertising a property for sale in Mohali?",
        answer:
          "Assemble original Conveyance Deeds or GMADA Re-Allotment Letters, latest GMADA UPN NDC / bank foreclosure quote, updated QR-signed Jamabandi Fard showing completed Intkal, paid MC tax PDF receipt, and clear daylight photos/walkthrough video.",
      },
    ],
  },
];
