import type { Article, ArticleSection } from "./site";
import { guides, sources, reviewed } from "./propertyResources";

const link = (label: string, href: string) => ({ label, href, isExternal: href.startsWith("https:") });

const ecoOptions = "https://gmada.gov.in/sites/default/files/2026-03/New%20Doc%2003-05-2026%2009.43.pdf";
const ecoCorrection =
  "https://www.gmada.gov.in/sites/default/files/2026-03/New%20Doc%2003-12-2026%2014.53.pdf";
const reraAct = "https://indiacode.gov.in/handle/123456789/2158";
const reraOrders = "https://rera.punjab.gov.in/reraindex/courtview/OrderJudgementsAuthorityInfo";
const pocketHNotice = "https://www.gmada.gov.in/sites/default/files/New%20Doc%2004-01-2026%2010.40.pdf";
const aerocityHNotice = "https://gmada.gov.in/sites/default/files/2023-09/boundary-hblock.pdf";

export const decemberGuides: Article[] = [
  {
    slug: guides.eco,
    category: "Market Notes",
    date: reviewed,
    title: "Who can file for Eco City 3 land pooling by 31 December?",
    metaTitle: "GMADA Eco City 3 Land Pooling Deadline | New Chandigarh",
    metaDescription:
      "Check who can file by 31 December 2026, which Eco City 3 plot options GMADA revised and what to take to the Land Acquisition Collector in Mohali.",
    excerpt:
      "Find the Eco City 3 form, compare residential and mixed plot options, and check the seven-kanal correction before filing with GMADA.",
    image: "/images/eco-city-3-new-chandigarh-land-pooling.webp",
    imageAlt: "Illustration of a survey instrument and parcel plan beside fields in New Chandigarh",
    tags: ["GMADA Eco City 3", "New Chandigarh", "Land pooling", "LOI", "Plot draw"],
    readTime: "9 min read",
    webStorySlug: "eco-city-3-public-booking",
    quickAnswer:
      "GMADA extended the Eco City 3 New Chandigarh land-pooling option form deadline to 31 December 2026 strictly for affected landowners (not a public plot draw). File fresh or revised forms at the Land Acquisition Collector, Ground Floor, PUDA Bhawan, Sector 62, S.A.S. Nagar, checking the March 2026 seven-kanal Option B correction (1,100 sq yd residential + 100 sq yd commercial).",
    geo: {
      latitude: "30.8050",
      longitude: "76.7420",
      locality: "GMADA Eco City 3, New Chandigarh (Mullanpur), S.A.S. Nagar, Punjab",
    },
    keyTakeaways: [
      "The 31 December 2026 extension covers fresh and revised land pooling forms for affected landowners.",
      "The Eco City 3 table changed in March. Read the seven-kanal correction alongside the revised options.",
      "Use your own acquired share and award details. Ask the Collector to resolve any discrepancy before you sign.",
    ],
    sections: [
      {
        heading: "Does the 31 December deadline apply to you?",
        paragraphs: [
          "If your land falls under the Eco City 3 acquisition in New Chandigarh, GMADA has extended the window to submit a fresh or revised land pooling form through 31 December 2026. The same notice also names the Low/High Density scheme in New Chandigarh. Confirm which project appears on your acquisition papers before choosing a form.",
          "If you are looking for a residential plot in a public draw, you can set this deadline aside. The notice sets a date for landowners to record their choices. It gives no public application fee, draw date or booking instructions. A message asking you to pay by 31 December to secure a particular corner plot needs separate evidence.",
          "For a family with an existing application, the first question is simpler. What choice does the Land Acquisition Collector already have on record against your award? Find the acknowledged copy before filling in a second form.",
        ],
        links: [
          link("Read the December extension in Punjabi, Hindi and English (PDF)", sources.eco),
          link("Check later GMADA notices", sources.notices),
        ],
      },
      {
        heading: "Start with the document in your hand",
        table: {
          caption: "Which question should you take to the Land Acquisition Collector?",
          headers: ["Your situation", "Bring or locate", "Ask the office"],
          rows: [
            [
              "First submission",
              "Acquisition award, land record and project name",
              "Which acquired area and ownership share can I use on this form?",
            ],
            [
              "Changing an earlier choice",
              "Receipt, old option sheet and proposed change",
              "Which entry will the revision replace, and how will you acknowledge it?",
            ],
            [
              "Joint or inherited holding",
              "Names and shares in the land record, relevant mutation and award",
              "Whose signatures and supporting records are required for this holding?",
            ],
            [
              "Existing letter of intent (LOI)",
              "Letter number, date, holder and any endorsements",
              "Has this file reached a stage where a revision is still possible?",
            ],
            [
              "Prospective resale buyer",
              "The document the seller relies on",
              "What right has GMADA actually recorded, and can this holder transfer it?",
            ],
          ],
          note: "These are preparation suggestions. The office can confirm the prescribed documents for your case.",
        },
        paragraphs: [
          "Land pooling is a way for an affected owner to choose a developed-land entitlement under the applicable policy. The form records the choice. The authority still has to check the land, the owner’s share and the applicable option. That distinction matters when several people own the same field.",
        ],
      },
      {
        heading: "Why two Eco City 3 forms can show different plot sizes",
        paragraphs: [
          "Open the Punjabi form hosted in GMADA’s February folder and look near the bottom of the first page. Its residential boxes include 500, 400 and 200 square yards. The revised March notice shows 500, 300 and 200 instead. A later correction changes one combination again. A photocopy can therefore be genuine and still give you the wrong choices for your file.",
          "Use the December notice for the filing window. Use the revised option sheet and correction to prepare questions about combinations. Before signing, ask the Collector for the current prescribed form and any later instructions for your award. If the correct box is missing, ask how to record the choice rather than altering a printed heading yourself.",
        ],
        links: [
          link("Inspect the earlier application form (PDF)", sources.form),
          link("Read GMADA’s revised options (PDF)", ecoOptions),
          link("Read the seven-kanal correction (PDF)", ecoCorrection),
        ],
      },
      {
        heading: "Residential and commercial combinations by acquired area",
        paragraphs: [
          "The March Eco City 3 notice groups choices by kanals of acquired land. Option A lists residential plots. Option B combines uses where the row provides a commercial plot. The first three rows show the same residential combination in both columns. A family considering Option B should check whether its row actually includes a commercial site.",
        ],
        table: {
          caption: "Eco City 3 options in the March notice, including the published correction",
          headers: [
            "Acquired land",
            "Option A · Residential",
            "Option B · Residential plus commercial where shown",
          ],
          rows: [
            ["1 kanal", "1 × 200", "1 × 200 residential"],
            ["2 kanals", "2 × 200", "2 × 200 residential"],
            ["3 kanals", "2 × 300", "2 × 300 residential"],
            ["4 kanals", "1 × 500 and 1 × 300", "300 and 200 residential, plus 100 commercial"],
            ["5 kanals", "500, 300 and 200", "500 and 200 residential, plus 100 commercial"],
            ["6 kanals", "2 × 500 and 1 × 200", "500 and 2 × 200 residential, plus 100 commercial"],
            ["7 kanals", "2 × 500 and 2 × 200", "500 and 2 × 300 residential, plus 100 commercial"],
            ["8 kanals", "2 × 500 and 2 × 300", "500, 300 and 200 residential, plus 200 commercial"],
          ],
          note: "All plot sizes are in square yards. “2 × 300” means two separate 300 sq yd plots. Confirm any later amendments and the eligible area for your own award. This table covers Eco City 3 only.",
        },
        callout: {
          title: "The seven-kanal correction changes the residential total",
          tone: "info",
          body: "For seven kanals under Option B, the corrected residential sizes add up to 1,100 sq yd. The earlier combination added up to 1,000 sq yd. The 100 sq yd commercial component stays the same. Check which version appears on your receipt or draft.",
        },
      },
      {
        heading: "A family example with two owners and one award",
        paragraphs: [
          "Imagine two siblings share an eight-kanal holding equally. One sibling downloads the table and circles the eight-kanal option. The other reads the award and finds that only six kanals of the holding are included in the acquired area. Even before considering their individual shares, the family has been working from the wrong figure.",
          "If both shares apply equally to those six kanals, the arithmetic gives three kanals each. Whether the office will assess the interests separately or together is a question for the Collector. The difference matters. Two separate three-kanal rows show a different mix of plots from a single six-kanal row.",
          "Take a short reconciliation showing the original holding, the area in the award and the share recorded for each person. Ask the office to identify the applicable row and how it treats fractional balances. Do not round a partly acquired area up to the next kanal or assume relatives can combine their claims.",
        ],
      },
      {
        heading: "How to check the Punjabi form before your visit",
        paragraphs: [
          "Work down the first page with the award and a current copy of the jamabandi, the revenue record of holdings. Use the spelling and units in those records. Transliteration can vary, so compare the village identifiers and parcel numbers as well as the English names.",
        ],
        bullets: [
          "Village and hadbast number. The hadbast identifies the revenue estate. Match it with the tehsil and district to avoid confusing villages with similar names.",
          "Owner details. Compare each owner’s name and family identifiers across the form, award and revenue record. Mark differences in initials, surnames or parentage for clarification.",
          "Khewat or khatauni and khasra. Copy the account references and individual field numbers into the correct spaces. Preserve any subdivision marks. An account can include several fields.",
          "Award number, date and area. Keep the total acquired area, the portion selected for pooling and any balance shown for cash compensation separate. Check the units printed beside each blank.",
          "Choice and signatures. Record the count of plots in the manner the current form requests. Check the photograph, address, contact information, date and signature spaces before submitting.",
        ],
        links: [link("Check jamabandi and mutation entries", sources.land)],
      },
      {
        heading: "What to take to PUDA Bhawan",
        paragraphs: [
          "The earlier form includes an affidavit and refers to an attested jamabandi, identity proof and a self-attested photograph. It also mentions a seven-day window for the revenue copy. Ask the office what date and attestation it will accept before ordering a fresh copy, especially if you plan to travel from outside Punjab.",
          "Read the affidavit separately. It includes statements about ownership, claims and possible recovery of amounts. If there is a pending succession entry, loan, court case or disagreement about a share, take the relevant papers to a local lawyer before signing any declaration.",
          "The December notice directs submissions to the Land Acquisition Collector on the ground floor of PUDA Bhawan, Sector 62, S.A.S. Nagar. Confirm opening hours, who must attend and what authority a representative needs. The notice also says the prescribed forms are available at the office.",
        ],
      },
      {
        heading: "Keep a record of what the office accepted",
        paragraphs: [
          "Ask for a dated acknowledgement with a diary or receipt number. File it with a copy of every submitted page. For a revision, keep both versions and note which reference the new one supersedes. If a document remains outstanding, write down what the office requested and when to return.",
          "When an LOI arrives, compare the holder, award, residential sizes, commercial component and any conditions against the acknowledged choice. Raise a mismatch using both references. If a seller later offers a numbered plot, ask for the separate allotment record and the layout that identifies it.",
        ],
        links: [
          link("Compare Eco City phases and layouts", "/blog/" + guides.newChandigarh),
          link("Track GMADA notices", sources.notices),
        ],
      },
    ],
    faqHeading: "Questions about filing an Eco City 3 land pooling form",
    faqs: [
      {
        question: "I filed in February. Do I need to start again?",
        answer:
          "Take your receipt and ask which combination the office recorded after the March changes. The December notice allows revisions. Whether you need one depends on your existing file and the choice you want recorded.",
      },
      {
        question: "Can I choose a larger plot in place of two smaller ones?",
        answer:
          "A single 400 sq yd plot and two 200 sq yd plots have the same area but different site numbers and frontages. Ask whether the current scheme permits the precise substitution. Equal area alone does not authorise it.",
      },
      {
        question: "Does a 31 December receipt guarantee a plot number?",
        answer:
          "The receipt records submission. Look for the subsequent entitlement decision, numbering result where applicable and an allotment letter before relying on a specific location.",
      },
      {
        question: "Can I use these combinations for another New Chandigarh acquisition?",
        answer:
          "The December notice covers more than one scheme. The option table reproduced here identifies Eco City 3. Obtain the separate schedule for the project on your award.",
      },
      {
        question: "What if I am reading this after 31 December 2026?",
        answer:
          "Check GMADA’s notices and ask the Collector about your file. Look for an extension or further instructions carrying your project name before assuming the office can accept a late form.",
      },
    ],
    sources: [
      link("GMADA December extension notice", sources.eco),
      link("Eco City 3 application and affidavit", sources.form),
      link("Revised residential and commercial options", ecoOptions),
      link("Correction for seven kanals under Option B", ecoCorrection),
      link("GMADA land pooling scheme", "https://gmada.gov.in/en/land-owners/land-pooling-scheme"),
    ],
    map: {
      title: "Land Acquisition Collector Office, PUDA Bhawan, Sector 62, S.A.S. Nagar",
      query: "PUDA Bhawan Sector 62 Sahibzada Ajit Singh Nagar Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=PUDA+Bhawan+Sector+62+Sahibzada+Ajit+Singh+Nagar+Mohali+Punjab",
    },
  },
  {
    slug: guides.rera,
    category: "Buyer Guide",
    date: reviewed,
    title: "How to verify a Mohali project on Punjab RERA",
    metaTitle: "Punjab RERA Project Search for Mohali Buyers",
    metaDescription:
      "Search Punjab RERA by project, promoter or registration number. Match the Mohali tower, compare quarterly updates and check orders before booking.",
    excerpt:
      "Follow a Mohali flat from the sales brochure to its registered phase. Check project dates, carpet area, quarterly filings and orders before paying a booking amount.",
    tags: ["Punjab RERA project search", "Mohali flats", "Quarterly updates"],
    image: "/images/punjab-rera-mohali-project-verification.webp",
    imageAlt: "Illustration of a Punjab RERA project check on a laptop beside apartment towers under construction",
    readTime: "9 min read",
    quickAnswer:
      "Search rera.punjab.gov.in by registration number or District Sahibzada Ajit Singh Nagar (Mohali), because Section 3 requires phase-by-phase registration. Verify the exact tower on the sanctioned plan, review Quarterly Updates (Section 11) and Orders & Judgements, compare Section 2(k) net carpet-area pricing, and check registration validity separately from tower-level occupation certificates.",
    geo: {
      latitude: "30.7023",
      longitude: "76.7018",
      locality: "Sahibzada Ajit Singh Nagar (Mohali), Punjab",
    },
    keyTakeaways: [
      "Search using the registration number, then match the exact phase and tower to the sanctioned plan.",
      "Read the registered validity date, contractual handover date and most recent quarterly report separately.",
      "Save the records you rely on. Ask for written clarification if the approved details differ from the sales offer.",
    ],
    sections: [
      {
        heading: "Can you connect the flat you saw to the registration you found?",
        paragraphs: [
          "You visit a finished show flat near Airport Road. The salesperson sends a Punjab RERA registration certificate bearing the township’s name. Your price sheet, however, says Tower C, Phase 2. How do you know that the certificate covers the home you would actually buy?",
          "Start with three items side by side. Get the dated price sheet identifying the unit, the project registration number and a plan showing where the tower sits. Then open the Punjab Real Estate Regulatory Authority’s public register yourself. The aim is to trace a single flat through the official record, the drawing and the proposed agreement.",
          "Under Section 3 of the Real Estate (Regulation and Development) Act, a development carried out in phases is treated phase by phase for registration. In a project subject to registration, finding Phase 1 does not settle the status of Phase 2. A similar name, shared gate or common sales office can hide that distinction.",
        ],
        links: [
          link("Open Punjab RERA project search", sources.rera),
          link("Read the Real Estate Act on India Code", reraAct),
        ],
      },
      {
        heading: "How to search the Punjab RERA portal for Mohali",
        paragraphs: [
          "On the Search Registered Projects page, begin with the Registered Project tab. Keep a scratch copy of the information you enter. A small spelling difference between a promoter’s company name and a brand name can change the results.",
        ],
        bullets: [
          "If you have the registration number, try that first. Copy the complete number, including its letters and separators. Remove any leading or trailing space from the pasted text.",
          "For a location search, select Sahibzada Ajit Singh Nagar (Mohali) under District. This is the district label on the public portal. A brochure may use a locality such as Zirakpur or Kharar.",
          "Enter a distinctive part of the Project Name. If it produces no useful match, clear the filters and try Promoter Name using the legal company name from the draft agreement.",
          "Read each result across the row. Record the district, project, promoter, registration number and date under Registration Valid Upto Date. Open View Details for the matching entry.",
          "Save the record with the date you accessed it. Where the portal offers a certificate or approved plan, save that document too. A screenshot of the search results can omit the scope of the registration.",
        ],
        callout: {
          title: "What does the asterisk beside a project mean?",
          body: "Punjab RERA says an asterisk marks a revision application under review. Until approval, use the details the authority identifies as official. If a salesperson relies on a new layout, ask for the approval covering that revision and its date.",
          tone: "info",
        },
      },
      {
        heading: "Build a one-page match sheet for the unit",
        paragraphs: [
          "Write the project registration number across the top. Underneath it, enter the tower, floor, unit and parking reference exactly as offered. Keep a separate column for what you found in the records. A blank is useful because it shows what you still need to obtain.",
        ],
        table: {
          caption: "Documents to compare before a site visit or booking",
          headers: ["Item", "Compare these records", "Question to resolve"],
          rows: [
            [
              "Promoter",
              "Register, draft agreement and payment instructions",
              "If the beneficiary is different, who authorised it to collect money?",
            ],
            [
              "Phase",
              "Registration scope, sanctioned plan and tower schedule",
              "Which approved drawing includes the offered tower?",
            ],
            [
              "Location",
              "Revenue village, land particulars and site plan",
              "Is this the same parcel you visited or a neighbouring expansion?",
            ],
            [
              "Unit",
              "Floor plan, unit schedule and price sheet",
              "Do the floor, unit number, orientation and dimensions agree?",
            ],
            [
              "Area",
              "Declared carpet area and agreement schedule",
              "Which figures refer to balconies, terraces or common areas?",
            ],
            [
              "Possession",
              "Agreement, registration validity and any extension order",
              "What date has the promoter committed to for your unit?",
            ],
          ],
          note: "Some documents must come from the promoter or planning authority. Record who supplied each one and the revision date.",
        },
      },
      {
        heading: "Read the quarterly updates as a timeline",
        paragraphs: [
          "Return to the search page and open Quarterly Updates of Project. Select the district and use the same registration number. The Quarterly Updates Year field lets you narrow the period. Check the previous year too if the project crosses a calendar year. Open the relevant Quarter Name and Year of QTR entries through View Details.",
          "Section 11 covers periodic information including bookings, approvals obtained and pending, and project status. Read the latest two available filings together. For each quarter, note the period covered, the reported stage, outstanding approvals and the next milestone claimed in the sales material.",
          "Booked units and completed homes answer different questions. A rise in bookings tells you little about whether the access road, lifts or water supply for your tower are ready. Ask for dated evidence of the particular work that affects your move.",
        ],
        table: {
          caption: "Illustrative review of two quarters for a fictional Tower C",
          headers: ["What you read", "What you can conclude", "What to request"],
          rows: [
            [
              "Earlier filing mentions structural work",
              "Work was reported for that period",
              "The tower-wise progress statement",
            ],
            [
              "Later filing mentions finishing across the phase",
              "The phase description has changed",
              "Dated evidence of work inside Tower C",
            ],
            [
              "Sales team offers handover next month",
              "You have a proposed date",
              "The contractual date and applicable occupation or completion record",
            ],
          ],
          note: "This example illustrates how to read a filing. It describes no particular Mohali developer.",
        },
      },
      {
        heading: "Compare carpet area and price on the same basis",
        paragraphs: [
          "Section 2(k) defines carpet area using the net usable floor area inside an apartment. Internal partition walls count. External walls, service shafts, exclusive balconies or verandahs and exclusive open terraces are excluded. Ask for a plan that labels the relevant spaces and units of measurement.",
          "Imagine a flat advertised as 1,500 sq ft with 1,050 sq ft of carpet area and a base price of ₹84 lakh. Dividing the same price by the advertised area gives ₹5,600 per sq ft. Dividing it by carpet area gives ₹8,000 per sq ft. The price has stayed constant. The denominator explains the difference.",
          "When comparing two homes, request the same area basis for each and an itemised cost sheet. Keep parking, maintenance deposits, preferential location charges, taxes and other extras visible. Compare the full amount payable as well as the base rate. These example numbers are for arithmetic only.",
        ],
        links: [link("Compare Zirakpur and Kharar flat budgets", "/blog/" + guides.flats)],
      },
      {
        heading: "Separate the three dates behind a handover promise",
        bullets: [
          "Registration validity. Copy the date shown for the exact phase. If it has passed, ask for the extension order, its scope and any conditions. A pending application alone cannot confirm a revised date.",
          "Agreement possession date. Read the actual clause, including any grace period and the events that trigger it. Ask counsel to explain how a regulatory extension affects your individual agreement.",
          "Completion or occupation record. Check the issuing authority, reference, issue date, building and floors covered. A partial certificate can cover only certain buildings. Locate your tower in its schedule before treating a unit as ready.",
        ],
        callout: {
          title: "When the finished tower is next door",
          body: "If you are offered Tower C and receive an occupation certificate listing Towers A and B, ask the promoter to identify the exact page or subsequent certificate that covers C. A photograph of residents moving into A cannot resolve that question.",
          tone: "warning",
        },
      },
      {
        heading: "Check orders against the promoter’s legal name",
        paragraphs: [
          "Use the Authority’s Orders and Judgements search. Try the legal respondent name first, then a complaint number if you have one. Open the decision and check the particular project, phase, date, relief sought and final directions. Save the full order rather than a cropped extract.",
          "A complaint can concern one unit, an earlier phase or a different development by the same company. Read the operative directions and look for later decisions, appeals or a stay before applying the outcome to your purchase. Use the separate case status search to follow a known matter.",
        ],
        links: [
          link("Search Punjab RERA orders", reraOrders),
          link(
            "Check a complaint’s status",
            "https://rera.punjab.gov.in/reraindex/courtview/ComplaintCaseStatusInfo",
          ),
        ],
      },
      {
        heading: "Before paying a booking amount",
        paragraphs: [
          "For a covered promoter sale, Section 13 restricts the promoter from taking more than 10% of the cost as an advance or application fee before the parties enter into a written agreement for sale and register it as required. The threshold is a legal safeguard. It gives no assurance that a smaller payment is refundable or that the documents are complete.",
          "Read the cancellation terms, refund deductions, payment milestones and beneficiary details before authorising a transfer. Add up earlier amounts as well as today’s request. If the wording or payment route is unclear, get a property lawyer to review the file first.",
        ],
        callout: {
          title: "A request you can send to the sales team",
          body: "“Please confirm the registration number for my phase and share the sanctioned drawing marking my tower, the unit’s carpet area, the latest quarterly filing and the draft agreement with the possession clause. Please also identify the payment beneficiary and the refund terms in writing.”",
          tone: "tip",
        },
        links: [
          link("Check Punjab land records", sources.land),
          link("Review the property document checklist", "/blog/" + guides.records),
        ],
      },
    ],
    faqHeading: "Punjab RERA project search questions",
    faqs: [
      {
        question: "What if a project does not appear in the search?",
        answer:
          "Clear the filters, try the registration number alone and check the legal promoter and district. Ask for the certificate or the written basis of any claimed exemption. If the result remains unclear, contact Punjab RERA before drawing a conclusion.",
      },
      {
        question: "Does a broker’s registration cover the development?",
        answer:
          "An agent entry identifies the intermediary. Use the project register to establish which development and phase the promoter registered.",
      },
      {
        question: "Can I use this process for a resale flat?",
        answer:
          "Where a project record exists, use it to check the original development and phase. Separately verify the current seller’s title, transfer history, unpaid dues, any mortgage release and authority to sell.",
      },
      {
        question: "What if the latest quarter is missing?",
        answer:
          "Check the selected year and registration number. Save the most recent available period and ask for the missing filing or an explanation. A portal gap alone cannot establish whether construction stopped.",
      },
      {
        question: "Which documents should I keep after the visit?",
        answer:
          "Keep dated copies of the project entry, relevant plan, quarterly reports, orders, itemised quote and correspondence. Repeat the search before signing if time has passed or a revised plan arrives.",
      },
    ],
    sources: [
      link("Punjab RERA registered projects and quarterly filings", sources.rera),
      link("Authority orders and judgements", reraOrders),
      link("India Code · Real Estate Act, sections 2, 3, 11 and 13", reraAct),
    ],
    map: {
      title: "Sahibzada Ajit Singh Nagar (Mohali) Jurisdiction",
      query: "Sahibzada Ajit Singh Nagar Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=Sahibzada+Ajit+Singh+Nagar+Mohali+Punjab",
    },
  },
  {
    slug: "aerotropolis-block-h-loi-price-check",
    category: "Buyer Guide",
    date: reviewed,
    title: "Aerotropolis Block H price checks for LOIs and plots",
    metaTitle: "Aerotropolis Block H vs Aerocity Price Check Guide",
    metaDescription:
      "Separate GMADA Aerocity Blocks G and H from proposed Aerotropolis Block H land-pooling LOIs before comparing rates or paying a token near Mohali airport.",
    excerpt:
      "A Block H quote can refer to two different projects. Identify the scheme, the entitlement and the actual plot before comparing prices near Mohali airport.",
    image: "/images/aerotropolis-pocket-h-airport-plots.webp",
    imageAlt: "Conceptual illustration of a marked residential plot near an airport and farmland",
    tags: ["Aerotropolis Block H", "Aerocity", "LOI sale price", "GMADA plots"],
    readTime: "9 min read",
    webStorySlug: "aerotropolis-loi-numbered-plot",
    quickAnswer:
      "Aerocity Blocks G and H carry numbered GMADA layouts, whereas Aerotropolis Block H quotes near Mohali Airport mostly reflect unnumbered land-pooling entitlements or LOIs. Compare residential share, commercial component, pending instalments, transfer charges, and allotment stage separately before benchmarking any rate; Vedang Properties has no verified Aerotropolis Block H transaction as of 30 December 2026.",
    geo: {
      latitude: "30.6185",
      longitude: "76.7795",
      locality: "GMADA Aerotropolis & Aerocity Blocks G–H, SAS Nagar",
    },
    keyTakeaways: [
      "Aerocity Blocks G and H have numbered GMADA layouts, while Aerotropolis Block H quotes often involve land-pooling entitlements or unnumbered offers.",
      "Vedang Properties has no verified Block H transaction in Aerotropolis to publish as of 30 December 2026.",
      "Compare residential share, any commercial component, unpaid instalments, transfer costs and allotment status separately before benchmarking a rate.",
    ],
    sections: [
      {
        heading: "Which Block H is on the paperwork?",
        paragraphs: [
          "Ask the seller to read the project name, scheme and reference from the authority letter. Aerocity has its own numbered layout. A rate quoted for Aerocity Blocks G and H cannot establish the value of a proposed Aerotropolis entitlement.",
          "We have no verified Block H transaction in Aerotropolis to publish as of 30 December 2026. If a seller names a specific street or park, ask for the numbered allotment and the approved plan that supports it.",
        ],
        table: {
          caption: "What to verify before comparing two Block H quotes",
          headers: [
            "Check",
            "GMADA Aerocity (Blocks G / H)",
            "Proposed Aerotropolis Block H / LOI offer",
          ],
          rows: [
            [
              "Project name",
              "GMADA Aerocity urban estate",
              "Aerotropolis (Pocket / Block stated on GMADA letter)",
            ],
            [
              "Layout status",
              "Numbered plots on approved D.T.P. layout",
              "Must match a specific GMADA allotment letter or draw record",
            ],
            [
              "Right offered",
              "Conveyance deed or numbered plot re-allotment",
              "Farmer land-pooling LOI or specific numbered allotment if issued",
            ],
            [
              "Rate comparison",
              "Compare like-for-like numbered plot sizes and roads",
              "Cannot be priced from Aerocity Block G or Block H rates alone",
            ],
          ],
          note: "Check the scheme name on the GMADA record itself rather than relying on an informal WhatsApp label.",
        },
        callout: {
          title: "Never benchmark an unnumbered LOI against a numbered Aerocity plot",
          body: "An LOI represents a conditional entitlement until draw, numbering, allotment and transfer requirements are completed. Compare LOI quotes only against other LOIs carrying equivalent transfer conditions and component ratios.",
          tone: "warning",
        },
        links: [
          link("Check layout plans", "/master-plans"),
          link("Read the land pooling guide", "/blog/" + guides.loi),
        ],
      },
      {
        heading: "How to tell Aerotropolis Pocket-H from Aerocity Block H",
        paragraphs: [
          "Two official records explain why the wording matters. A Punjab housing department notification dated 24 March 2026 describes Aerotropolis Pocket-H in Bakarpur, Tehsil Mohali. It refers to drawing 2280/2016, dated 5 December 2016, and describes acquisition and rehabilitation proceedings. A separate GMADA works notice refers to boundary and road repairs in Aerocity Block H.",
          "Both documents use the letter H. Each answers a narrow question. The Bakarpur notice identifies land involved in a project. The Aerocity notice identifies where work was proposed. Neither document names the person entitled to sell you a particular residential site or sets a resale price.",
          "For a quick check, cover the broker’s caption and read the heading on the document underneath. Copy the project name, village or sector, issuing office, reference and date. If the heading says Aerocity but the quote says Aerotropolis, ask for the document connecting the offer to the correct scheme before discussing a rate.",
        ],
        links: [
          link("Bakarpur acquisition notice for Aerotropolis Pocket-H (PDF)", pocketHNotice),
          link("GMADA works notice identifying Aerocity Block H (PDF)", aerocityHNotice),
        ],
      },
      {
        heading: "Follow the file from the original land to the current holder",
        paragraphs: [
          "A seller may describe everything from a pooling application to a numbered allotment as a “file”. Ask for the latest authority-issued document first. Work backwards from the name on it to the original holder. Then work forwards through any transfers or changes to the entitlement.",
        ],
        table: {
          caption: "What each document can help establish",
          headers: ["Document shown", "Detail to match", "Question still open"],
          rows: [
            [
              "Acquisition award or land record",
              "Revenue village, field numbers, owner and acquired share",
              "Which pooling choice did the authority accept for this share?",
            ],
            [
              "Application receipt",
              "Applicant, date and receipt reference",
              "Has the authority issued a letter of intent (LOI)?",
            ],
            [
              "LOI and amendments",
              "Current holder, permitted use, area and conditions",
              "Can this exact share be transferred on its own?",
            ],
            [
              "Numbering result",
              "Scheme, category and reference of the successful entry",
              "Does the allotment letter confirm this same site?",
            ],
            [
              "Allotment or re-allotment letter",
              "Holder, site number, area and payment schedule",
              "What remains payable, and has possession been offered?",
            ],
            [
              "Possession or demarcation record",
              "Site boundaries, date and issuing office",
              "Do the ground conditions and access match the record?",
            ],
          ],
          note: "The documents available depend on the stage and scheme. If two records disagree, ask the issuing office which one is current.",
        },
        links: [
          link("Check Punjab land records", sources.land),
          link("Check GMADA notices and draws", sources.notices),
        ],
      },
      {
        heading: "Compare the same rights",
        paragraphs: [
          "Two sellers near Mohali airport can quote similar per-square-yard headline figures while transferring very different obligations. Put the residential share, commercial share, allotment stage and remaining dues in writing before negotiating.",
        ],
        bullets: [
          "For a farmer’s LOI, record the residential share, any commercial component, the named holder and the conditions for transfer. Ask which rights remain with the original owner.",
          "For a numbered site, record the plot number, area, road width, balance dues and possession status. Check any transfer restrictions in writing.",
          "For a broker’s package price, separate the premium from unpaid instalments and transfer costs. A combined package divided by the residential area alone can overstate the residential rate.",
        ],
        links: [
          link("Check district collector schedules", sources.collector),
          link("Find a GMADA property number", sources.upn),
          link("Aerotropolis area guide", "/areas/aerotropolis-mohali"),
        ],
      },
      {
        heading: "Separate premium from stamp duty, transfer fees and dues",
        paragraphs: [
          "Start with the amount the seller expects to receive. Ask whether that figure includes reimbursement of money already paid to GMADA. Then list any unpaid authority instalments or extension fees, applicable transfer or processing charges and the stamp duty and registration costs for the document you will sign.",
          "Get a dated statement of dues from the estate office. For each amount, write down who will pay it and whether it is already included in the quoted price. If the seller agrees to clear an instalment before transfer, request the receipt and an updated balance. Counting it twice can make the cheaper offer appear more expensive.",
          "The stamp duty calculator can help with a first estimate for a sale deed. Before using that estimate for a transfer of rights under an LOI, confirm the instrument, valuation basis and applicable charges with the estate office, sub-registrar and your lawyer.",
        ],
        links: [
          link("Estimate Punjab stamp duty & transfer costs →", "/tools/stamp-duty-calculator"),
          link("Aerocity Mohali guide", "/areas/aerocity-mohali"),
        ],
      },
      {
        heading: "Worked example for two quotes on 200 square yards",
        paragraphs: [
          "Suppose two sellers offer comparable numbered residential plots in the same scheme. The sites have the same area, similar roads and the same possession status. One seller quotes ₹6 lakh less. The difference looks decisive until you compare the balances the buyer would assume.",
        ],
        table: {
          caption:
            "Illustrative figures only. These are fictional offers and do not establish a Block H rate.",
          headers: ["Amount paid by the buyer", "Offer A", "Offer B"],
          rows: [
            ["Payable to seller", "₹90 lakh", "₹96 lakh"],
            ["Unpaid authority balance assumed by buyer", "₹9 lakh", "₹1 lakh"],
            ["Subtotal before other charges", "₹99 lakh", "₹97 lakh"],
            ["Subtotal divided by 200 sq yd", "₹49,500/sq yd", "₹48,500/sq yd"],
          ],
          note: "The example excludes stamp duty, registration, transfer fees, professional fees and financing. Add the actual figures for each file separately.",
        },
        callout: {
          title: "What changed the comparison?",
          body: "Offer A started ₹6 lakh lower but carried ₹8 lakh more in unpaid dues. Its subtotal is ₹2 lakh higher. If either offer includes a commercial right, stop here and separate that component before comparing residential rates.",
          tone: "tip",
        },
      },
      {
        heading: "What if the seller keeps the commercial component?",
        paragraphs: [
          "Imagine the LOI describes residential and commercial entitlements, but the offer sheet promises only the residential portion. Ask the estate office whether the components can be separated at the current stage and how a split would appear in its records. A private price breakdown alone cannot tell you whether the authority will recognise that arrangement.",
          "If the file has several holders, check how much each holds and who can sign for the portion on offer. Ask for the endorsement or other record supporting a previous transfer. If the seller is acting through a representative, have a lawyer check the scope and current validity of that authority.",
          "Keep the commercial area in a separate column until you know exactly what changes hands. Even an apparently precise rate per square yard is misleading if it includes payment for another right that the seller intends to retain.",
        ],
      },
      {
        heading: "Check the property number and the actual approach road",
        paragraphs: [
          "For a property with a Unique Property Number (UPN), open the PUDA lookup and select GMADA. Use the location, sector, usage and property type on the authority record. Search using the available property, form or allotment reference. Save the result with the date and compare it with the seller’s latest letter.",
          "If the lookup returns nothing, recheck the scheme and reference with the estate office. A pending entitlement may require a different enquiry from a numbered site. A matching UPN helps identify a file. You still need separate confirmation of the holder, transfer conditions, unpaid dues and any mortgage release.",
          "For a numbered plot, take the current approved layout to the site. Start from an identifiable junction and check the sequence of adjacent numbers, road frontage and access. If the quote includes a corner or park premium, locate both roads or the designated open space on the same approved plan. The general airport corridor map below cannot establish a plot boundary.",
        ],
        links: [
          link("Open PUDA’s Know Your UPN", sources.upn),
          link("Review GMADA master plans", sources.plans),
        ],
      },
      {
        heading: "A written request to send before arranging a visit",
        callout: {
          title: "Ask for a comparable quote",
          body: "“Please confirm the project name exactly as printed by GMADA, the current document stage, the residential and commercial shares included, and any amount the buyer must pay separately. If a plot number has been issued, please identify the dated allotment and layout that show it. Please redact personal IDs from the initial copies.”",
          tone: "info",
        },
        paragraphs: [
          "Keep the reply with the dated offer. Mark any figures you could only obtain verbally and leave unknown charges blank. A blank means the total is still open. Before signing a token agreement, have a local property lawyer check the transfer route, title documents and refund terms if the authority declines the proposed transfer.",
        ],
      },
    ],
    faqHeading: "Questions about Aerotropolis Block H quotes and LOIs",
    faqs: [
      {
        question: "Is Aerotropolis Block H the same as GMADA Aerocity Block H?",
        answer:
          "No. Aerocity and Aerotropolis are separate GMADA projects with different schemes, acquisition awards, and layouts. Always confirm which township name is printed on the GMADA allotment letter or LOI.",
      },
      {
        question: "Why does this guide list no verified Aerotropolis Block H rate?",
        answer:
          "As of 30 December 2026, Vedang Properties has no verified Block H transaction in Aerotropolis to publish. Rather than quoting unverified social-media numbers, confirm whether the offer is an LOI or a numbered allotment and inspect recent estate-office records.",
      },
      {
        question: "Why can dividing a broker package by residential area mislead buyers?",
        answer:
          "Land-pooling entitlements can include both a residential plot share and a commercial booth/SCO share alongside remaining dues. Dividing the full package cost by only the residential square yards overstates the residential rate per square yard.",
      },
      {
        question:
          "How can I confirm if a Block H plot actually has a GMADA Unique Property Number (UPN)?",
        answer:
          "Ask the seller for the allotment or property reference and verify it on PUDA’s Know Your UPN portal by selecting GMADA, the scheme name, sector or pocket, and property category.",
      },
    ],
    sources: [
      link(
        "Punjab Housing and Urban Development Department · Aerotropolis Pocket-H, Bakarpur",
        pocketHNotice,
      ),
      link("GMADA · Aerocity Block H works notice", aerocityHNotice),
      link("PUDA property reference lookup", sources.upn),
      link("GMADA approved plans", sources.plans),
      link("GMADA public notices", sources.notices),
    ],
    map: {
      title: "GMADA Aerocity & Airport Corridor, S.A.S. Nagar (Mohali)",
      query: "GMADA Aerocity Sahibzada Ajit Singh Nagar Mohali Punjab",
      href: "https://www.google.com/maps/search/?api=1&query=GMADA+Aerocity+Sahibzada+Ajit+Singh+Nagar+Mohali+Punjab",
    },
  },
];

