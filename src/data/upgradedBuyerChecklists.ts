import { updates } from "./decemberGuides";
import type { Article } from "./site";
import { registrySources } from "./propertyRegistry";

const baseAuthor = "Vedang Properties";

const verificationSources = [
  {
    label: "Punjab RERA Official Project Search",
    href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
  },
  {
    label: "Jamabandi Punjab (Fard & Ownership Search)",
    href: "https://jamabandi.punjab.gov.in/",
  },
  {
    label: "Punjab Land Records Society (PLRS)",
    href: "https://www.plrs.org.in/",
  },
  {
    label: "Punjab Easy Registry / NGDRS Portal",
    href: "https://easyregistry.punjab.gov.in/",
  },
  {
    label: "District S.A.S. Nagar Collector Rate PDFs",
    href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
  },
  {
    label: "GMADA Official Approved Colonies Directory",
    href: "https://gmada.gov.in/en/approved-colonies",
  },
  {
    label: "PUDA / GMADA Citizen Services (UPN & NDC)",
    href: "https://www.puda.gov.in/",
  },
  {
    label: "PSPCL Electricity Connection & Consumer Services",
    href: "https://www.pspcl.in/",
  },
];

export const upgradedBuyerChecklists: Article[] = [
  {
    slug: "premium-homes-mohali-2026-checklist",
    category: "Buyer Guide",
    title:
      "Premium Homes in Mohali (2026–2027): Luxury Flats, Kothis, Collector Rates & Livability Checklist",
    metaTitle: "Luxury Flats & Homes Mohali 2026: Checklist",
    metaDescription:
      "Compare premium flats, kothis and builder floors across Mohali. Check collector rates, approved plans, usable space and purchase costs before a site visit.",
    faqHeading:
      "Frequently asked questions: buying luxury flats, villas & kothis in Mohali",
    excerpt:
      "Compare luxury homes in Mohali using collector-rate schedules, usable area, building approvals and the full cost of moving in.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    author: baseAuthor,
    readTime: "16 min read",
    image: "/images/blog-premium-homes.jpg",
    imageAlt:
      "Modern luxury residential tower and landscaped courtyard in Mohali",
    tags: [
      "Luxury Flats in Mohali",
      "Premium Homes Mohali",
      "Ready to Move Flats Airport Road",
      "Builder Floors vs Apartments Mohali",
      "Hero Homes Sector 88",
      "Falcon View Sector 66A",
      "Mohali Collector Rate 2026",
    ],
    quickAnswer:
      "Shortlist premium ₹1.25 Cr–₹5 Cr+ homes in Mohali (Aerocity, PR-7 Airport Road, Sectors 88–89, New Chandigarh) by comparing Section 2(k) RERA carpet area rather than super area, checking tower-specific Occupancy Certificates and April 2026 Stilt+4 rules, reviewing S.A.S. Nagar collector floors, and budgeting 6.25%–8.25% registry charges (reg. capped at ₹2L) plus 1% TDS.",
    geo: {
      latitude: "30.6805",
      longitude: "76.7270",
      locality: "Airport Road (PR-7), Aerocity & New Chandigarh, Punjab",
    },
    keyTakeaways: [
      "Demand for luxury homes in Mohali above ₹1.35 Crore clusters along PR-7 Airport Road (Sec 66A–67), Sector 70, Sector 88 (Hero Homes / Purab Premium), IT City Sector 66B, Wave Estate (85/99), and New Chandigarh Eco City.",
      "Compare every apartment strictly by usable Carpet Area efficiency (ideally 65%–75% of Super Area), apartments per lift core (under 30–35 per shaft), acoustic glazing on PR-7, and active tower Occupancy Certificate (OC).",
      "Active DC S.A.S. Nagar Collector Rates (Order No. 1550) benchmark core luxury societies at ₹7,000/sq ft (Falcon View, Signature Tower, ATS Sec 121), ₹6,700/sq ft (Homeland Heights), ₹5,400/sq ft (Hero Homes Sec 88), and ₹4,700/sq ft (Purab Premium).",
      "On independent kothis and builder floors, verify sanctioned zoning against PUDA Building Rules, 2021 after Punjab withdrew the temporary Unified Building Rules 2025 (removing blanket Stilt + 4 assumptions).",
      "Budget separately for stamp duty, registration, infrastructure charges, and any applicable GST or society deposits. Plan property purchase TDS as withholding from the seller’s payment.",
    ],
    map: {
      title: "Premium Residential Corridors in Mohali (Sec 66A, 70, 88 & Airport Rd)",
      query: "Sector 66A Sector 88 Aerocity Airport Road Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=Sector+66A+Sector+88+Airport+Road+Mohali+Punjab",
    },
    sources: [
      {
        label: "District S.A.S. Nagar Collector Rate Schedules (2025–2026)",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "Punjab RERA Official Project Registry",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
      {
        label: "GMADA Zoning, Building Rules & Layout Plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "mSeva Punjab Online Property Tax (UPID Check)",
        href: "https://mseva.lgpunjab.gov.in/",
      },
      {
        label: "PSPCL Official Electricity Services",
        href: "https://www.pspcl.in/",
      },
    ],
    sections: [
      {
        heading:
          "1. High-Intent Buyer Reality: What Separates Real Luxury in Mohali (2026–2027)",
        paragraphs: [
          "Over 60% of high-budget searches in Mohali—from 'ready to move flats near Chandigarh Airport Road' to 'luxury 3+1 BHK and 1-Kanal kothis in Sector 88 / 66B / 70'—now sit above the ₹1 Crore to ₹4.5 Crore+ tier. Yet two glossy developments across the same Sector 66–88 divider can deliver drastically different living comfort, maintenance predictability, and resale liquidity.",
          "Start by measuring livability with objective numbers rather than show-flat decor: verify Carpet Area as a percentage of Super Area (many ultra-dense towers load 32%–40% in common corridors and club shafts), inspect natural light paths on lower vs upper floors, check basement EV parking turning radius, and verify whether your specific tower already carries an Occupancy Certificate (OC) and permanent domestic PSPCL connection.",
        ],
        bullets: [
          "Carpet vs. Super Area Test: Divide the all-in base price by RERA Carpet Area—two flats both advertised as '2,400 sq ft' can differ by 250+ sq ft of actual bedroom and living usability.",
          "Acoustic & Traffic Buffer: Along 200-ft PR-7 Airport Road and Sector 66A–70 edges, test window double-glazing during evening traffic before picking a main-road balcony stack.",
          "Elevator Wait Ratio & Service Shafts: Check total apartments per passenger + service lift core (ideally ≤30–35 flats per core) and confirm enclosed fire-escape staircases and wet-area waterproofing.",
        ],
        links: [
          {
            label: "Builder Floors vs Luxury Apartments Mohali Guide",
            href: "/blog/builder-floors-vs-luxury-apartments-mohali-comparison-guide",
            variant: "guide",
          },
          {
            label: "Luxury Apartments Airport Road Mohali",
            href: "/blog/luxury-apartments-airport-road-mohali-marbella-homeland-falcon-hero-homes",
            variant: "guide",
          },
          {
            label: "Verify Project Registration on Punjab RERA",
            href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. Active DC Collector Rates Across Premium Mohali Societies (Order No. 1550)",
        paragraphs: [
          "Deputy Commissioner S.A.S. Nagar Order No. 1550 (dated 14/10/2025, enforced from 23/10/2025 onwards) establishes society-by-society collector baselines per sq ft of Covered Area (with select societies explicitly noted on Carpet Area basis). Checking this table before negotiation tells you the exact statutory white-cheque floor under Section 47-A of the Indian Stamp Act:",
        ],
        table: {
          caption:
            "Verified Tehsil Mohali Premium Society Collector Rates & Assessment Notes (2026)",
          headers: [
            "Luxury Society / Corridor",
            "Sector Location",
            "Active DC Collector Rate",
            "YoY Revision & Technical Audit Note",
          ],
          rows: [
            [
              "Falcon View, Signature Tower & Sky Gardens",
              "Sector 66A / Airport Rd",
              "₹7,000 / sq ft",
              "+4% revision; schedule notes Carpet Area basis on select blocks",
            ],
            [
              "ATS Casa Espana / JLPL Sector 121",
              "Sector 121",
              "₹7,000 / sq ft",
              "+4% revision; compare Sector 121 traffic & resale closing values",
            ],
            [
              "Homeland Heights",
              "Sector 70",
              "₹6,700 / sq ft",
              "0% change (held flat); flagship mature luxury landmark",
            ],
            [
              "Hero Homes",
              "Sector 88",
              "₹5,400 / sq ft",
              "+4% revision; RERA blocks PBRERA-SAS81-PR0522 / PR0828 / PR1114",
            ],
            [
              "Ambika La Parisian (IT City)",
              "Sector 66 Beta",
              "₹5,200 / sq ft",
              "0% change; Carpet area basis noted on schedule",
            ],
            [
              "GMADA Purab Premium Apartments",
              "Sector 88 (Block B)",
              "₹4,700 / sq ft",
              "-10% reduction vs ₹5,200; inspect NCDRC CC reassessment & seepage status",
            ],
            [
              "Wave Estate (Country Coloniser) & Multitech",
              "Sec 80–81 / Sec 85 / Sec 90–91",
              "₹4,000 / sq ft",
              "+8% to +33% revision across township housing pockets",
            ],
          ],
          note: "Source: Pages 21–24 of Tehsil Mohali 2025–26 Collector Schedule on sasnagar.nic.in. Built-up independent homes calculate Plot Collector Rate (₹55,000/sq yd core Mohali) + 10% Ground Floor + 5% per upper floor.",
        },
        links: [
          {
            label: "Download Official S.A.S. Nagar Collector Schedules",
            href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Read Full Mohali Collector Rate & MC Tax Guide",
            href: "/blog/mohali-collector-rate-2026-mc-mohali-online-property-tax-guide",
            variant: "guide",
          },
          {
            label: "Check Sectors 88 & 89 Purab vs Hero Homes Guide",
            href: "/blog/gmada-sector-88-89-mohali-layout-map-pdf-purab-premium-plot-rates-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "3. Independent Builder Floors & Kothis: PUDA Building Rules 2021 vs. Withdrawn Stilt + 4",
        paragraphs: [
          "Buyers comparing high-end apartments against newly built independent floors in Aerocity, IT City, Sectors 76–89, or Wave Estate must verify floor legality carefully. In late October 2025, the Punjab Cabinet notified the 'Punjab Unified Building Rules, 2025' proposing conditional Stilt + 4 construction (up to 21 meters in new sectors vs Stilt + 3 / 13m in older belts). However, following judicial scrutiny by the High Court over infrastructure capacity, the Punjab Government formally WITHDREW the 2025 Unified Rules.",
          "Consequently, building plans in GMADA estates reverted strictly to the PUDA Building Rules, 2021 and plot-specific architectural/zoning schedules (typically capping independent plots at lower Ground + 2 / 3 floor stipulations per pocket rather than a blanket Stilt + 4 permission). Never buy a 4th independent floor expecting bank loan or Completion Certificate without checking the exact GMADA-sanctioned drawing.",
        ],
        callout: {
          title: "No Blanket Stilt + 4 Rule in GMADA Sectors",
          body: "Confirm with a GMADA-empanelled architect and the plot's exact Zoning Plan on gmada.gov.in whether independent multi-unit floors carry individual sanctioned Occupancy Certificates, distinct share-deed rights, and separate PSPCL meters before paying token money.",
          tone: "warning",
        },
        links: [
          {
            label: "Verify GMADA Zoning & Building Rules Archive",
            href: "https://gmada.gov.in/en/information/zoning-layout-plans",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Browse All 9 Official GMADA Master Plan PDFs",
            href: "/master-plans",
            variant: "primary",
          },
        ],
      },
      {
        heading:
          "4. Worked All-In Cost Breakdown: ₹2.00 Crore Luxury Flat in Mohali",
        paragraphs: [
          "A ₹2.00 Crore headline quote regularly requires ₹2.16 Crore to ₹2.32 Crore once statutory levies, GST (if under construction), and developer handover charges factor in. Below is an exact working model under active Punjab revenue rules:",
        ],
        table: {
          caption:
            "Sample All-In Outlay for a ₹2.00 Cr Ready-to-Move (OC) Luxury Flat in Mohali",
          headers: [
            "Cost / Statutory Line Item",
            "Sole Female Buyer (5.25% Duty+Infra)",
            "Joint Male + Female (6.25% Duty+Infra)",
            "Sole Male Buyer (7.25% Duty+Infra)",
          ],
          rows: [
            [
              "Agreed Base Property Value (Above Collector Floor)",
              "₹2,00,00,000",
              "₹2,00,00,000",
              "₹2,00,00,000",
            ],
            [
              "Stamp duty and infrastructure charges",
              "₹10,50,000",
              "₹12,50,000",
              "₹14,50,000",
            ],
            [
              "Registration Fee (1%, check Ngdrs/Easy Registry cap)",
              "₹2,00,000",
              "₹2,00,000",
              "₹2,00,000",
            ],
            [
              "GST (Ready Tower with Valid OC vs Under-Construction)",
              "₹0 (with OC) | ₹10,00,000 (5% UC)",
              "₹0 (with OC) | ₹10,00,000 (5% UC)",
              "₹0 (with OC) | ₹10,00,000 (5% UC)",
            ],
            [
              "1% TDS withheld from the resident seller’s payment under Section 393(1)",
              "₹2,00,000 via Form 141, Schedule B",
              "₹2,00,000 via Form 141, Schedule B",
              "₹2,00,000 via Form 141, Schedule B",
            ],
            [
              "Total Cheque + Govt Registry Outlay (Ready OC, Excl. Interiors)",
              "₹2,12,50,000*",
              "₹2,14,50,000*",
              "₹2,16,50,000*",
            ],
          ],
          note: "*Add developer/RWA IFMS, club charges, parking/power backup charges & interiors as per buyer-builder agreement. Registration fee caps at ₹2,00,000 under Punjab schedules; verify final Easy Registry challan before e-Stamp purchase.",
        },
        links: [
          {
            label: "Full Punjab Stamp Duty & Easy Registry Guide",
            href: "/blog/stamp-duty-and-property-registration-mohali-2026",
            variant: "guide",
          },
          {
            label: "Check Easy Registry Online Workflow",
            href: "https://easyregistry.punjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "5. RERA Recovery Enforcement, Completion Certificates & Tax Hygiene",
        paragraphs: [
          "During late 2026, two major accountability triggers reshaped Mohali buyer due diligence: S.A.S. Nagar Administration initiated a strict 90-day recovery timeline across ₹86+ crore in pending RERA decrees against defaulting promoters (including asset freezes by Day 25 and auctions by Day 90), while NCDRC directed Completion Certificate reassessments in Sector 88 Purab Premium (underscoring why basement seepage, fire safety, and RWA maintenance audits matter even in authority-built towers).",
        ],
        bullets: [
          "Verify Active RERA Status: Confirm zero lapsed registration validity or unresolved recovery certificates on rera.punjab.gov.in before transferring booking or resale equity.",
          "Inspect Tower-Level OC/CC & PSPCL Meter: Ask for the Occupancy Certificate specific to your exact tower/block plus permanent domestic electricity billing on pspcl.in rather than costly temporary DG/builder supply.",
          "Verify UPID Municipal Property Tax: Confirm zero unpaid arrears on mseva.lgpunjab.gov.in (MC Mohali Category-A taxes self-occupied >125 sq yd homes at 0.5%–1.0% of Annual Value, and rented luxury flats/kothis at 7.5%).",
        ],
        links: [
          {
            label: "Complete 7-Portal Verification Guide",
            href: "/blog/verify-property-documents-mohali",
            variant: "primary",
          },
          {
            label: "Check MC Property Tax on mSeva Punjab",
            href: "https://mseva.lgpunjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "6. Two-Visit Inspection Protocol & Working with Vedang Properties",
        paragraphs: [
          "Never finalize a ₹1.5–₹4 Crore luxury home after a single daylight model-flat tour. Inspect once in daylight (testing bedroom widths, cross-ventilation, bathroom slopes, balcony seepage, and shaft odors) and once between 6:00 PM and 8:00 PM (testing PR-7 turning congestion, basement ramp ease, security gates, and ambient traffic noise).",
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
          badge: "Curated Luxury Flats, Kothis & Sector 88–66A Shortlisting",
        },
        links: [
          {
            label: "Browse Active Mohali Residential Listings",
            href: "/listings",
            variant: "primary",
          },
          {
            label: "Speak with a Residential Advisor",
            href: "/residential-property-mohali",
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "What is the stamp duty and registration cap for luxury apartments in Mohali (2026–2027)?",
        answer:
          "Budget for basic stamp duty, infrastructure charges, and the registration fee separately. For an ordinary sale deed, the 1% registration fee is generally capped at ₹2 lakh. Confirm the exact charges on the Easy Registry challan.",
      },
      {
        question:
          "Are Stilt + 4 independent builder floors allowed across GMADA Mohali sectors?",
        answer:
          "No blanket Stilt + 4 permission applies today. Although Punjab briefly notified Unified Building Rules 2025 proposing conditional Stilt + 4 limits, the state government subsequently withdrew those 2025 rules following High Court review, reverting Mohali plot approvals back to PUDA Building Rules, 2021 and pocket-specific GMADA zoning controls.",
      },
      {
        question:
          "Why does Purab Premium Sector 88 have a lower collector rate (₹4,700/sq ft) than Hero Homes (₹5,400/sq ft)?",
        answer:
          "Under DC Order No. 1550, Purab Premium Apartments received a -10% collector rate adjustment to ₹4,700/sq ft while neighboring Hero Homes stands at ₹5,400/sq ft. Secondary pricing also reflects maintenance differences and NCDRC directives ordering GMADA to reassess Purab Premium completion certificates.",
      },
      {
        question:
          "Is GST payable on ready-to-move luxury flats near Airport Road Mohali?",
        answer:
          "No. If the specific residential tower holds a valid Occupancy Certificate (OC) / Completion Certificate prior to your sale deed, GST is 0%. Under-construction non-affordable residential flats attract 5% GST without ITC.",
      },
      {
        question:
          "How do luxury apartment collectors calculate stamp duty on Airport Road vs Sector 88?",
        answer:
          "Per Basic Guideline Rule #8 of the Tehsil Mohali Collector schedule, apartments assess collector valuation on Covered Area (with specific Airport Road projects like Falcon View and Ambika La Parisian noting Carpet Area basis in the gazetted table).",
      },
      {
        question:
          "What monthly maintenance and property tax should buyers expect in Mohali luxury towers?",
        answer:
          "Society CAM typically runs ₹3.0 to ₹6.5+/sq ft/month depending on clubhouses, chilled water/power backup, and security, while MC Mohali Property Tax calculates at 0.5%–1.0% of Annual Value for self-occupied properties above 125 sq yd / 500 sq ft (rising to 7.5% if rented out).",
      },
      {
        question:
          "How do I verify RERA compliance and electricity load before paying a booking token?",
        answer:
          "Check active registration and completion dates on rera.punjab.gov.in, demand tower-specific OC proof, verify domestic PSPCL sanctioned load rather than temporary meters on pspcl.in, and verify zero unpaid municipal tax on mseva.lgpunjab.gov.in.",
      },
    ],
  },
  {
    slug: "buying-plot-mohali-shortlisting-checks",
    category: "Buyer Guide",
    title:
      "Buying a Plot in Mohali (2026–2027): GMADA Plot Sizes, Transfer Fees, Collector Rates & Verification",
    metaTitle: "Plots in Mohali 2026: Transfer Fee & Checks",
    metaDescription:
      "Buy plots safely in Aerocity, IT City, Sectors 88–89 & New Chandigarh: GMADA 2.5%/5% transfer fees, ₹55k–₹65k collector floors, LOI vs Freehold & PUDA 2021 rules.",
    faqHeading:
      "Frequently asked questions: buying residential plots in GMADA Mohali & New Chandigarh",
    excerpt:
      "Shortlist freehold plots and land-pooling LOIs in Mohali safely: distinguish Conveyance Deeds from Re-Allotments and LOIs, check the applicable GMADA transfer and processing fees, match 100–1,000 sq yd D.T.P. dimensions, and verify PUDA Building Rules 2021.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    webStorySlug: "mohali-plot-five-documents",
    author: baseAuthor,
    readTime: "16 min read",
    image: "/images/blog-plot-checks.jpg",
    imageAlt:
      "Wide landscaped residential avenue with freehold plots and independent kothis in Mohali",
    tags: [
      "Plots in Mohali",
      "GMADA Plots for Sale",
      "GMADA Plot Transfer Fee",
      "Aerocity IT City Plots",
      "1 Kanal Plot Mohali",
      "Land Pooling LOI Mohali",
      "PUDA Building Rules 2021",
    ],
    quickAnswer:
      "Before buying a residential plot in Mohali, distinguish a registered Freehold Conveyance Deed from an un-conveyed GMADA Re-Allotment Letter or farmer land-pooling LOI. Verify exact D.T.P. plot dimensions on official layout plans, check PUDA UPN ledgers and enhancement dues, budget GMADA transfer/processing fees where applicable, and review PUDA Building Rules 2021 setbacks and height caps.",
    geo: {
      latitude: "30.6720",
      longitude: "76.7550",
      locality: "GMADA Urban Estate Plots, S.A.S. Nagar (Mohali), Punjab",
    },
    keyTakeaways: [
      "Identify exact plot title before comparing prices: Freehold Registered Conveyance Deed (bank loan ready), Un-conveyed GMADA Re-Allotment (transferable via puda.gov.in), Land-Pooling LOIs in Aerotropolis/Eco City 3 (no standard bank loans), or Private Colony RERA Plots.",
      "Pre-conveyance GMADA plot transfers on puda.gov.in carry a 2.5% transfer fee of the ORIGINAL allotment price (5.0% for built-up kothis) plus processing charges per GMADA’s demand, ~5 working days NDC turnaround via Unique Property Number (UPN), and 12%–18% penal interest on overdue installments.",
      "Under DC Order No. 1550 & Majri schedules, core Mohali plots carry a ₹55,000/sq yd collector floor (₹36k in IT City 83A & Sec 92–104+), New Chandigarh Eco City 1–2 sits at ₹60,000/sq yd, and GMADA revised new-sector base allotment benchmarks toward ₹65,000/sq yd.",
      "Following withdrawal of Punjab Unified Building Rules 2025, Mohali residential plot construction follows PUDA Building Rules, 2021 + plot-specific zoning plans—confirm allowable floors, setbacks & ground coverage on gmada.gov.in before assuming Stilt + 4.",
      "Under DC Basic Guidelines #5–7, any plot split below 500 sq meters in urban or rural belts is assessed at urban residential rates—and buyers must download official D.T.P. layout PDFs on /master-plans to catch 66kV lines or PLPA overlaps early.",
    ],
    map: {
      title: "GMADA Plotted Sectors (Aerocity, IT City & Sectors 88–89 Mohali)",
      query: "GMADA Aerocity IT City Sector 88 Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=GMADA+Aerocity+IT+City+Sector+88+Mohali",
    },
    sources: verificationSources,
    sections: [
      {
        heading:
          "1. Four Distinct Legal Categories of Plots in Mohali & New Chandigarh",
        paragraphs: [
          "Two residential plots priced side by side in Greater Mohali can carry completely different financing eligibility, transfer costs, and delivery timelines. Always classify which legal bucket a plot sits in during your first phone screen:",
        ],
        table: {
          caption:
            "Mohali & New Chandigarh Plot Categories: Title, Bank Loans & Transfer Desk",
          headers: [
            "Legal Category",
            "Where Found in 2026–2027",
            "Bank Loan Availability",
            "Mandatory Execution & Portal Check",
          ],
          rows: [
            [
              "Registered Freehold Conveyance Plot",
              "Phases 1–11, Sectors 76–80, Aerocity A–J, IT City 66A/82A, Eco City 1–2, Sec 88–89",
              "Readily funded (up to 70%–80% by PSU/private banks)",
              "Sub-Registrar Sale Deed on easyregistry.punjab.gov.in + PLRS Intkal + GMADA endorsement",
            ],
            [
              "Un-Conveyed GMADA Allotment / Re-Allotment",
              "Newer IT City 83A/101A lots & select Sec 88–89 allotment files",
              "Partial funding on approved files once NDC & dues clear",
              "Permission to Transfer via UPN on puda.gov.in (confirm the applicable fee against the original allotment letter)",
            ],
            [
              "Land-Pooling Letter of Intent (LOI)",
              "GMADA Aerotropolis (Pockets A–J) & Eco City 3 (Mullanpur)",
              "No standard bank retail mortgage on un-demarcated LOIs",
              "Physical GMADA Estate Office verification + check Pocket A ~927 Ac litigation status",
            ],
            [
              "Private RERA / Approved Colony Plots",
              "Wave Estate 85/99, Sunny Enclave 123–125, Gillco/TDI, Sec 115 Kharar",
              "Funded ONLY if GMADA-approved & RERA-active",
              "Verify gmada.gov.in/en/approved-colonies, CLU, active RERA & developer NOC",
            ],
          ],
          note: "DC S.A.S. Nagar Basic Guidelines #5–7 strictly prohibit registering sub-500 sq m fragmented parcels at cheap agricultural acre rates.",
        },
        links: [
          {
            label: "Browse All 9 Official GMADA Master Plan PDFs",
            href: "/master-plans",
            variant: "primary",
          },
          {
            label: "Verify Approved Colonies on GMADA.gov.in",
            href: "https://gmada.gov.in/en/approved-colonies",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Check UPN Ledger & NDC on PUDA.gov.in",
            href: "https://www.puda.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. Official GMADA Transfer Fee, NDC Process & Penal Interest Rules (PUDA Portal)",
        paragraphs: [
          "For pre-conveyance GMADA allotments (plots or flats where Sale Deed/Conveyance has not yet been executed), ownership shifts cleanly through PUDA/GMADA Citizen Services using the property's Unique Property Number (UPN) at puda.gov.in. Budget the exact authority charges before negotiating Biana:",
        ],
        table: {
          caption:
            "Verified GMADA Plot/House Pre-Conveyance Transfer & NDC Schedule (puda.gov.in)",
          headers: [
            "Fee / Charge Component",
            "Official Basis / Rate",
            "Practical Buyer & Seller Note",
          ],
          rows: [
            [
              "Transfer Fee (Residential Plots & Flats)",
              "2.5% of Original Allotment Price",
              "Assessed on original GMADA allotment value—NOT current resale market rate",
            ],
            [
              "Transfer Fee (Built-Up Kothis / Houses)",
              "5.0% of Original Allotment Price",
              "Applies where constructed GMADA house transfers pre-conveyance",
            ],
            [
              "Processing / Administrative Fee",
              "Check the current fee on the GMADA demand",
              "Paid online on puda.gov.in with application & attested buyer/seller affidavits",
            ],
            [
              "Immediate Blood-Relation Transfer",
              "Core 2.5% Transfer Fee Exempt",
              "Applicable between parents, children, spouse/siblings per rules (nominal processing applies)",
            ],
            [
              "No Dues Certificate (NDC) Processing",
              "~5 Working Days Online",
              "Confirms zero GMADA installments/extension arrears; does NOT clear MC Tax or PSPCL",
            ],
            [
              "Delayed Installment Penal Interest",
              "12% normal + up to 18% p.a. (compounded half-yearly)",
              "Verify full digital ledger via UPN + mobile OTP on puda.gov.in before Biana",
            ],
          ],
          note: "Always cross-check latest GMADA/PUDA circulars directly on puda.gov.in and gmada.gov.in—post-conveyance freehold plots pay Punjab Stamp Duty (5%–7% + 1% Reg.) at Sub-Registrar instead of 2.5% authority transfer.",
        },
        links: [
          {
            label: "PUDA / GMADA Citizen Services & Ledger Check",
            href: "https://www.puda.gov.in/",
            isExternal: true,
            variant: "primary",
          },
          {
            label: "Book Plot Shortlisting Call with Vedang Properties",
            href: "/plot-dealer-mohali",
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "3. Official GMADA Plot Sizes, D.T.P. Dimensions & Reverted PUDA Building Rules 2021",
        paragraphs: [
          "Every GMADA Drawing Plan (such as D.T.P.(S) 2319/18 for Sectors 88–89, D.T.P. 2152/13 for Eco City 1, and IT City numbering maps) locks exact front-to-depth ratios. Frontage directly determines stilt car bays, architectural facade symmetry, and stair/lift placement. Crucially, following Punjab's withdrawal of the Unified Building Rules 2025, construction permissions follow PUDA Building Rules, 2021 and pocket-specific GMADA zoning controls:",
        ],
        table: {
          caption:
            "Standard GMADA Residential Plot Dimensions, Zoning Fit & Tax Bracket",
          headers: [
            "Plot Size",
            "Standard Dimensions",
            "Construction & Parking Profile (PUDA Rules 2021)",
            "MC Mohali Annual Property Tax Bracket",
          ],
          rows: [
            [
              "100 – 125 Sq Yd (4–5 Marla)",
              "20'-0\" × 45'-0\" (100) / 22'-6\" × 50'-0\"",
              "Compact duplex/independent house; single-car bay; verify permitted floors per block zoning",
              "EXEMPT (0%) if single-storey & self-occupied (≤125 sq yd)",
            ],
            [
              "150 – 200 Sq Yd (6–8 Marla)",
              "30'-0\" × 60'-0\" (200 sq yd)",
              "Highest-liquidity family plot; clean 2-car driveway & duplex layout",
              "0.5% of Annual Value (self-occupied) | 7.5% (if rented)",
            ],
            [
              "250 – 300 Sq Yd (10–12 Marla)",
              "35'-0\" × 75'-0\" or 36'-0\" × 75'-0\"",
              "Ideal multi-generation kothi plot with dual setback light wells & wide staircase",
              "0.5% of Annual Value (self-occupied) | 7.5% (if rented)",
            ],
            [
              "400 Sq Yd (16 Marla)",
              "45'-0\" × 80'-0\"",
              "Flagship Sector 88 & IT City wide-frontage kothis",
              "0.5% of Annual Value (self-occupied) | 7.5% (if rented)",
            ],
            [
              "500 – 1,000 Sq Yd (1–2 Kanal)",
              "50'-0\" × 90'-0\" (500) to 75' × 120' (1,000)",
              "Estate bungalows in Aerocity, IT City 82A/83A, Sec 88–89 & Eco City 2 Ext (Sec 8)",
              "0.5% (at 500 sq yd) / 1.0% (>500 sq yd) of Annual Value",
            ],
          ],
          note: "Check corner splay reductions (15'-0\" to 35'-0\" chamfer radius) and built-up collector surcharge (+10% Ground Floor + 5% per upper floor above Plot Collector Rate).",
        },
      },
      {
        heading:
          "4. Sector-Wise 2026 Collector Rate & Official Base Valuation Comparison",
        paragraphs: [
          "During 2026, GMADA updated new-sector base allotment benchmarks toward ₹65,000/sq yd alongside District Collector Order No. 1550 schedules across Mohali, Majri (New Chandigarh), Kharar, and Dera Bassi:",
        ],
        table: {
          caption:
            "2026 Residential Plot Official Collector Floor vs. Typical Market Asking Range",
          headers: [
            "GMADA Sector / Belt",
            "Official DC Collector Rate",
            "Typical 2026 Market Range",
            "Best Fit Horizon",
          ],
          rows: [
            [
              "Aerocity (A–J), Sec 76–80, 85–89 & IT City 66A/82A",
              "₹55,000 / sq yd (+22%)",
              "₹1.45 Lakh – ₹2.15 Lakh+ / sq yd",
              "Immediate self-use & mature luxury liquidity",
            ],
            [
              "IT City Sector 83-A & Sectors 92–104+",
              "₹36,000 / sq yd (+20%)",
              "₹65,000 – ₹1.25 Lakh+ / sq yd",
              "Medium-to-long-term airport corporate corridor",
            ],
            [
              "New Chandigarh Eco City 1 & 2 / DLF (Majri)",
              "₹60,000 / sq yd (+50%)",
              "₹55,000 – ₹95,000+ / sq yd",
              "Quiet Shivalik foothill kothis near MediCity/PGI",
            ],
            [
              "GMADA Aerotropolis (Pockets A–D LOIs)",
              "GMADA base ~₹65,000/sq yd",
              "₹90k – ₹1.24L+ / sq yd LOI eq.",
              "3–6 yr capital holding; vet Pocket A court zones",
            ],
            [
              "Kharar Sec 115 / Sunny Enclave (123–125)",
              "₹18,000 – ₹28,000 / sq yd",
              "₹45,000 – ₹75,000+ / sq yd",
              "Budget kothi construction along NH-205A/NH-21",
            ],
          ],
          note: "Sources: DC Order No. 1550 (sasnagar.nic.in) & Sub-Tehsil Majri schedule. Always pull exact sector/village lines before Biana.",
        },
        links: [
          {
            label: "Sectors 88 & 89 Layout Map PDF (2,127 Plots)",
            href: "/blog/gmada-sector-88-89-mohali-layout-map-pdf-purab-premium-plot-rates-guide",
            variant: "guide",
          },
          {
            label: "New Chandigarh Eco City 1–4 Maps & Rates Guide",
            href: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
            variant: "guide",
          },
          {
            label: "GMADA IT City (82A/83A/101A) Guide",
            href: "/blog/gmada-it-city-mohali-plot-rates-commercial-investment-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "5. Critical Physical & Master Plan Map Checks Before Shortlisting",
        bullets: [
          "Verify Exact Number on D.T.P. Blueprint: Cross-check plot number, corner chamfer, adjoining park/EWS site, and marked 10'-0\" underground 66kV cable paths (such as in Sectors 88–89 commercial periphery).",
          "Check PLPA Forest & Acquisition Delisting (New Chandigarh): For plots around Mullanpur, confirm clean Khasra clearance outside Punjab Land Preservation Act (PLPA) forest notifications.",
          "Inspect On-Site Demarcation & Road Levels: Ensure physical corner boundary burjis match the site possession certificate and check stormwater slope relative to the finished road crown.",
          "Inspect Extension & Enhancement Notices: Verify via GMADA NDC that no overdue non-construction extension fees (e.g., past the statutory grace period) or sector enhancement demands sit unbilled.",
        ],
        links: [
          {
            label: "Verify Ownership on Jamabandi Punjab",
            href: "https://jamabandi.punjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Schedule Pre-Token Plot Verification",
            href: "/blog/verify-property-documents-mohali",
            variant: "guide",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "How much does GMADA charge to transfer an un-conveyed plot in Mohali?",
        answer:
          "Under PUDA/GMADA schedules (puda.gov.in), pre-conveyance transfer of a residential plot or flat carries 2.5% of the ORIGINAL allotment price (5.0% for built-up kothis) plus applicable processing fees. Confirm any family-transfer remission separately.",
      },
      {
        question: "How long does a GMADA No Dues Certificate (NDC) take online?",
        answer:
          "Once all installments, enhancement dues, and extension fees show zero balance under your Unique Property Number (UPN) ledger on puda.gov.in, online GMADA NDC typically processes in ~5 working days.",
      },
      {
        question:
          "Can I build Stilt + 4 floors on any 250 or 500 sq yd plot in Mohali?",
        answer:
          "No. Punjab withdrew the Unified Building Rules 2025 after High Court scrutiny, reverting GMADA estates to PUDA Building Rules, 2021 and pocket-specific zoning schedules. Always verify permitted storeys and height with a GMADA-empanelled architect.",
      },
      {
        question:
          "What is the difference between a freehold plot and an Aerotropolis / Eco City 3 LOI?",
        answer:
          "Freehold plots have demarcated plot numbers, Possession Certificates, Conveyance Deeds, and full scheduled-bank loan eligibility, whereas Land-Pooling LOIs represent pre-draw land entitlements awaiting computerized numbering and physical sector development.",
      },
      {
        question:
          "What is the minimum stamp duty on a 200 sq yd plot in Aerocity or Sectors 88–89?",
        answer:
          "With a ₹55,000/sq yd collector floor, the minimum statutory valuation for 200 sq yd is ₹1.10 Crore (or agreed deal value if higher)—attracting 6% total (₹6.60L+) for Sole Female, 7% (₹7.70L+) Joint M+F, or 8% (₹8.80L+) Sole Male.",
      },
      {
        question:
          "Why does splitting a plot below 500 sq meters not qualify for agricultural stamp duty?",
        answer:
          "DC S.A.S. Nagar Basic Guidelines #5–7 assess all urban/rural splits under 500 sq meters at residential urban plot collector rates, and unapproved colonies outside gmada.gov.in risk Easy Registry and utility bans.",
      },
      {
        question:
          "Does a GMADA NDC also cover MC Mohali property tax and electricity dues?",
        answer:
          "No. A GMADA NDC strictly clears development authority ledgers—you must separately verify MC UPID property tax on mseva.lgpunjab.gov.in and utility/sanctioned load status on pspcl.in.",
      },
    ],
  },
  {
    slug: "commercial-property-mohali-visit-checks",
    category: "Market Notes",
    title:
      "Commercial Property in Mohali (2026–2027): SCOs, Booths, GMADA e-Auctions, GST & Yield Checks",
    metaTitle: "Commercial Property Mohali 2026: SCO & Tax",
    metaDescription:
      "Compare SCOs, booths and pre-leased units in Mohali. Check collector rates, e-auction terms, sanctioned use, tenant records and lease taxes.",
    faqHeading:
      "Frequently asked questions: SCOs, booths, GMADA e-auctions & commercial yields in Mohali",
    excerpt:
      "Compare commercial property in CP67, PR-7, Phase 7, Sector 70 and IT City. Review collector rates, auction terms, tax treatment and tenant records before committing.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    author: baseAuthor,
    readTime: "15 min read",
    image: "/images/blog-commercial-checks.jpg",
    imageAlt:
      "Modern high-street SCO and commercial retail facade in Mohali",
    tags: [
      "Commercial Property in Mohali",
      "SCO Plots Mohali",
      "GMADA e-Auction Mohali",
      "Pre-Leased Commercial Mohali",
      "Airport Road SCO Mohali",
      "Commercial Rent GST and TDS",
    ],
    quickAnswer:
      "Evaluate Mohali commercial SCOs, retail showrooms, and IT City office units (CP67, PR-7, Phase 7, Sector 70, Sector 82–83) strictly on net yield after CAM, property tax, GST, and realistic vacancy—backed by registered lease deeds, bank-cleared rent receipts, GMADA/MC permitted-use approvals, fire NOC, and parking allocation rather than headline gross-return brochures.",
    geo: {
      latitude: "30.6805",
      longitude: "76.7270",
      locality: "CP67, Airport Road & IT City Commercial Belt, Mohali, Punjab",
    },
    keyTakeaways: [
      "DC Order No. 1550 stabilized commercial SCO collector rates at ₹1,54,000/sq yd (Phase 7 / Sec 70), ₹1,26,000/sq yd (Sec 53–89), and ₹84,000/sq yd (Aerocity / IT City / PR-7)—while June 2026 Order No. 1338 fixed Sector 62 chunk sites at ₹1,27,000/sq yd.",
      "GMADA e-auctions on puda.enivida.com swept ₹3,136.97 Cr (March 2026) and ₹5,391.49 Cr (August 2026, highlighted by Sector 62's 27.78-acre ₹1,742.31 Cr deal)—winners pay 10% + 2% Cancer Cess in 5 working days (25% total upfront).",
      "Review purchase GST, lease GST and rent TDS separately. For purchase GST, check completion or first occupation and the payment history. For rent withholding, check the tenant’s payer category.",
      "Evaluate true commercial viability on customer parking apron depth, 3-phase PSEB power load, elevator shaft width, trade permissions (dry retail/office vs F&B exhaust rules), and MC Mohali 10% commercial tax on Annual Value.",
      "Defeat inflated 'minimum guarantee' sales pitches by inspecting 6–12 months of actual cleared tenant bank statements and registered Section 17 Lease Deeds.",
    ],
    map: {
      title: "Mohali Commercial Hubs (CP67 Sec 67, Phase 7, Sec 70 & PR-7)",
      query: "CP67 Mall Sector 67 Airport Road Phase 7 Mohali",
      href: "https://www.google.com/maps/search/?api=1&query=CP67+Mall+Sector+67+Airport+Road+Mohali",
    },
    sources: [
      {
        label: "PUDA / GMADA Official e-Auction Portal (puda.enivida.com)",
        href: "https://puda.enivida.com/",
      },
      {
        label: "District S.A.S. Nagar Commercial Collector Rates",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "GMADA Zoning & Architectural Controls",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "mSeva Punjab Commercial Property Tax",
        href: "https://mseva.lgpunjab.gov.in/",
      },
      {
        label: "Income Tax Department guidance on rent withholding under Section 393",
        href: registrySources.rentTds,
      },
      { label: "CBIC guidance on GST and the sale of completed buildings", href: registrySources.gstBuildingSales },
      { label: "GST Council notifications on commercial rent and reverse charge", href: registrySources.gstRentReverseCharge },
    ],
    sections: [
      {
        heading:
          "1. Commercial Formats in Mohali: Full SCO vs. Mall Strata vs. Neighborhood Booth",
        paragraphs: [
          "Mohali commercial buyers run into trouble when comparing totally incompatible formats only by ticket size or headline yield. A multi-storey Basement + 4 freehold SCO on PR-7 Airport Road gives land ownership and corporate signage autonomy, while a strata retail/office unit inside CP67 (Sector 67) or Jubilee Walk (Sector 70) trades lower capital tickets under centralized mall CAM and trade-mix governance:",
        ],
        table: {
          caption:
            "Mohali Commercial Formats Compared: Control, CAPEX, Yields & Risk",
          headers: [
            "Commercial Asset Type",
            "Typical Ticket Size",
            "Yield & Leasing Character",
            "Mandatory Pre-Visit Check",
          ],
          rows: [
            [
              "Full Freehold SCO / SCF (Aerocity, Sec 67–70, IT City)",
              "₹7 Cr – ₹30 Cr+",
              "Multi-tenant floor rental (Banks GF + IT/clinics upper); strong land upside",
              "Parking bay count, elevator pit depth, rear service access & architectural frame rules",
            ],
            [
              "Single Pre-Leased SCO Floor (PR-7 / MCC)",
              "₹1.75 Cr – ₹4.50 Cr+",
              "~6.0%–8.0% gross yield; 15% escalation every 3 yrs on registered leases",
              "Undivided land share %, shared stair/lift maintenance & bank/corporate covenant",
            ],
            [
              "Mall Lockable Office / Retail Strata (CP67 Sec 67)",
              "₹75 Lakh – ₹3.50 Cr+",
              "₹80–₹130+/sq ft fitted offices (~5.75%–7.25% gross yield)",
              "Super vs Carpet gap, high developer CAM (₹18–₹35+/sq ft), HVAC & OC status",
            ],
            [
              "Sector Neighborhood Booth / Double-Bay Shop",
              "₹85 Lakh – ₹2.50 Cr+",
              "Daily catchment trades (pharmacy, grocery, salon, clinic) with rapid re-leasing",
              "Clearance from encroachments, residential catchment occupancy & permitted trades",
            ],
          ],
          note: "Compare pre-leased vs vacant commercial choices carefully in our dedicated CP67 & Airport Road Net Yield Guide.",
        },
        links: [
          {
            label: "Pre-Leased Commercial Yield Guide (CP67 & PR-7)",
            href: "/blog/pre-leased-commercial-property-mohali-cp67-airport-road-yield-guide",
            variant: "primary",
          },
          {
            label: "Airport Road SCO Plots & Booths Guide",
            href: "/blog/commercial-property-airport-road-mohali-sco-plots-booths-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "2. 2026 DC Commercial Collector Rates & GMADA E-Auction Market Reality",
        paragraphs: [
          "Following October 2025 DC Order No. 1550 and June 2026 Order No. 1338, commercial stamp duty floors across Mohali stabilized at 0% hike for most established SCO markets—while industrial/IT park plots rose +30% and institutional GMADA e-auctions on puda.enivida.com surged past ₹8,528 crore combined across March and August 2026:",
        ],
        table: {
          caption:
            "2026 Tehsil Mohali Commercial & Industrial Collector Floors + Auction Signal",
          headers: [
            "Commercial Hub / Sector",
            "Format / Size Rule",
            "2026 DC Collector Floor",
            "Market / E-Auction Note",
          ],
          rows: [
            [
              "Phase 7 (Sec 60–61) & Sector 70",
              "Commercial Plots / SCOs",
              "₹1,54,000 / sq yd (0%)",
              "Top city commercial baseline; inspect older SCO waterproofing & parking load",
            ],
            [
              "Sector 62 Chunk Sites #12 & #14",
              "Commercial Land (Order 1338)",
              "₹1,27,000 / sq yd",
              "Aug 2026 Sector 62 27.78-acre site fetched ₹1,742.31 Cr (43.5% over ₹1,214 Cr reserve)",
            ],
            [
              "Sectors 53–59, 63–69, 71–89 & Sohana Chowk",
              "Commercial Plots / SCOs",
              "₹1,26,000 / sq yd (0%)",
              "Core high-street belt; verify Sector 67–68 corporate demand & service-road access",
            ],
            [
              "Aerocity, IT City (66A/82A/83A) & PR-7",
              "Commercial SCOs & Retail",
              "₹84,000 / sq yd (0%)",
              "Aug 2026 Aerocity MLU Block E (₹418 Cr), Block J (₹248 Cr) & Hospital site (₹162.16 Cr)",
            ],
            [
              "Malls (Sec 98+ & Alaknanda Sec 67)",
              "Floor-Wise Built Commercial",
              "GF ₹11,000 | 1st ₹8,400 / sq ft",
              "2nd ₹7,000 | 3rd ₹5,700 | >3rd & Bsmt ₹4,500 per sq ft",
            ],
            [
              "Industrial Ph 1–9 & Sec 66A / 82 / 83 IT Plots",
              "≤1,000 sq yd / >1,000 sq yd",
              "₹30,000 / ₹26,000 per sq yd (+30%)",
              "Fast-growing enterprise & R&D lease corridor near Chandigarh Airport",
            ],
          ],
          note: "Check live commercial brochures directly on puda.enivida.com: successful H1 bidders typically pay 10% + 2% Cancer Cess within 5 working days, reaching 25% total upfront prior to installment plans (~9.5% p.a.) or lump-sum rebates.",
        },
        links: [
          {
            label: "Browse Official e-Auction Portal (puda.enivida.com)",
            href: "https://puda.enivida.com/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "View IT City Sector 83 15,000 sq ft Commercial Space",
            href: "/listings/it-city-sector-83-15000-sqft-commercial-lease",
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "3. GST, Rent Withholding and Municipal Tax",
        paragraphs: [
          "Account for these charges and withholding when modelling cash flow from a commercial unit.",
        ],
        table: {
          caption:
            "Statutory GST, Income Tax TDS & Municipal Tax Rules for Mohali Commercial Assets",
          headers: [
            "Tax / Statutory Rule",
            "Exact Threshold / Rate",
            "Compliance & Net Yield Impact",
          ],
          rows: [
            [
              "Purchase GST",
              "Completed building sale may fall outside GST",
              "Check if the full consideration was received after the completion certificate, where required, or first occupation, whichever came earlier.",
            ],
            [
              "Commercial Rental GST",
              "Commercial rent is generally taxed at 18%",
              "Check the parties’ registration status and scheme to determine who accounts for GST.",
            ],
            [
              "Income Tax TDS on Commercial Rent",
              "Section 393(1) of the Income-tax Act, 2025",
              "Specified payers generally withhold 10% on rent for land or buildings paid to a resident when it exceeds ₹50,000 for a month or part of a month.",
            ],
            [
              "MC Mohali Commercial Property Tax",
              "10.0% of Annual Value",
              "Annual Value = 5% of Total Capital Value (Plot Collector + Construction ₹500/sq ft -10%)",
            ],
            [
              "Buyer TDS on Commercial Purchase",
              "Eligible resident sale: 1% of the higher of price and stamp-duty value when either reaches ₹50 lakh. Check non-resident withholding separately.",
              "Verify NRI status on puda/pan to prevent Section 393(2) / 195 buyer default notices",
            ],
          ],
          note: "Check UPID property tax status directly on mseva.lgpunjab.gov.in prior to registry.",
        },
        callout: {
          title: "Avoid 'Minimum Guarantee' Rental Illusions",
          body: "Verify any pre-leased commercial promise against 6 to 12 months of cleared tenant bank credits, inspect a registered Section 17 Lease Deed (noting lock-in end dates and early termination clauses), and check neighboring asking rents per sq ft on the same SCO strip so one tenant exit does not cut income by 40%.",
          tone: "warning",
        },
        links: [
          {
            label: "Commercial Advisory Services at Vedang Properties",
            href: "/commercial-property-mohali",
            variant: "primary",
          },
          {
            label: "Check MC Commercial Property Tax on mSeva",
            href: "https://mseva.lgpunjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "4. Physical Site Visit Audit: Frontage, Service Lanes & Sanctioned Load",
        bullets: [
          "Peak Evening Turning & Parking Check: Stand across the highway at 5:30 PM—can customers turn safely from the PR-7 slip road without driving 1.5 km to a distant U-turn, and are basement ramps wide enough for SUVs?",
          "Signage & Elevation Controls: GMADA strictly polices uniform SCO glazing, facade signage zones, and corridor encroachments—confirm compliance on gmada.gov.in.",
          "Sanctioned 3-Phase Power & Exhaust Shafts: QSR food tenants, clinics, and diagnostic labs require high-load PSPCL commercial meters (pspcl.in), grease traps, and roof shaft ducting.",
          "Vacant Possession & CAM Arrears: In mall suites, audit historical CAM invoices and RWA notices to verify zero hidden electricity or chiller-plant arrears.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "What is the official collector rate for Aerocity and PR-7 Airport Road commercial SCOs?",
        answer:
          "Under DC Order No. 1550, commercial plots and SCOs in Aerocity, IT City (Sectors 66A, 82A, 83A), and along the Airport–Zirakpur road carry a ₹84,000/sq yd Collector Rate, whereas Sectors 53–89 stand at ₹1,26,000/sq yd and Phase 7 / Sector 70 at ₹1,54,000/sq yd.",
      },
      {
        question:
          "How do GMADA commercial e-auctions on puda.enivida.com work?",
        answer:
          "Registered KYC bidders deposit property-specific EMDs online on puda.enivida.com. Winning H1 bidders generally pay 10% + 2% Cancer Cess within 5 working days and take upfront payments to 25%, choosing either lump-sum payment (often with rebate) or structured half-yearly installments at ~9.5% p.a.",
      },
      {
        question:
          "What net rental yield is realistic for pre-leased commercial property in Mohali?",
        answer:
          "While headline gross yields across CP67, Jubilee Walk, Sector 82, and PR-7 SCOs span ~5.75%–8.0%+, realistic Net Yields sit roughly 75–150 bps lower once calculated over full stamped acquisition cost (incl. 5.25%–7.25% Stamp Duty & Infra + 1% Reg., cap ₹2L) and after 10% MC property tax, insurance, and realistic vacancy buffers.",
      },
      {
        question:
          "Does a commercial tenant deduct TDS and charge GST on Mohali office/shop rent?",
        answer:
          "Commercial rent is generally taxed at 18% GST, with the parties’ registrations determining who accounts for it. For rent paid to a resident, Section 393(1) provides separate withholding rules based on the payer category and the monthly rent.",
      },
      {
        question:
          "Why is Occupancy Certificate (OC) status critical when buying a pre-leased shop or office?",
        answer:
          "An Occupancy Certificate helps verify completion and sanctioned use. Check the power connection and lease requirements separately. For GST, also verify the date of first occupation and when the purchase consideration was paid.",
      },
      {
        question:
          "How do I calculate MC Mohali annual property tax on an SCO or showroom?",
        answer:
          "MC Mohali (Category-A municipality) taxes commercial premises at 10.0% of Annual Value (5% of Capital Value derived from land collector rate plus ₹500/sq ft construction minus 10% depreciation). Check exact UPID bills on mseva.lgpunjab.gov.in.",
      },
    ],
  },
  {
    slug: "mohali-buyer-site-visit-checklist",
    category: "Buyer Guide",
    title:
      "Mohali Buyer Site Visit Checklist (2026–2027): Cost Buffers, Technical Audit & Token Rules",
    metaTitle: "Mohali Site Visit Checklist 2026: Token Audit",
    metaDescription:
      "Use this property site visit checklist in Mohali, Zirakpur or Kharar. Check registry costs, occupancy records, power, road access and token terms.",
    faqHeading:
      "Frequently asked questions: Mohali site visits, inspection points & Biana/token rules",
    excerpt:
      "Plan a property visit in Mohali, Kharar, Zirakpur or New Chandigarh. Check the closing costs, occupancy certificate, power supply, road access and token terms before paying.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    author: baseAuthor,
    readTime: "13 min read",
    image: "/images/blog-site-visit.jpg",
    imageAlt:
      "Residential home entrance and keys prepared for a Mohali property inspection",
    tags: [
      "Site Visit Checklist Mohali",
      "Before Paying Token Money",
      "Hidden Charges Flat Mohali",
      "Ready to Move Inspection",
      "Punjab Easy Registry",
      "Mohali Buyer Checklist",
    ],
    quickAnswer:
      "On every Mohali, Kharar, Zirakpur, or New Chandigarh site visit, test peak-hour commute routes, verify permanent domestic PSPCL meters and water supply, confirm tower/floor Occupancy Certificates and April 2026 Stilt+4 height compliance, inspect stormwater drainage, and never pay non-refundable cash tokens before advocate review of title deeds, dues NOCs, and full registry costs.",
    geo: {
      latitude: "30.6371",
      longitude: "76.7582",
      locality: "Mohali, Kharar, Zirakpur & New Chandigarh, Punjab",
    },
    keyTakeaways: [
      "Budget separately for stamp duty, registration, infrastructure charges, authority dues, and utilities. Check the applicable TDS and how it will be withheld from the seller’s payment.",
      "Schedule two visits for serious finalists: daylight morning inspection (measuring carpet usability, seepage corners, and sun orientation) plus 6:30 PM–8:00 PM peak check (traffic bottlenecks, external street lighting, and visitor parking overflow).",
      "Verify live RERA registration on rera.punjab.gov.in, genuine Occupancy Certificate (OC), and individual domestic PSPCL electricity meters (pspcl.in) rather than accepting temporary builder/DG lines.",
      "For builder floors and plot developments, verify sanctioned floor limits under reverted PUDA Building Rules, 2021 (Punjab withdrew Unified Building Rules 2025) and match physical plot pegs to official D.T.P. PDFs on /master-plans.",
      "Never sign a token / biana receipt without exact owner PAN match, exact property UPN/Khasra/Unit ID, zero unverified bank liens, and a written 7–14 day refund contingency pending advocate title & Jamabandi verification.",
    ],
    map: {
      title: "Mohali & Tricity Site Visit Advisory Office (171, MCC - 2, Gmada Aerocity, Matran)",
      query: "Vedang Properties 171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
      href: "https://www.google.com/maps/search/?api=1&query=Vedang+Properties+171,+MCC+-+2,+Gmada+Aerocity,+Sahibzada+Ajit+Singh+Nagar,+Matran,+Punjab+140306",
    },
    sources: verificationSources,
    sections: [
      {
        heading:
          "1. Real Budget Math: Every Statutory Outflow Beyond Headline Price",
        paragraphs: [
          "Most stalled Tricity deals happen because buyers stretch to 100% of their savings on the seller's asking price—then run out of liquidity when registry fees, GMADA transfer fees, or society deposits come due:",
        ],
        table: {
          caption:
            "Mandatory Acquisition Costs & Transfer Buffers in Mohali / Tricity (2026–2027)",
          headers: [
            "Cost Component",
            "Active Punjab / Authority Rate",
            "Timing & Responsibility Check",
          ],
          rows: [
            [
              "Punjab Stamp Duty",
              "Check basic duty and each infrastructure charge on the challan",
              "Paid online via e-Stamp / NGDRS on higher of Deal Value vs DC Collector Rate",
            ],
            [
              "State Registration Fee",
              "1% generally capped at ₹2 lakh for an ordinary sale deed. Confirm other charges separately.",
              "Verified during Easy Registry 48-hr scrutiny prior to Sub-Registrar visit",
            ],
            [
              "Income Tax TDS Withholding",
              "Section 393(1), Form 141 Schedule B for eligible resident sales. Check Section 393(2) for non-resident sellers.",
              "Deducted by buyer from seller payment; zero ₹50L threshold if seller is NRI",
            ],
            [
              "Pre-Conveyance GMADA Transfer & NDC",
              "Check the original allotment price, property category, and processing charge with GMADA",
              "Verify via UPN on puda.gov.in (~5 working days NDC); absent on Conveyance resale",
            ],
            [
              "GST + Society IFMS / Meter Deposits",
              "Check purchase GST based on completion and payment dates. Confirm builder or RWA deposits separately.",
              "Collect complete written cost sheet before booking; inspect MC UPID tax dues too",
            ],
          ],
          note: "Check MC Zirakpur dues at propertytax.mczirakpur.org and MC Mohali / Kharar dues at mseva.lgpunjab.gov.in.",
        },
        links: [
          {
            label: "Punjab Stamp Duty & Easy Registry Guide",
            href: "/blog/stamp-duty-and-property-registration-mohali-2026",
            variant: "guide",
          },
          {
            label: "Check DC S.A.S. Nagar Collector Rate Schedules",
            href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. Asset-Specific Inspection Checklist During Your Site Tour",
        table: {
          caption:
            "On-Site Inspection Points by Property Format (Apartments vs Floors vs Plots)",
          headers: [
            "Property Type",
            "Physical Structure & Utility Check",
            "Regulatory & Area Sanity Check",
          ],
          rows: [
            [
              "High-Rise Gated Apartment",
              "Balcony ceiling seepage, shaft smells, lift wait time, DG noise & basement parking width",
              "Verify tower OC/CC, active PBRERA on rera.punjab.gov.in & Carpet-to-Super ratio",
            ],
            [
              "Builder Floor (Stilt + 2/3)",
              "Independent overhead tank, rainwater drain slope, stilt clearance & staircase tread comfort",
              "Check PUDA Building Rules 2021 floor sanction, share-deed vs separate registry & PSPCL meter",
            ],
            [
              "GMADA / Colony Residential Plot",
              "Demarcation corner pegs (burjis), storm drain slope vs road level, HT electric lines nearby",
              "Match plot no. to /master-plans PDF, check UPN NDC on puda.gov.in & approved colony status",
            ],
            [
              "Shop / SCO / Commercial Bay",
              "Service-lane stopping width, 3-phase PSPCL capacity, exhaust/washroom shaft & stair visibility",
              "Check trade zoning on gmada.gov.in, OC status (0% vs 18% GST) & Section 17 lease proof",
            ],
          ],
          note: "Carry a phone compass on site to verify facing direction and use daylight video walks to compare multiple units objectively afterward.",
        },
      },
      {
        heading:
          "3. Two-Window Neighborhood & Commute Audit (Morning vs. 6:30 PM)",
        bullets: [
          "Peak Commute Turn Test: Drive out of the society gate toward PR-7 Airport Road, Kharar–Landran Road, or VIP Road between 8:45 AM and 10:00 AM or 6:00 PM and 8:00 PM to judge real bottleneck delays.",
          "Waterlogging & Civic Drainage Check: Inspect low spots along internal lanes, construction debris blocking street drains, and distance from open nullahs or sewage pumping stations.",
          "Grocery, Healthcare & School Radius: Verify operational daily retail and pharmacy convenience today rather than relying on future commercial markers in a brochure.",
        ],
        links: [
          {
            label: "Compare Corridors: Aerocity, IT City, Kharar & Zirakpur",
            href: "/blog/aerocity-it-city-kharar-zirakpur-comparison",
            variant: "guide",
          },
          {
            label: "Inspect Zirakpur PR-7 & Kharar Sec 115 Deep-Dive",
            href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "4. Token / Biana Protection Rules (Mandatory Written Clauses)",
        paragraphs: [
          "Treat an initial token strictly as an expression of verified intent—never an unconditional forfeit risk before seeing complete title papers:",
        ],
        callout: {
          title: "Five Mandatory Clauses Inside Every Mohali Token / Biana Receipt",
          body: "(1) Pay strictly via traceable cheque/RTGS to the verified title-holder matching PAN & Allotment/Deed; (2) Mention exact Sector, Block, Plot/Unit ID, Carpet/Sq Yd size & agreed total price inclusive/exclusive of GST/IFMS; (3) Specify 7–14 days for independent advocate checks on rera.punjab.gov.in, jamabandi.punjab.gov.in, and GMADA UPN ledger with full refund if title fails; (4) Record bank mortgage foreclosure timeline & NOC duty; (5) Require seller settlement of MC Property Tax (mSeva / MC Zirakpur) and utility arrears before final Sale Deed.",
          tone: "warning",
        },
        links: [
          {
            label: "7-Portal Document Verification Guide",
            href: "/blog/verify-property-documents-mohali",
            variant: "primary",
          },
          {
            label: "Request Accompanied Shortlisting via WhatsApp",
            href: "/contact",
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "How much cash buffer should I keep above the property price in Mohali?",
        answer:
          "Budget roughly 8% to 11% extra above the seller's quote to comfortably cover Punjab Stamp Duty (5%–7%), 1% Registration Fee (capped ₹2L), legal review, GMADA NDC/transfer costs (if pre-conveyance), and society deposits—plus 5% GST if the unit is under construction without OC.",
      },
      {
        question:
          "What should a written token receipt include before buying a flat or plot in Mohali?",
        answer:
          "Include exact property ID/plot number, seller's full PAN-verified name, net agreed price, exact due diligence timeline for advocate/RERA/Jamabandi checks, refund terms if encumbrances emerge, and written allocation of who clears existing dues and MC property tax.",
      },
      {
        question:
          "Why verify PSPCL electricity connections during a builder floor or colony visit?",
        answer:
          "Some non-compliant or partial-OC developments operate on shared temporary commercial meters rather than permanent domestic PSPCL meters—causing inflated bills and load tripping until proper OC and electrical NOC issue.",
      },
      {
        question:
          "Can I check a seller's property tax and water/sewerage arrears online before paying token?",
        answer:
          "Yes. Request the UPID (Unique Property ID) and verify live tax status on mseva.lgpunjab.gov.in (for MC Mohali & MC Kharar) or propertytax.mczirakpur.org (for MC Zirakpur).",
      },
      {
        question:
          "What is the quickest check against buying into an unauthorized colony in Kharar or Zirakpur?",
        answer:
          "Verify whether the colony is explicitly listed on gmada.gov.in/en/approved-colonies and holds active registration on rera.punjab.gov.in—never rely solely on 'registry open' claims for unapproved <500 sq m agricultural slices.",
      },
      {
        question:
          "How does Vedang Properties simplify multi-location weekend site visits?",
        answer:
          "Before any drive across Aerocity, IT City, Sectors 88–89, Zirakpur, Kharar, or New Chandigarh, we pre-check official map alignment, title status, all-in registry math, and live availability so your visit loop covers only genuine contenders.",
      },
    ],
  },
  {
    slug: "verify-property-documents-mohali",
    category: "Buyer Guide",
    title:
      "How to Verify Property Documents in Mohali (2026–2027): RERA Check, Jamabandi Fard, GMADA NDC & Easy Registry",
    metaTitle: "Verify Property Documents Mohali 2026: RERA",
    metaDescription:
      "Verify Mohali, Kharar & Zirakpur properties via official portals: Punjab RERA lapsed & Dec 2026 ₹86 Cr recovery list, Jamabandi Fard, GMADA NDC & Easy Registry.",
    faqHeading:
      "Frequently asked questions: verifying RERA, Jamabandi Fard, CLU, GMADA NDC & Easy Registry",
    excerpt:
      "Master end-to-end legal due diligence in District S.A.S. Nagar using official Punjab portals: check active vs lapsed RERA status and Dec 2026 ₹86 Cr recovery enforcement, pull QR-signed Jamabandi Fard records, verify GMADA Approved Colonies, UPN ledgers & NDC, and clear 48-hr Easy Registry scrutiny.",
    date: "30 Dec 2026",
    updatedDate: "30 Dec 2026",
    webStorySlug: "gmada-property-online",
    author: baseAuthor,
    readTime: "17 min read",
    image: "/images/blog-verify-documents.jpg",
    imageAlt:
      "Official real estate title verification and property documents desk in Mohali",
    tags: [
      "Verify Property Documents Punjab",
      "Punjab RERA Check Mohali",
      "Jamabandi Punjab Fard Online",
      "GMADA NDC & UPN Status",
      "Easy Registry Punjab",
      "CLU Approved Colonies Mohali",
      "RERA Recovery Mohali 2026",
    ],
    quickAnswer:
      "Complete end-to-end Mohali property due diligence through five official portals: Punjab RERA (rera.punjab.gov.in) for project phase, quarterly filings & orders; PLRS Jamabandi (plrs.org.in) for QR-signed Fard & Intkal; GMADA Licensed Colonies PDF & PUDA UPN (puda.gov.in) for NDC/dues; mSeva (mseva.lgpunjab.gov.in) for property-tax UPID; and Easy Registry (easyregistry.punjab.gov.in) for 48-hr draft pre-scrutiny.",
    geo: {
      latitude: "30.7023",
      longitude: "76.7018",
      locality: "DAC Sector 76 & PUDA Bhawan Sector 62, Mohali, Punjab",
    },
    keyTakeaways: [
      "Cross-check every builder project on rera.punjab.gov.in for lapsed registrations, missing completion extensions, or pending recovery certificates—especially following S.A.S. Nagar's Dec 2026 90-day recovery calendar across ₹86+ crore in RERA decrees.",
      "Trace clear revenue lineage on jamabandi.punjab.gov.in and plrs.org.in by pulling digitally QR-signed Jamabandi Fard (Record of Rights) & Intkal (Mutation) entries to catch co-sharer disputes, mortgages, or court stays.",
      "Outside GMADA direct sectors (in Kharar Sec 115, Sunny Enclave, or Zirakpur), verify inclusion on gmada.gov.in/en/approved-colonies, valid Change of Land Use (CLU), and permanent domestic PSPCL connections (pspcl.in).",
      "For GMADA sector properties, verify the Unique Property Number (UPN) financial ledger and obtain a GMADA No Dues Certificate (NDC) on puda.gov.in (~5 working days) covering authority installments & extension fees.",
      "Run Sale Deeds through Punjab's Easy Registry (easyregistry.punjab.gov.in) 48-hour digital scrutiny, validate SHCIL e-Stamp UINs (shcilestamp.com), clear UPID Municipal Tax receipts, and file Intkal immediately post-registry.",
    ],
    map: {
      title: "Tehsil Mohali Sub-Registrar & GMADA PUDA Bhawan Sector 62–76 Belt",
      query: "GMADA PUDA Bhawan Sector 62 Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=GMADA+PUDA+Bhawan+Sector+62+Mohali+Punjab",
    },
    sources: verificationSources,
    sections: [
      updates.records,
      {
        heading:
          "1. The Complete 7-Portal Official Punjab Property Verification Stack",
        paragraphs: [
          "Every legitimate residential flat, builder floor, GMADA plot, SCO, or rural/semi-urban colony across Mohali, Zirakpur, Kharar, and New Chandigarh leaves a verifiable digital footprint across official state portals. Before signing any Biana or transferring token funds, trace every claim across these seven official channels:",
        ],
        table: {
          caption:
            "7 Official Portals for Real Estate Legal Verification in S.A.S. Nagar (2026–2027)",
          headers: [
            "Official Authority Portal",
            "Exact Records Verified",
            "Step-by-Step Query Method & Deal-Breaker Signal",
          ],
          rows: [
            [
              "rera.punjab.gov.in (Punjab RERA)",
              "Project/Phase registration validity, quarterly construction updates, sanctioned plans, escrow & revocations",
              "Use ProjectInfo search -> reject expired/lapsed IDs or unapproved extensions",
            ],
            [
              "jamabandi.punjab.gov.in & plrs.org.in",
              "QR-signed Jamabandi Fard, Khewat/Khatauni shares, Khasra map, Intkal (Mutation) & lien remarks",
              "Pick District S.A.S. Nagar -> Tehsil -> Village -> search Khasra/Owner name for stay/mortgage notes",
            ],
            [
              "gmada.gov.in & puda.gov.in",
              "Approved Colonies directory, Master Plan zoning, UPN financial ledger & No Dues Certificate (NDC)",
              "Verify UPN + mobile OTP -> confirm zero 12%/18% installment arrears & download NDC (~5 days)",
            ],
            [
              "sasnagar.nic.in (DC Office)",
              "DC Order No. 1550 Collector Rates (Mohali, Kharar, Majri, Dera Bassi) & June/2026 addendums",
              "Match exact sector/village line -> ensure cheque value meets Sec 47-A Collector floor",
            ],
            [
              "easyregistry.punjab.gov.in & shcilestamp.com",
              "48-hour digital deed scrutiny, SAS Nagar Sub-Registrar appointments & UIN e-Stamp check",
              "Avoid off-portal drafts; verify 20-digit SHCIL e-Stamp UIN before Sub-Registrar biometrics",
            ],
            [
              "mseva.lgpunjab.gov.in & propertytax.mczirakpur.org",
              "Municipal UPID Property Tax arrears, water/sewerage clearance & self vs rented flag",
              "Confirm paid PDF receipt for latest FY so arrears do not block transfer/NDC",
            ],
            [
              "pspcl.in (Power Utility)",
              "Approved sanctioned electrical load & regular domestic/commercial metering vs temp connection",
              "Confirm regular society/plot meter release tied to genuine Completion/OC approvals",
            ],
          ],
          note: "Digital checks protect early screening—always obtain an advocate-certified 13-to-30-year Search Report (Non-Encumbrance Certificate) at the Sub-Registrar office before execution.",
        },
        links: [
          {
            label: "Search Punjab RERA Projects",
            href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
            isExternal: true,
            variant: "primary",
          },
          {
            label: "Check Jamabandi Punjab Fard",
            href: "https://jamabandi.punjab.gov.in/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Check Approved Colonies on GMADA",
            href: "https://gmada.gov.in/en/approved-colonies",
            isExternal: true,
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "2. December 2026 Regulatory Enforcement: S.A.S. Nagar's 90-Day RERA Recovery Drive",
        paragraphs: [
          "Compliance enforcement across Mohali sharpened dramatically at the end of 2026. Under orders issued by the Deputy Commissioner S.A.S. Nagar, the district administration launched a dedicated RERA Recovery Cell operating on a strict 90-day time-bound calendar to execute over ₹86 crore in pending Punjab RERA recovery certificates across roughly 85 defaulting realtors and entities.",
          "Because unpaid RERA delay-interest and refund awards qualify as Arrears of Land Revenue under Section 40 of the RERA Act, the Mohali district collector's recovery workflow moves directly from Day 7–15 demand writs, to Day 21–25 asset identification and strict bars on property transfers, Day 30–45 movable asset seizures, and Day 50–90 public auction of attached properties alongside recovery warrants. High-profile examples across Tricity—including the Suntec City RERA revocation/PMLA probe in New Chandigarh and NCDRC completion certificate directives in Sector 88—demonstrate why buyers must look far beyond marketing brochures.",
        ],
        callout: {
          title: "How to Screen Developers Using This 2026 Enforcement Lens",
          body: "Check rera.punjab.gov.in to confirm active phase registration (NOT a lapsed registration from years ago), confirm whether any unsold inventory is frozen under collector attachment orders, and for completed towers, verify an explicit Occupancy Certificate (OC) rather than partial site assurances.",
          tone: "warning",
        },
        links: [
          {
            label: "Open All 9 Official GMADA Master Plans",
            href: "/master-plans",
            variant: "guide",
          },
          {
            label: "Compare Active Listings Screened by Vedang Properties",
            href: "/listings",
            variant: "secondary",
          },
        ],
      },
      {
        heading:
          "3. Paperwork Matrix by Property Title Type (Resale, GMADA, Colony, LOI & NRI)",
        table: {
          caption:
            "Mandatory Paperwork Trail Matched to Property Format in S.A.S. Nagar",
          headers: [
            "Transaction Type",
            "Core Documents Seller Must Produce",
            "Specific Hidden Liability to Audit",
          ],
          rows: [
            [
              "Freehold Registered Resale (Flat / Kothi / Plot)",
              "Original 13–30 yr Conveyance Chain, Non-Encumbrance Cert (Form 15/16), Bank Foreclosure NOC (if mortgaged), OC/Completion",
              "Hidden second loans, unregistered family partition claims & pending UPID MC Property Tax",
            ],
            [
              "Pre-Conveyance GMADA Plot / Flat (UPN Transfer)",
              "Original Allotment + Re-Allotment Letters, Possession Cert, verified puda.gov.in NDC & buyer/seller indemnity affidavits",
              "Pending enhancement demands, 12%–18% installment interest & non-construction extension fees",
            ],
            [
              "Private Colony Flat / Plot (Kharar / Zirakpur)",
              "CLU order, GMADA Approved Colony inclusion, phase RERA certificate, OC & Builder No-Dues / Maintenance NOC",
              "Phase-specific RERA lapse, unapproved Stilt+4 floors & missing permanent PSPCL connections",
            ],
            [
              "Land-Pooling LOI (Aerotropolis / Eco City 3)",
              "Original GMADA Land Pooling LOI checked directly at GMADA Estate Office + village Khasra acquisition lineage",
              "Litigation/stay tracts (e.g., Aerotropolis Pocket A ~927 Ac disputes) & multiple fractional buyers",
            ],
            [
              "Buying from an NRI Seller",
              "Valid PAN, applicable power of attorney and banking records, and any valid lower or nil deduction certificate",
              "Buyer becomes 'assessee-in-default' unless deducting proper Sec 393(2) / 195 TDS instead of 1%",
            ],
          ],
          note: "Never pay Biana based on unregistered General Power of Attorney (GPA) transfers prohibited across clean freehold title chains.",
        },
      },
      {
        heading:
          "4. CLU, PLPA Forest Clearance & Approved Colony Screening",
        paragraphs: [
          "Across suburban belts in Kharar (Sector 115, Jandpur, Mundi Kharar), Zirakpur (Gazipur, Nagla, Peer Muchalla fringes), and New Chandigarh foothills, many disputes originate in missing Change of Land Use (CLU) clearances or Punjab Land Preservation Act (PLPA) forest overlaps.",
          "Always confirm inclusion inside gmada.gov.in/en/approved-colonies, check whether agricultural land was lawfully converted via statutory CLU prior to plotting, verify New Chandigarh Khasras against PLPA delisting notifications, and remember DC Basic Guidelines #5–7: parcels partitioned under 500 sq meters cannot evade urban plot rates or regulatory approval rules.",
        ],
        links: [
          {
            label: "New Chandigarh PLPA & Eco City 1–4 Legal Checks",
            href: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
            variant: "guide",
          },
          {
            label: "Zirakpur PR-7 & Kharar Sec 115 Colony Guide",
            href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
            variant: "guide",
          },
        ],
      },
      {
        heading:
          "5. Executing Safely via Easy Registry & Completing Post-Sale Intkal",
        paragraphs: [
          "Punjab's Easy Registry portal (easyregistry.punjab.gov.in) paired with NGDRS streamlines deed registration in District S.A.S. Nagar through a mandatory 48-hour online pre-registration scrutiny window before fee lock-in, single-visit ~35-minute biometric execution, WhatsApp status tracking, and Sub-Registrar desk choice across Mohali, Kharar, Dera Bassi, Zirakpur, Majri, and Banur.",
          "After the Sub-Registrar endorses your Sale Deed, complete two critical follow-ups within 15–30 days: file for Intkal (Mutation) through the Patwari / Sewa Kendra on jamabandi.punjab.gov.in so revenue Jamabandi reflects your name, and submit your registered Conveyance Deed on puda.gov.in for GMADA ownership endorsement plus PSPCL/MC UPID updates.",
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
          badge: "Pre-Purchase Shortlisting & Verification Guidance",
        },
        links: [
          {
            label: "Verify SHCIL Punjab e-Stamp Certificate",
            href: "https://www.shcilestamp.com/",
            isExternal: true,
            variant: "secondary",
          },
          {
            label: "Open Punjab Easy Registry Portal",
            href: "https://easyregistry.punjab.gov.in/",
            isExternal: true,
            variant: "primary",
          },
          {
            label: "Property Consultants at Vedang Properties",
            href: "/property-consultant-mohali",
            variant: "secondary",
          },
        ],
      },
    ],
    faqs: [
      {
        question:
          "How do I check Mohali, Kharar, or Zirakpur property ownership online via Jamabandi Punjab?",
        answer:
          "Visit jamabandi.punjab.gov.in (PLRS), choose District S.A.S. Nagar, select your Tehsil (Mohali, Kharar, Majri, or Dera Bassi) and Revenue Estate (village Hadbast), and search by Khewat, Khatauni, Khasra, or Owner Name to inspect ownership shares and encumbrance/stay entries.",
      },
      {
        question:
          "How can I verify whether a builder's RERA registration in Mohali has lapsed?",
        answer:
          "Look up the exact project or phase on rera.punjab.gov.in/reraindex/PublicView/ProjectInfo. Verify the declared completion date, active validity extension (if any), sanctioned tower plans, and promoter compliance status—never accept expired registration numbers.",
      },
      {
        question:
          "How do I check GMADA plot dues and obtain a No Dues Certificate (NDC) online?",
        answer:
          "Log into www.puda.gov.in using the plot's Unique Property Number (UPN) and registered mobile OTP to inspect the real-time installment ledger, clear any 12%/18% dues, and apply for an online NDC (typically issued within ~5 working days).",
      },
      {
        question:
          "What does Mohali's December 2026 90-day RERA recovery schedule mean for homebuyers?",
        answer:
          "S.A.S. Nagar Administration's dedicated RERA Recovery Cell enforces over ₹86 crore in RERA recovery decrees under Land Revenue arrears rules—freezing immovable developer assets by Day 25 and proceeding to Day-90 auctions, making promoter financial health verification crucial before buying.",
      },
      {
        question:
          "What happens during Punjab Easy Registry's 48-hour pre-check in S.A.S. Nagar?",
        answer:
          "Unsigned draft sale deeds uploaded on easyregistry.punjab.gov.in undergo official online document scrutiny within 48 hours prior to fee payment—reducing rejection risk and allowing buyers to pick convenient Sub-Registrar offices within S.A.S. Nagar district.",
      },
      {
        question:
          "What TDS mistake do buyers commonly make when buying property from an NRI in Mohali?",
        answer:
          "For eligible resident sellers, Section 393(1) applies 1% to the higher of the consideration or stamp-duty value if either reaches ₹50 lakh. For a non-resident seller, have a tax adviser confirm Section 393(2) and any valid lower deduction certificate.",
      },
      {
        question:
          "Is a Sale Deed enough or must buyers also apply for Mutation (Intkal)?",
        answer:
          "A Sale Deed must always be followed by Intkal (Mutation) via jamabandi.punjab.gov.in / Sewa Kendra and GMADA ownership endorsement on puda.gov.in (for sector lots) so public revenue records permanently reflect your title.",
      },
    ],
  },
];