export const updates: Record<string, ArticleSection> = {
  records: {
    heading: "Find a GMADA property online by UPN",
    paragraphs: [
      "On the PUDA lookup, choose GMADA, the location, sector, use and property type. Enter the property or allotment reference that matches the authority letter. Compare the result with the seller’s records and check dues with the estate office. If the search fails, confirm the spelling and scheme with PUDA before relying on a screenshot.",
    ],
    links: [
      link("Find your UPN", sources.upn),
      link("Check land records", sources.land),
      link("How to search Punjab RERA", "/blog/" + guides.rera),
    ],
  },
  eco: {
    heading: "Eco City 3 land pooling deadline extended to 31 December 2026",
    paragraphs: [
      "The extension covers fresh or revised submissions by affected landowners. GMADA has not announced a general booking window or a plot draw in this notice.",
    ],
    links: [
      link("Who can file and where", "/blog/" + guides.eco),
      link("Read the GMADA notice (PDF)", sources.eco),
    ],
  },
  infra: {
    heading: "Hearing and highway status on 18 December 2026",
    paragraphs: [
      "We could not verify an outcome for the 18 December hearings. GMADA scheduled Tangori for 22 December at 2 pm and Dharamgarh for 24 December at 11:30 am. These dates concern separate projects. Check for changes before visiting.",
      "The official inauguration covers the IT City–Kurali stretch. The Ambala–IT City opening date remains unconfirmed in our review.",
    ],
    links: [
      link("Tangori notice (PDF)", sources.tangori),
      link("Dharamgarh notice (PDF)", sources.dharamgarh),
      link("PIB opening announcement", sources.road),
      link("GMADA village notices", sources.notices),
    ],
  },
  it: {
    heading: "IT City enhancement charges and the December service update",
    paragraphs: [
      "On 4 December, The Tribune reported relief for over 7,000 allottees. GMADA would continue Right to Service facilities without collecting enhancement charges pending fresh demand notices. The report excludes conveyance deeds and completion or occupation certificates.",
      "Ask the estate office which service category applies and whether a fresh demand has reached this property. Keep a dated statement with the transfer file. A temporary pause does not cancel the underlying liability.",
    ],
    links: [
      link("Read The Tribune report", sources.it),
      link("Find your property number", sources.upn),
      link("Watch the enhancement update", "/web-stories/it-city-enhancement-charges"),
    ],
  },
  tax: {
    heading: "MC Mohali payment window and receipt download for December 2026",
    paragraphs: [
      "According to the municipal official quoted by Hindustan Times, owners who missed the 30 September rebate could pay through 31 December 2026 without the 10% discount. Confirm the current balance on mSeva, including any earlier arrears.",
    ],
    bullets: [
      "Choose Property Tax on mSeva and use the citizen login. Select the correct municipality and find the property by its municipal ID.",
      "Match the address and assessment year. If already paid, check payment history and open the successful transaction to save or print the receipt.",
      "Check the receipt number, year, amount and property ID. If your account was debited but the receipt is missing, ask the municipality to reconcile the bank reference before paying again.",
    ],
    links: [link("Open Punjab mSeva", sources.tax), link("Read the deadline report", sources.taxReport)],
  },
  floor: {
    heading: "Can this Mohali floor be registered separately?",
    paragraphs: [
      "Check the allotment conditions, sanctioned plan and proposed deed for this address. Permission to build several floors does not by itself confirm separate registration. Ask GMADA and the jurisdictional sub-registrar for the current position in writing.",
      "Have a property lawyer check whether the deed identifies a specific floor or only a share in the entire property, and how it deals with access, parking and the roof.",
    ],
    links: [
      link("Punjab Easy Registry", sources.registration),
      link("Property verification checklist", "/blog/" + guides.records),
    ],
  },
  compare: {
    heading: "Aerocity, IT City or Aerotropolis?",
    paragraphs: [
      "In Aerocity compare the numbered block, approach road and plot frontage. In IT City also check the use allowed in that sector and the latest enhancement demand. In Aerotropolis establish whether you are comparing an LOI or an actual numbered allotment first.",
    ],
    links: [
      link("Compare all area guides", "/areas"),
      link("Check a Block H offer", "/blog/aerotropolis-block-h-loi-price-check"),
    ],
  },
  loi: {
    heading: "What does a Block H quote buy?",
    paragraphs: [
      "A seller may quote a residential LOI, a mixed entitlement or a numbered plot. Verify the scheme and the share in writing before comparing a price with Aerocity.",
    ],
    links: [
      link("Check an Aerotropolis Block H offer", "/blog/aerotropolis-block-h-loi-price-check"),
      link("Check village notices", sources.notices),
    ],
  },
};
