export type AreaFaq = {
  question: string;
  answer: string;
};

export type AreaProximityItem = {
  category:
    | "Highways & Airport"
    | "Proposed Metro Corridor (RITES DPR)"
    | "Schools & Universities"
    | "Hospitals & Healthcare";
  title: string;
  detail: string;
};

export type AreaGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  mapImage: string;
  copy: string;
  intro: string;
  localContext: string;
  mapQuery: string;
  mapUrl: string;
  buyerChecks: string[];
  comparePoints: { heading: string; copy: string }[];
  corridorAccess?: AreaProximityItem[];
  quickLinks?: { label: string; href: string }[];
  detailSections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  sourceLinks: { label: string; href: string }[];
  faqs: AreaFaq[];
};

export const areaGuides: AreaGuide[] = [
  {
    slug: "aerocity-mohali",
    title: "Aerocity Mohali property guide",
    shortTitle: "Aerocity",
    metaTitle: "Aerocity Mohali Guide to Plots & Blocks A–J",
    metaDescription:
      "Compare Aerocity blocks A–J, check a numbered plot against the layout and see how to assess access to Airport Road, parking and shops near MCC 2.",
    image: "/images/area-aerocity.jpg",
    imageAlt: "Modern residential house exterior for an Aerocity Mohali area guide",
    mapImage: "/images/map-aerocity-2027.webp",
    copy: "Compare a numbered plot, an independent floor and a shop near MCC 2. Check how the block connects to Airport Road.",
    intro:
      "An Aerocity address tells you little about where you will turn off Airport Road or park after work. Start with the block and street, then compare the layout, the approach from both directions and the services outside the gate.",
    localContext:
      "Use the map and a real site visit together. The experience can change between internal roads, main corridors, and developing pockets, so a location pin alone should not be treated as a complete property assessment.",
    mapQuery: "Aerocity Mohali",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Aerocity%20Mohali",
    buyerChecks: [
      "Confirm the exact sector, pocket, approach road, and distance from the intended daily route.",
      "For plots or land, ask for ownership, approval, dues, demarcation, and transfer details before token payment.",
      "For homes, check parking, maintenance, construction quality, water, power backup, and nearby development.",
      "For commercial property, compare frontage, visibility, access, permitted use, parking, and surrounding activity.",
    ],
    comparePoints: [
      {
        heading: "Homes and independent floors",
        copy: "Compare usable layout, privacy, parking, daily convenience, and maintenance rather than relying only on the headline area or premium wording.",
      },
      {
        heading: "Plots and land",
        copy: "The exact paperwork and development context matter as much as the rate. Get document review and local verification before moving ahead.",
      },
      {
        heading: "Commercial options",
        copy: "Airport-side visibility can be relevant, but the right option still depends on frontage, access, permitted activity, and the likely customer or tenant profile.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "PR-7 Airport Road, PR-9 Southern Bypass & IXC Terminal",
        detail:
          "Immediate frontage onto 200-ft PR-7 Airport Road with direct access to Shaheed Bhagat Singh International Airport (approx. 5–7 min), Sector 48/49 Chandigarh border, and Zirakpur PR-7 flats.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Corridor 2: Sukhna Lake – Mohali ISBT – Airport – Zirakpur ISBT",
        detail:
          "Included in RITES Phase 1 Tricity Metro DPR alignment (~36.4 km Corridor 2 passing Airport Road / Mohali / Zirakpur ISBT; planning/DPR sanction stage with no physical civil work yet).",
      },
      {
        category: "Schools & Universities",
        title: "Learning Paths (Sec 67), Manav Mangal & Plaksha University",
        detail:
          "Easy access to Learning Paths School (Sector 67), Manav Mangal Smart School (Sector 64 / 88), YPS Mohali, IISER Sector 81, and Plaksha University (IT City Sector 101A).",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Fortis Mohali, Sohana Hospital & Amcare Zirakpur",
        detail:
          "Connected to Fortis Hospital Mohali (Sector 62), Sohana Multi-Specialty Hospital (Sector 77), Grecian Hospital (Sector 69), and Amcare Hospital (PR-7 / VIP Rd Zirakpur).",
      },
    ],
    quickLinks: [
      {
        label: "Aero City Zirakpur vs GMADA Aerocity: 3 BHK Guide",
        href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
      },
      {
        label: "Aerotropolis Pocket H and Aerocity Block H",
        href: "/blog/aerotropolis-block-h-loi-price-check",
      },
      {
        label: "300 sq yd Plot in Aerocity E Block (Listing)",
        href: "/listings/aerocity-e-block-300-sqyd-resale-plot",
      },
      {
        label: "Aerocity Mohali 2027 Deep-Dive Guide",
        href: "/blog/is-aerocity-mohali-good-investment-2027-guide",
      },
      {
        label: "Compare Zirakpur PR-7 vs Aerocity",
        href: "/areas/zirakpur",
      },
      {
        label: "0% Blood-Relation Transfer & Gift Deed Guide",
        href: "/blog/punjab-blood-relation-property-transfer-gift-deed-gmada-intkal-guide",
      },
      {
        label: "Explore Adjacent Aerotropolis Guide",
        href: "/areas/aerotropolis-mohali",
      },
    ],
    detailSections: [
      {
        heading: "Trace an E Block plot from the plan to the street",
        paragraphs: [
          "For a 300 sq yd plot, write down the block, number, frontage and depth shown on the numbered layout. Find the nearest junction and two neighbouring plot numbers before visiting. A neighbouring boundary wall can be a useful landmark, but it cannot settle the dimensions of the site.",
          "Walk from the junction to the frontage. Mark the drain, utility boxes and any change in street level on your sketch. If a corner premium is included, ask which two roads border the plot and locate each on the drawing.",
        ],
      },
      {
        heading: "Try the route that you will actually drive",
        paragraphs: [
          "Drive from the block towards your usual destination, then come back from the opposite direction. Include the service lane, median openings and the turn into the residential street. A short straight-line distance to Airport Road can hide a lengthy return loop.",
          "For an independent floor, test the assigned parking space with the other bays occupied. Check whether a second car would have to move before yours can leave. Walk from the space to the entrance with the lift switched out of your route.",
        ],
      },
      {
        heading: "Compare two shopfronts near MCC 2",
        paragraphs: [
          "Stand where a customer first sees the sign, then follow the legal route to a parking bay. Repeat this on foot from the other side of the market. Check whether established businesses draw visitors past the premises or towards a different entrance.",
          "Request a written breakdown of the rent, maintenance, signage costs, deposit and fit-out period. Ask the owner to identify which uses the premises can accommodate before paying for a design or kitchen plan.",
        ],
      },
      {
        heading: "Who may find Aerocity useful",
        paragraphs: [
          "Aerocity can be worth comparing for buyers who want an airport-side address, access toward Mohali and nearby Tricity routes, or a location that can serve both residential and commercial needs. It may also be relevant to owners who want to understand how their property should be presented to a specific buyer or tenant profile.",
          "The area should still be matched to the person's routine. A buyer working from another part of the Tricity may value route comfort more than a buyer who works nearby. A family may prioritise internal roads, schools, markets, and everyday services, while a commercial buyer may focus on visibility and access.",
        ],
      },
      {
        heading: "Compare the exact pocket, not only the locality name",
        paragraphs: [
          "Two properties described as Aerocity can have different approach roads, surroundings, construction stages, parking conditions, and daily convenience. Ask for the exact address or clearly identified location before comparing rates, and check whether the map pin matches the property being discussed.",
          "For a serious shortlist, record the usable area, plot dimensions or floor details, possession position, included items, charges, access road, and document status. Keeping the same notes for every option makes the conversation more useful and reduces decisions based only on photographs or broad promises.",
        ],
      },
      {
        heading: "A practical Aerocity visit plan",
        paragraphs: [
          "Start by viewing the property and the surrounding roads in the same visit. Check the time needed to enter and leave, whether parking is workable, and how the immediate area feels when you are actually standing there. For a plot, also check demarcation and neighbouring development instead of relying only on a pin.",
        ],
        bullets: [
          "Carry the exact requirement, budget ceiling, and preferred possession timeline.",
          "Ask which details are confirmed and which still need owner, builder, authority, or legal verification.",
          "Photograph only the details you are allowed to record and note open questions immediately.",
          "Do not pay a token until the relevant documents and payment terms are reviewed.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA zoning and layout plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "GMADA Aerocity development updates",
        href: "https://www.gmada.gov.in/en/ongoing-projects",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "How do I check a park-facing claim in Aerocity?",
        answer:
          "Find the adjoining land use on the latest approved layout. An empty plot can look like a green strip during a visit. Confirm which side of the home actually faces the designated park.",
      },
      {
        question: "Can an Aerotropolis offer be compared with an Aerocity resale?",
        answer:
          "First match the documents. A numbered site in Aerocity and a land pooling entitlement in Aerotropolis can differ in transfer conditions, access and availability for possession. Compare properties at the same stage.",
      },
      {
        question: "Can Vedang Properties help me find property in Aerocity Mohali?",
        answer:
          "Vedang Properties can discuss your budget, purpose, property type, and preferred pocket, then help compare relevant options and arrange a site visit where suitable.",
      },
      {
        question: "What should I verify before buying a plot in Aerocity?",
        answer:
          "Ask for the ownership or allotment trail, approval and layout context where applicable, dues, demarcation, transfer process, access, and any conditions. Have the relevant documents reviewed by a qualified legal professional before payment.",
      },
    ],
  },
  {
    slug: "it-city-mohali",
    title: "IT City Mohali property guide",
    shortTitle: "IT City",
    metaTitle: "IT City Mohali Guide to Plots & Sectors",
    metaDescription:
      "Use the IT City sector plan to check a plot or office in Mohali. Compare access, permitted use and the documents to ask for before a site visit.",
    image: "/images/area-it-city.jpg",
    imageAlt: "Modern commercial building exterior for an IT City Mohali area guide",
    mapImage: "/images/map-it-city.webp",
    copy: "Check sector numbers, campus access and permitted use before comparing residential sites with offices.",
    intro:
      "A residential plot in Sector 83-A and an office marketed near Sector 83 answer different needs. Match the sector suffix and land use on the paperwork, then test the journey to the workplace or campus gate you use most.",
    localContext:
      "Check the route at the time you expect to travel, along with nearby services, construction activity, road access, and how comfortable the location feels for the intended daily routine.",
    mapQuery: "IT City Mohali",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=IT%20City%20Mohali",
    buyerChecks: [
      "Compare the exact approach route, nearby occupied areas, daily services, and commute pattern.",
      "Ask whether a quoted property is ready, under construction, resale, or only at an early development stage.",
      "Check layout efficiency, parking, maintenance, power backup, water, and handover or possession clarity.",
      "For investment decisions, define the likely future buyer or tenant instead of assuming appreciation.",
    ],
    comparePoints: [
      {
        heading: "Residential use",
        copy: "Prioritise daily convenience, route comfort, nearby services, usable space, and the actual condition of the building or floor.",
      },
      {
        heading: "Commercial use",
        copy: "Look at access, visibility, parking, permitted use, office or retail suitability, and whether the surrounding activity supports the plan.",
      },
      {
        heading: "Longer-horizon choices",
        copy: "Separate what exists today from what is proposed. Confirm timelines and documents through appropriate official or professional sources.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "Sector 66B, 82A, 83A, 101A & International Airport Axis",
        detail:
          "Connected to PR-7 Airport Road, Sector 82 Alpha Industrial/IT corridor, and Shaheed Bhagat Singh International Airport (~10–12 min) via wide master-plan sector avenues.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Corridor 2 Access toward Airport & Mohali ISBT",
        detail:
          "Sits adjacent to RITES proposed Corridor 2 (Sukhna Lake – Mohali ISBT – Airport – Zirakpur ISBT; planning/DPR stage—awaiting final financial clearance).",
      },
      {
        category: "Schools & Universities",
        title: "Plaksha University, Amity, Ashoka & IISER Knowledge Hub",
        detail:
          "Home to Plaksha University (Sec 101A), Amity University, Ashoka campuses, and IISER / NABI biotech institutions along Sector 81—anchoring steady faculty and tech rental demand.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Sohana Hospital (Sec 77) & Fortis Mohali (Sec 62)",
        detail:
          "Quick arterial access to Sohana Multi-Specialty Hospital, Fortis Hospital Mohali, and Grecian Hospital along the Airport Road / Sector 69 corridor.",
      },
    ],
    quickLinks: [
      {
        label: "Check office documents before a visit",
        href: "/blog/commercial-property-mohali-visit-checks",
      },
      {
        label: "Expo City, Banur–Tepla & Eco City 4 Kansal Brief",
        href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
      },
      {
        label: "Dec 2026 Infra Update: NH-205A Expressway & Airport Link",
        href: "/blog/mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide",
      },
      {
        label: "15,000 sq ft Commercial Lease in Sector 83 (Listing)",
        href: "/listings/it-city-sector-83-15000-sqft-commercial-lease",
      },
      {
        label: "IT City Mohali Plots & Commercial Deep-Dive",
        href: "/blog/gmada-it-city-mohali-plot-rates-commercial-investment-guide",
      },
      {
        label: "Commercial Plots & SCOs in Mohali",
        href: "/commercial-property-mohali",
      },
    ],
    detailSections: [
      {
        heading: "Read the sector suffix first",
        paragraphs: [
          "Copy the sector exactly from the allotment or lease document, including any letter after the number. On the layout, find the intended use of the site and the road from which it takes access. A sales address that mentions a nearby institution is only a starting point.",
          "If an agent describes a building as suitable for a clinic, office or shop, request written evidence for that use. Check the actual entrance, visitor parking and access outside normal office hours.",
        ],
      },
      {
        heading: "Test a working day near the campuses",
        paragraphs: [
          "For a home near Plaksha University or an IT office, mark the entrance open to your household on a weekday. Time the trip from your parking space to that gate. Check the journey home after the evening shift as well.",
          "If you plan to rent the property out, walk to the nearest everyday shops and locate a safe cab pickup point. Check mobile reception inside the bedrooms and ask which internet providers already serve that street.",
        ],
      },
      {
        heading: "Compare usable office space and running costs",
        paragraphs: [
          "Ask for a dimensioned floor plan, the area used to calculate rent and the space that remains after corridors, shafts and common areas. Sketch your desks and meeting rooms before comparing the rent per square foot.",
          "For each offer, add monthly maintenance, parking, backup electricity and after-hours cooling. Record the deposit and fit-out spend separately. Ask who maintains the lift and what happens to access when the main lobby closes.",
        ],
      },
      {
        heading: "Who may compare IT City",
        paragraphs: [
          "IT City may be considered by buyers comparing newer-sector surroundings, work-related access, residential use, commercial space, or a longer holding period. The useful question is not whether the area sounds modern, but whether the exact property supports the buyer's routine, budget, and expected timeline.",
          "People planning immediate self-use should focus on what is available now: routes, services, occupancy, utilities, building condition, and maintenance. Buyers considering a longer horizon should separately record what is proposed and what has been verified through appropriate official or professional sources.",
        ],
      },
      {
        heading: "Residential and commercial comparison points",
        paragraphs: [
          "For residential options, compare usable space, light, ventilation, parking, water, power backup, lifts, common areas, and the ease of reaching daily services. For offices or commercial spaces, compare visibility, access, permitted use, signage, parking, frontage, and whether the surrounding activity matches the intended business.",
          "The same locality can feel very different depending on whether the property sits near an active route or inside a quieter developing pocket. Ask for a clear location, visit the approach road, and avoid treating a future plan as an existing facility.",
        ],
      },
      {
        heading: "How to make an IT City shortlist",
        paragraphs: [
          "Prepare a simple comparison sheet before visiting. Note the property type, exact location, usable area, access, current status, possession or handover position, quoted amount, recurring costs, and the documents available for review. This turns several conversations into a decision that can be checked later.",
        ],
        bullets: [
          "Separate ready, resale, under-construction, and proposed options in your notes.",
          "Check the route during the hours you expect to travel most often.",
          "Ask about maintenance, utilities, parking, and any extra charges before visiting.",
          "Use professional legal and financial review before a binding step.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA zoning and layout plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "GMADA IT City notification archive",
        href: "https://gmada.gov.in/en/notifications-archive",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "What should I ask about an enhancement demand?",
        answer:
          "Request a current ledger for the exact property and any revised demand letter. Ask the estate office which amount is still due and whether the particular service you need is affected.",
      },
      {
        question: "How can I compare two IT City office leases?",
        answer:
          "Use the same number of workstations and parking bays in both estimates. For each space, compare the monthly occupancy cost per usable workstation and the one-time cost of moving in.",
      },
      {
        question: "Is IT City Mohali suitable for every buyer?",
        answer:
          "No single area suits every requirement. IT City should be compared by purpose, budget, commute, current services, property type, and expected holding period.",
      },
      {
        question: "Does Vedang Properties provide IT City property listings?",
        answer:
          "Selected current options are shown on the Listings page, and other options may be available on request. Share your requirement directly so current suitability can be discussed before a visit.",
      },
    ],
  },
  {
    slug: "airport-road-mohali",
    title: "Airport Road Mohali property guide",
    shortTitle: "Airport Road",
    metaTitle: "Airport Road Mohali Guide to PR-7",
    metaDescription:
      "Compare flats and commercial sites along PR-7 in Mohali. Check service roads, turning points, noise and the return journey from each entrance.",
    image: "/images/area-airport-road.jpg",
    imageAlt: "Urban road and modern building visual for an Airport Road Mohali area guide",
    mapImage: "/images/map-airport-road.webp",
    copy: "Compare a home off PR-7 with a roadside shop or office. Look at turn restrictions, traffic noise and customer access.",
    intro:
      "An Airport Road listing may face the main carriageway, a service lane or an internal street. The difference shows up when you drive home, open a bedroom window or try to reach a shop from the opposite side of the road.",
    localContext:
      "A map makes it easier to understand the corridor, but a site visit remains important for checking turns, service roads, parking, noise, frontage, and the final approach to the property.",
    mapQuery: "Airport Road Mohali",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Airport%20Road%20Mohali",
    buyerChecks: [
      "Check the actual entry and exit route during a realistic commute window.",
      "For a roadside commercial option, inspect frontage, turning movement, parking, signage, and permitted activity.",
      "For residential use, check noise, internal-road comfort, nearby services, and the building's orientation.",
      "Compare the corridor with Aerocity, IT City, or Zirakpur based on the buyer's actual purpose.",
    ],
    comparePoints: [
      {
        heading: "Connectivity",
        copy: "Route convenience can be valuable, but the last few turns and the property's internal access often decide the daily experience.",
      },
      {
        heading: "Commercial frontage",
        copy: "A visible address is not enough. Ask whether access, parking, use permissions, and local customer movement support the business plan.",
      },
      {
        heading: "Residential comfort",
        copy: "Check the distance from the main corridor, noise levels, nearby services, parking, and the quality of the immediate surroundings.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "200-ft PR-7 Airport Expressway Spine (Kharar to Zirakpur)",
        detail:
          "Signals minimal friction across Sectors 66A, 67, 70, 82, 88, Aerocity, and Zirakpur PR-7—connecting Chandigarh International Airport to NH-205A and NH-152.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Corridor 2 Alignment (Mohali ISBT – Airport – Zirakpur ISBT)",
        detail:
          "PR-7 / Airport Road forms a core feeder corridor to RITES's proposed 36.4 km Phase 1 Sukhna–Mohali ISBT–Airport–Zirakpur Metro spine (DPR planning stage).",
      },
      {
        category: "Schools & Universities",
        title: "Learning Paths Sec 67, Oakridge Corridor & Manav Mangal",
        detail:
          "Proximity to Learning Paths School (Sector 67), Manav Mangal Smart School (Sector 64 / 88), and YPS Sector 51 along Airport Road junctions.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Fortis Mohali, Sohana Hospital & Grecian Hospital",
        detail:
          "Immediate access to Fortis Hospital Sector 62, Sohana Hospital Sector 77, and Grecian Super Specialty Sector 69 along the Airport Road feeder grid.",
      },
    ],
    quickLinks: [
      { label: "Compare the Aerocity blocks", href: "/areas/aerocity-mohali" },
      {
        label: "Commercial Plots & SCOs for Sale in Mohali",
        href: "/commercial-property-mohali",
      },
      {
        label: "Luxury Flats on Airport Road Guide",
        href: "/blog/luxury-apartments-airport-road-mohali-marbella-homeland-falcon-hero-homes",
      },
      {
        label: "TDI City 117–119 & Gillco Valley 127 Rates Guide",
        href: "/blog/tdi-city-sector-117-118-119-mohali-gillco-valley-collector-rate-guide",
      },
      {
        label: "Commercial SCOs & Booths Guide",
        href: "/blog/commercial-property-airport-road-mohali-sco-plots-booths-guide",
      },
    ],
    detailSections: [
      {
        heading: "Mark the entrance on the correct carriageway",
        paragraphs: [
          "Ask for the precise entry gate and the closest legal turn from your usual direction. On your first trip, follow the service road all the way to the entrance. On the return, check how you reach the opposite carriageway.",
          "For a residential society, start the clock again at the gate. Include visitor screening, the basement ramp and the walk to the lift. A tower close to the road on a map can still take several minutes to reach inside a large complex.",
        ],
      },
      {
        heading: "Choose a quieter flat by room orientation",
        paragraphs: [
          "Visit the actual unit during a busy period. Listen from the bedroom and balcony with the windows open, then closed. Note the position of generators, loading areas, nearby commercial kitchens and the society gate.",
          "If two flats have the same plan, compare the view from seated height, afternoon glare and privacy from opposite towers. Ask for the floor and view premiums separately so you can decide which differences matter.",
        ],
      },
      {
        heading: "Check a commercial unit from the customer’s side",
        paragraphs: [
          "Take a photograph from the permitted stopping point and another from the closest pedestrian approach. A sign visible from a moving car may disappear behind trees or parked vehicles as a visitor turns in.",
          "For a shop, locate loading access and ask when deliveries are permitted. For an office, try the visitor entrance without a resident parking pass. Compare frontage, lift access and usable depth with a unit one street back.",
        ],
      },
      {
        heading: "Airport Road is a corridor, not one uniform option",
        paragraphs: [
          "A property along Airport Road can serve very different purposes: a home away from the busiest movement, a visible commercial address, an office with convenient access, or a plot being considered for a later decision. The right comparison depends on the exact side road, route, frontage, building condition, and permitted use.",
          "Use the road as a starting point for orientation, then zoom in on the last part of the journey. The final turns, service roads, parking, noise, pedestrian movement, and nearby construction often decide whether the property is practical for the intended user.",
        ],
      },
      {
        heading: "Residential versus commercial use",
        paragraphs: [
          "Residential buyers should check how far the property sits from the main traffic flow, whether entry and parking are comfortable, and whether nearby services support daily life. A roadside commercial buyer should pay closer attention to frontage, visibility, access for customers, loading or parking needs, signage, and use permissions.",
          "A visible location is not automatically a profitable one. Commercial decisions should include the likely customer profile, operating costs, local competition, and the practical ability to enter, stop, and leave the premises.",
        ],
      },
      {
        heading: "A better Airport Road site visit",
        paragraphs: [
          "Plan the visit around the actual use case. Drive the route from the likely starting point, approach the property from both practical directions where possible, and inspect the surroundings at a time that reflects the intended routine. Take notes on what is visible today rather than what is only described in a conversation.",
        ],
        bullets: [
          "Confirm the exact property address and map pin before leaving.",
          "Check entry, exit, turning movement, parking, frontage, and road condition.",
          "Ask which approvals, use conditions, dues, or ownership documents apply.",
          "Compare the option with Aerocity, IT City, and Zirakpur using the same criteria.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA ongoing projects",
        href: "https://www.gmada.gov.in/en/ongoing-projects",
      },
      {
        label: "GMADA zoning and layout plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "How should I check an advertised airport travel time?",
        answer:
          "Time a trip from the actual building exit to the relevant terminal access point at a time you would normally travel. Record the route and repeat it in the other direction.",
      },
      {
        question: "What is worth checking in a premium corner unit?",
        answer:
          "Inspect both frontages and confirm where entrances and signage are permitted. For a home, check privacy and exposure to noise from both roads. For a shop, check whether customers can stop on either side.",
      },
      {
        question: "Does Airport Road property always have better value?",
        answer:
          "Not automatically. Value depends on exact access, use, condition, paperwork, surrounding development, budget, and the buyer's intended holding period.",
      },
      {
        question: "Can I open Google Maps for Airport Road properties?",
        answer:
          "Yes. The map button on this page opens Google Maps for the Airport Road Mohali search area. A separate property address should still be confirmed before visiting.",
      },
    ],
  },
  {
    slug: "kharar",
    title: "Kharar property guide",
    shortTitle: "Kharar",
    metaTitle: "Kharar Guide to Sector 115 & Sunny Enclave",
    metaDescription:
      "Compare Sector 115 and Sunny Enclave in Kharar. Check builder floors, water supply, shared parking, travel routes and move-in costs.",
    image: "/images/area-kharar.jpg",
    imageAlt: "Residential home exterior for a Kharar property area guide",
    mapImage: "/images/map-kharar.webp",
    copy: "Compare Sector 115 and Sunny Enclave by commute, water supply, shared parking and the full cost of moving in.",
    intro:
      "In Kharar, the street between the main road and your front door deserves a separate visit. Compare a Sector 115 flat with a Sunny Enclave floor by tracing the school run, trying the parking space and asking how shared services are managed.",
    localContext:
      "Before shortlisting, check the exact neighbourhood, road width, traffic, drainage, parking, market distance, water and power arrangements, and whether the surroundings match the intended use.",
    mapQuery: "Kharar Punjab",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kharar%20Punjab",
    buyerChecks: [
      "Compare internal roads and daily convenience, not only distance to a main highway or sector.",
      "Ask for clear details on floor area, parking, possession, maintenance, and common charges.",
      "For resale homes, understand the ownership chain, dues, loan status, and transfer requirements.",
      "Keep registry, legal review, interiors, repairs, and moving costs inside the real budget plan.",
    ],
    comparePoints: [
      {
        heading: "Family living",
        copy: "Prioritise route comfort, schools or daily services relevant to the family, parking, usable layout, light, ventilation, and maintenance.",
      },
      {
        heading: "Apartment or floor",
        copy: "Compare carpet or usable space, lift and stair comfort, water, power backup, common areas, and society or building management.",
      },
      {
        heading: "Budget discipline",
        copy: "A lower headline price can change after repairs, registry, parking, maintenance deposits, or travel costs. Estimate the complete purchase budget.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "NH-205A (Kharar–Landran), PR-7 Link & Chandigarh–Ludhiana NH-5",
        detail:
          "Sector 115 (Kharar–Landran Road) and Sunny Enclave (Sectors 123–125) sit along NH-205A and NH-5, reaching Airport Road and VR Punjab Mall within 10–18 min.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Mohali ISBT / Sector 39 Feeder Link to Tricity Metro",
        detail:
          "Phase 1 RITES DPR terminates intra-city corridors around Mohali ISBT & Grain Market Sector 39 (future Kharar extensions depend on post-Phase 1 DPR stages).",
      },
      {
        category: "Schools & Universities",
        title: "Chandigarh University Corridor, Oakridge Access & Doaba",
        detail:
          "Serves Chandigarh University (Gharuan), Shishu Niketan, Gillco International School, and CBSE/ICSE campuses across Kharar and Phase 6–7 Mohali.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Max Hospital Mohali, IVY Hospital & Grecian Mohali",
        detail:
          "Connected to Max Super Speciality Hospital (Phase 6), IVY Hospital (Sector 71), and Grecian Hospital (Sector 69) via Landran / Phase 6 approaches.",
      },
    ],
    quickLinks: [
      { label: "Verify a Punjab RERA project", href: "/blog/punjab-rera-project-search-mohali" },
      {
        label: "Zirakpur PR-7 & Kharar Sector 115 Deep-Dive Guide",
        href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
      },
      {
        label: "Estimate Punjab Stamp Duty & Registry Fee",
        href: "/tools/stamp-duty-calculator",
      },
      {
        label: "TDI City 117–119 & Gillco Valley 127 Guide",
        href: "/blog/tdi-city-sector-117-118-119-mohali-gillco-valley-collector-rate-guide",
      },
      {
        label: "Check Kharar Approved Colonies Checklist",
        href: "/blog/punjab-real-estate-laws-papra-rera-stamp-act-registry-guide",
      },
    ],
    detailSections: [
      {
        heading: "Sector 115 or Sunny Enclave for your routine?",
        paragraphs: [
          "Choose a common destination in Mohali and drive to it from both addresses on comparable weekdays. For a Sector 115 option, include the turn onto Kharar–Landran Road. For Sunny Enclave, identify the actual colony entrance and time the route from the internal lane.",
          "Mark the nearest usable grocery store and pharmacy. Walk the section a child or older relative would use and look for a continuous footpath, crossing points, open drains and lighting after sunset.",
        ],
      },
      {
        heading: "Look closely at services in a small building",
        paragraphs: [
          "For a builder floor, ask how many homes share the water tank, pump, stairs and roof access. Find the electricity meters and check whether each unit has an identifiable parking space. Ask who pays if the common pump fails.",
          "In a larger society, request recent maintenance bills and check how water deliveries, lift servicing and backup power are billed. Compare an ordinary month with a summer bill so that a single low charge does not distort the estimate.",
        ],
      },
      {
        heading: "Check the colony and the individual house",
        paragraphs: [
          "Ask for the exact colony, phase, revenue village and plot number before opening a plan. Locate the parcel on the approved layout and compare it with the actual floor drawing. Note any built-up area the owner cannot explain from the papers.",
          "If an upper floor is offered separately, request the draft deed and a written description of roof, stair and parking rights. Have a property lawyer check what is transferable and whether the advertised portion matches the record.",
        ],
      },
      {
        heading: "Kharar needs pocket-level comparison",
        paragraphs: [
          "Kharar is best approached as a collection of different neighbourhood and property contexts rather than one single experience. Buyers may compare apartments, builder floors, independent homes, plots, and commercial options, but the usefulness of each depends on the exact road, surroundings, access, services, and property condition.",
          "Budget matters, but it should be viewed alongside daily travel, parking, maintenance, water, power, drainage, and future repair costs. A lower quoted amount may not remain lower after the buyer adds the costs needed to make the property comfortable and transferable.",
        ],
      },
      {
        heading: "Questions for families and resale buyers",
        paragraphs: [
          "Families should assess the route to work, school, healthcare, shopping, and other daily destinations that matter to them. During a visit, check room dimensions, ventilation, storage, parking, common areas, lift or stair access, and how the surrounding street actually feels.",
          "For resale homes, ask for a clear ownership trail, dues status, loan or charge position, possession condition, and transfer requirements. Photographs and verbal assurances can help start a conversation, but they do not replace document review.",
        ],
      },
      {
        heading: "Kharar shortlisting process",
        paragraphs: [
          "A simple shortlist can begin with three filters: purpose, pocket, and complete budget. Once those are clear, compare two or three options on the same points and visit only the ones with enough basic information to justify the time.",
        ],
        bullets: [
          "Decide whether the requirement is self-use, rental, resale, investment, or commercial.",
          "Set a maximum budget that includes registry, legal review, repairs, interiors, and moving costs.",
          "Ask for usable area, parking, possession, maintenance, and document details before travelling.",
          "Visit the road and surrounding area, not only the unit or sample home.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA Kharar 2031 master plan",
        href: "https://gmada.gov.in/en/master-plans/approved-master-plans",
      },
      {
        label: "GMADA approved colonies",
        href: "https://gmada.gov.in/en/approved-colonies",
      },
      {
        label: "District S.A.S. Nagar Collector Rates (Kharar & Mohali)",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "MC Kharar Property Tax (mSeva Punjab)",
        href: "https://mseva.lgpunjab.gov.in/",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "How should I compare a furnished resale with a new flat?",
        answer:
          "List the items included in writing. Get separate estimates for repairs, appliances, wardrobes, lighting and moving costs. Add these to each offer before comparing usable space.",
      },
      {
        question: "Why ask for the revenue village when the listing gives a sector?",
        answer:
          "The collector schedules and land records use administrative boundaries. Check the tehsil and village on the property documents before choosing a valuation entry.",
      },
      {
        question: "What property types can I compare in Kharar?",
        answer:
          "Depending on current availability, buyers may compare sub-₹1 Crore 2–3 BHK apartments, independent builder floors (Sector 115 Kharar–Landran Road and Sunny Enclave Sectors 123–125), plots, and kothis—verified strictly against GMADA colony approvals and RERA.",
      },
      {
        question: "How should I shortlist a Kharar property safely?",
        answer:
          "Confirm whether the colony appears on gmada.gov.in's Approved Colonies directory and rera.punjab.gov.in, compare Tehsil Kharar Collector floors (₹18k–₹28k/sq yd plots; ₹2,500–₹4,200/sq ft flats across pockets), check road width and drainage on site, and verify MC Kharar tax status via mseva.lgpunjab.gov.in.",
      },
    ],
  },
  {
    slug: "zirakpur",
    title: "Zirakpur property guide",
    shortTitle: "Zirakpur",
    metaTitle: "Zirakpur Flat Guide to PR-7 & VIP Road",
    metaDescription:
      "Compare flats around PR-7, VIP Road and Peer Muchalla in Zirakpur. Check tower access, parking, usable space and the daily commute.",
    image: "/images/area-zirakpur.jpg",
    imageAlt: "Modern villa exterior for a Zirakpur property area guide",
    mapImage: "/images/map-zirakpur.webp",
    copy: "Compare PR-7, VIP Road and Peer Muchalla by tower access, usable space, maintenance and daily travel.",
    intro:
      "A 3 BHK near PR-7 can feel very different from one on VIP Road or in Peer Muchalla. Start with the exact society and tower. Then compare the commute, the space inside the flat, basement access and recurring charges.",
    localContext:
      "Compare peak-hour traffic entry, municipal limits, society CAM charges, and verified RERA status. For ready-to-move 3 BHK buyers, check tower-specific OC, parking deed rights, and collector baselines before token payment.",
    mapQuery: "Zirakpur Punjab",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Zirakpur%20Punjab",
    buyerChecks: [
      "Distinguish PR-7 Zirakpur group-housing societies from plotted GMADA Aerocity sectors across the boundary.",
      "For apartments, ask for the exact Punjab RERA number (PBRERA-SAS79-...), Occupancy Certificate, maintenance & parking rights.",
      "For commercial property, compare visibility, access, permitted use, frontage, and customer movement.",
      "For rental decisions, estimate vacancy risk, tenant profile, maintenance, and realistic net income rather than gross rent alone.",
    ],
    comparePoints: [
      {
        heading: "Highway-side access",
        copy: "Connectivity is useful only when the daily route, entry, parking, and last-mile movement are comfortable enough for the intended user.",
      },
      {
        heading: "Apartment practicality",
        copy: "Check the building's actual maintenance, lift, water, power backup, parking, common spaces, and surrounding noise.",
      },
      {
        heading: "Rental logic",
        copy: "A rental plan should be based on a plausible tenant profile and complete holding costs, without assuming guaranteed rent or appreciation.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "PR-7 Airport Road, VIP Road & NH-152 / Chandigarh–Ambala Highway",
        detail:
          "PR-7 Airport Road links Zirakpur societies directly to Shaheed Bhagat Singh International Airport (~8–12 min), Panchkula NH-7, and Mohali Aerocity without crossing Patiala Chowk bottlenecks.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Corridor 2 Terminus: Zirakpur ISBT via Airport & Mohali ISBT",
        detail:
          "RITES Phase 1 Tricity Metro DPR identifies Zirakpur ISBT as the southern terminus of Corridor 2 (~36.4 km from Sukhna Lake via Airport Road; planning stage awaiting Union Cabinet sanction).",
      },
      {
        category: "Schools & Universities",
        title: "Manav Mangal Zirakpur, St. Xavier's & Shishu Niketan",
        detail:
          "Immediate catchment of Manav Mangal Smart School (VIP Road / Zirakpur vicinity), St. Xavier's, and Shishu Niketan branches, plus school bus routes to Chandigarh Sector 32/44.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Amcare Hospital (PR-7/VIP Rd) & JP Hospital",
        detail:
          "Multi-specialty emergency and tertiary medical care via Amcare Super Speciality Hospital, JP Hospital (NH-21), and direct Airport Road access to Fortis Mohali.",
      },
    ],
    quickLinks: [
      {
        label: "Aero City Zirakpur vs GMADA Aerocity: 3 BHK Guide",
        href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
      },
      { label: "Punjab RERA tower verification", href: "/blog/punjab-rera-project-search-mohali" },
      { label: "Suman Marvellous 3 BHK", href: "/listings/suman-marvellous-1745-sqft-3bhk" },
      {
        label: "Atlantis 360 PR-7 (PBRERA-SAS79-PR1159)",
        href: "/listings/atlantis-360-2325-sqft-flat",
      },
      {
        label: "Dera Bassi & Lalru (NH-152) Flats & Warehousing Guide",
        href: "/blog/dera-bassi-lalru-nh152-mohali-flats-plots-warehousing-collector-rate-guide",
      },
      {
        label: "Zirakpur PR-7 & Kharar Deep-Dive Guide",
        href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
      },
    ],
    detailSections: [
      {
        heading: "Plan a three-stop visit",
        paragraphs: [
          "Start at the entrance of the PR-7 society on your list and time the turn into the gate. At VIP Road, park legally and walk to the shops you would use most. In Peer Muchalla, try the route towards Panchkula at the hour you normally leave.",
          "Record the travel time from each building to the same destination. Keep notes about school buses, delivery vehicles and the queue to rejoin traffic. A quiet midday inspection can miss the busiest part of the day.",
        ],
      },
      {
        heading: "Read the tower name on the certificate",
        paragraphs: [
          "Write down the phase, tower and unit from the price sheet. Match the Punjab RERA registration to that phase. If the seller describes a home as ready for possession, ask to see the completion or occupation document that covers the building and floor.",
          "Visit the actual unit after the show flat. Turn on the taps, look around window frames and inspect common shafts where visible. Ask the maintenance team how a resident reports water ingress and whether any repairs are outstanding.",
        ],
      },
      {
        heading: "Compare the same area and monthly costs",
        paragraphs: [
          "Put the carpet area of each flat in a separate column from the area advertised by the seller. Measure the space left after wardrobes, door swings and beds. A third bedroom that only works as a study may change your shortlist.",
          "Request a typical maintenance statement, a backup power bill and the parking allocation. Ask which charges are tied to area, which depend on use and whether the seller has outstanding society dues.",
        ],
      },
      {
        heading: "Aero City Zirakpur vs GMADA Aerocity: Ready-to-move 3 BHK clarity",
        paragraphs: [
          "Buyers searching 'Aero City Zirakpur' or 'ready to move 3 BHK in Aero City Zirakpur' usually compare private gated high-rises on PR-7 Airport Expressway with builder floors inside GMADA Aerocity Mohali.",
          "Both offer 5–12 minute airport access, but differ in governance (MC Zirakpur / Tehsil Dera Bassi vs GMADA / Tehsil Mohali), CAM maintenance, and resale ticket sizing (typically ₹95L–₹2.40 Cr+ for spacious 3 BHKs in PR-7 societies vs ₹1.10 Cr+ for builder floors or ₹65k–₹1.12L/sq yd plots inside Aerocity).",
        ],
      },
      {
        heading: "Check the building as carefully as the location",
        paragraphs: [
          "For apartments, inspect lifts, water supply, power backup, seepage, ventilation, common areas, security, parking rights, maintenance quality, and the condition of nearby buildings. Ask what is included in the quoted amount and which charges continue after purchase.",
          "For commercial space, check frontage, entry and exit, signage, permitted activity, customer stopping space, loading needs, and the relationship between visibility and operating cost. For rental decisions, compare expected rent with maintenance, vacancy, repairs, furnishing, taxes, and travel or management costs.",
        ],
      },
      {
        heading: "A useful Zirakpur visit plan",
        paragraphs: [
          "Try the route at the time the intended occupant will use it. Walk the final approach, check parking without relying on a sales explanation, and ask for written clarity on ownership, dues, possession, and charges. A short visit that answers these questions is more useful than several visits based only on attractive photographs.",
        ],
        bullets: [
          "Record the exact tower, floor, unit, parking, and entrance details.",
          "Ask whether the property is ready, resale, rented, under construction, or proposed.",
          "Compare net rental logic rather than assuming guaranteed rent or appreciation.",
          "Have relevant documents reviewed before token, agreement, or transfer.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA Zirakpur master plan",
        href: "https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf",
      },
      {
        label: "GMADA approved master plans",
        href: "https://gmada.gov.in/en/master-plans/approved-master-plans",
      },
      {
        label: "District S.A.S. Nagar Collector Rates (Dera Bassi / Zirakpur)",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "MC Zirakpur Online Property Tax",
        href: "https://propertytax.mczirakpur.org/",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "Does a finished clubhouse mean every tower is ready?",
        answer:
          "Check access for the exact phase and ask when its residents can use the facilities. Visit the lift lobby, parking level and service areas of the offered tower as well as the clubhouse.",
      },
      {
        question: "What should I inspect in a basement after rain?",
        answer:
          "Look for water marks at the ramp, lift entrance and assigned bay. Ask the facility manager where the drainage pumps are, how they are powered and how a flooded entry would affect access.",
      },
      {
        question: "What is the difference between 'Aero City Zirakpur' flats and GMADA Aerocity Mohali?",
        answer:
          "'Aero City Zirakpur' commonly refers to high-rise residential societies positioned on PR-7 International Airport Road in Zirakpur (bordering Aerocity Mohali). GMADA Aerocity lies under Tehsil Mohali (₹55,000/sq yd plot collector rate), whereas PR-7 Zirakpur apartments fall under MC Zirakpur / Tehsil Dera Bassi.",
      },
      {
        question: "Are ready to move 3 BHK options available along PR-7 Airport Road Zirakpur?",
        answer:
          "Ask for current listings along PR-7 and confirm the exact unit is available. Check the tower’s occupancy certificate, possession status, and assigned parking before paying a token.",
      },
      {
        question: "Is Zirakpur PR-7 good for self-use or rental property?",
        answer:
          "PR-7 Airport Road and VIP Road offer strong corporate, aviation, and Panchkula highway connectivity (typically ₹4,500–₹8,500+/sq ft across 2–4 BHK high-rises). Always check society-specific RERA validity, Occupation Certificate status, CAM charges, and peak-hour entry before deciding.",
      },
      {
        question: "What should I verify during a Zirakpur apartment visit?",
        answer:
          "Verify exact phase Punjab RERA registration and OC status, compare agreed value against Zirakpur Collector baselines (₹2,800–₹4,400/sq ft flats), check UPID municipal tax clearance on propertytax.mczirakpur.org, and inspect lifts, basement parking, water backup, and noise levels.",
      },
    ],
  },
  {
    slug: "new-chandigarh",
    title: "New Chandigarh property guide",
    shortTitle: "New Chandigarh",
    metaTitle: "New Chandigarh Guide to Eco City & MediCity",
    metaDescription:
      "Compare New Chandigarh plots, homes and land pooling files. Check the Eco City phase, view the layout plans and test access from Mullanpur.",
    image: "/images/area-new-chandigarh.jpg",
    imageAlt: "Independent home exterior for a New Chandigarh property area guide",
    mapImage: "/images/map-new-chandigarh.webp",
    copy: "Distinguish Eco City phases and land pooling files, then check the road to Mullanpur and the services available today.",
    intro:
      "A house you can occupy soon, a vacant Eco City plot and a land pooling file call for different checks in New Chandigarh. Identify the phase and paperwork first. Then plan a trip from the exact street to the part of Chandigarh you use most.",
    localContext:
      "Do not rely on a future promise alone. Visit the exact property, check present access and services, ask for written project or ownership details, and use appropriate official or professional verification before acting.",
    mapQuery: "New Chandigarh Punjab",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=New%20Chandigarh",
    buyerChecks: [
      "Separate available services and current access from proposed or future infrastructure.",
      "Clarify possession, development, maintenance, construction, and transfer timelines in writing.",
      "For plots, verify demarcation, access, ownership or allotment, dues, approval context, and transfer process.",
      "Make sure the holding period and budget can tolerate a slower or changing development timeline.",
    ],
    comparePoints: [
      {
        heading: "Current livability",
        copy: "Check daily shopping, healthcare, school or work routes, road comfort, utilities, and the immediate surroundings at the time you expect to use them.",
      },
      {
        heading: "Plot or land decisions",
        copy: "Document clarity, demarcation, access, dues, and transfer conditions need professional review before a longer-horizon decision.",
      },
      {
        heading: "Future plans",
        copy: "Treat proposed infrastructure as a factor to verify, not a guaranteed outcome. Keep the purchase sensible even if timelines change.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "Dakshin Marg Extension, Kurali–Chandigarh Road & PR-4 Corridor",
        detail:
          "Seamless drive straight down Madhya Marg / Dakshin Marg into Chandigarh Sector 12 PGIMER (~12–15 min) and PR-7 ring-road connections toward Airport Road.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Corridor 1 Terminus: Paroul (New Chandigarh) to Sector 28 Panchkula",
        detail:
          "RITES Phase 1 DPR Corridor 1 (~32.2 km, ~26 stations) starts at Paroul (21-hectare proposed depot), crossing Sarangpur, PGIMER, Panjab University, Sector 17, and Panchkula Sec 28.",
      },
      {
        category: "Schools & Universities",
        title: "Oakridge International (New Chandigarh) & Panjab University",
        detail:
          "Home to Oakridge International School (IB/Cambridge) and adjacent to Chandigarh's Panjab University & PEC Sector 12–14 higher-education catchment.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Homi Bhabha Cancer Hospital (MediCity) & PGIMER Chandigarh",
        detail:
          "Houses the commissioned Tata Memorial Homi Bhabha Cancer Hospital & Research Centre inside MediCity Mullanpur and connects rapidly to PGIMER Chandigarh.",
      },
    ],
    quickLinks: [
      {
        label: "Eco City 4 Kansal, Expo City & Banur–Tepla Brief",
        href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
      },
      {
        label: "Eco City 3 land pooling forms and options",
        href: "/blog/gmada-eco-city-3-land-pooling-new-chandigarh",
      },
      {
        label: "New Chandigarh Eco City 1–4 Rates & PDF Guide",
        href: "/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide",
      },
      {
        label: "New Chandigarh & MediCity Layout PDFs",
        href: "/master-plans",
      },
      {
        label: "Sub-Tehsil Majri Collector Duty Calculator",
        href: "/tools/stamp-duty-calculator",
      },
    ],
    detailSections: [
      {
        heading: "Choose the correct Eco City layout",
        paragraphs: [
          "Start with the project and phase on the allotment letter. Open the matching Eco City 1, Eco City 2 or extension drawing and find a nearby numbered junction. Note the drawing revision so you can ask for a newer version if the site differs.",
          "For an Eco City 3 offer, ask whether the seller holds a filing receipt, an entitlement letter or a specific allotment. A plotted street shown on an earlier phase plan cannot locate a site in a different scheme.",
        ],
      },
      {
        heading: "Test the Mullanpur approach at two times",
        paragraphs: [
          "Choose one weekday destination, such as a workplace or a hospital appointment in Chandigarh. Time the outward and return journey from the plot or society gate. Repeat the final stretch after dark to check signage, crossings and street lights.",
          "If a site is described by its proximity to the cricket stadium, check the ordinary approach as well as any diversions on an event day. Ask a resident how visitors and deliveries reach the street at those times.",
        ],
      },
      {
        heading: "Check whether a plot fits your construction date",
        paragraphs: [
          "Ask when physical possession was offered and whether the boundaries have been marked. Walk the length of the site and check the level against the adjoining road. Ask the authority or service provider what is required for a water and electricity connection.",
          "For a household moving within a year, compare a completed resale on an occupied street with the full timetable for a fresh build. Include design time, approvals, utility work, interior finishes and the cost of staying elsewhere.",
        ],
      },
      {
        heading: "A longer-horizon decision needs present-day clarity",
        paragraphs: [
          "New Chandigarh may interest buyers looking at a developing belt, larger homes, plots, or longer-term residential decisions. The right approach is balanced: understand the future vision, but also check what is available today in terms of access, services, occupancy, utilities, construction, and daily convenience.",
          "This is especially important for buyers planning self-use. A future possibility may be relevant to the decision, but the property still needs to work with the buyer's commute, family routine, budget, and tolerance for a changing development timeline.",
        ],
      },
      {
        heading: "Plot and home checks",
        paragraphs: [
          "For plots, clarify demarcation, access, ownership or allotment, dues, development and approval context where applicable, transfer conditions, and the cost of future construction. For homes, inspect the actual building, approach road, utilities, parking, maintenance, surrounding activity, and possession or handover position.",
          "Keep proposed infrastructure in a separate note from confirmed facilities. Ask what source supports each important statement and use appropriate official or professional verification before treating it as part of the purchase decision.",
        ],
      },
      {
        heading: "How to compare a New Chandigarh option",
        paragraphs: [
          "Write down the holding period, purpose, budget after all charges, and the minimum level of present-day convenience required. Then compare the exact property with another option on access, paperwork, condition, complete cost, and exit flexibility. The goal is a decision that remains sensible even if a future timeline changes.",
        ],
        bullets: [
          "Visit the property and surrounding roads instead of relying only on a brochure or pin.",
          "Ask for written clarity on possession, development, maintenance, and transfer timelines.",
          "Check whether the property can support the intended use within the planned budget.",
          "Use a qualified legal professional before payment or a binding agreement.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA New Chandigarh overview",
        href: "https://gmada.gov.in/en/about-chandigarh",
      },
      {
        label: "GMADA New Chandigarh development plans",
        href: "https://www.gmada.gov.in/en/development-plans",
      },
      {
        label: "Punjab RERA project search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "How can I check a plot described as near MediCity?",
        answer:
          "Ask for the scheme, street, site number and usable approach. Locate the actual gate of the facility you mean to visit and drive there from the property. A boundary on a plan may be far from a public entrance.",
      },
      {
        question: "What should a family check when several owners share acquired land?",
        answer:
          "Match each recorded share to the area covered by the award. Ask the Land Acquisition Collector how joint interests are treated for that file before applying a plot option table.",
      },
      {
        question: "Is New Chandigarh suitable for immediate self-use?",
        answer:
          "That depends on the exact pocket and the buyer's routine. Check current access, daily services, property readiness, and commute before deciding whether the location works today.",
      },
      {
        question: "What is important in a New Chandigarh plot purchase?",
        answer:
          "Review ownership or allotment, demarcation, access, dues, development and approval context where applicable, transfer terms, and complete costs with a qualified professional before payment.",
      },
    ],
  },
  {
    slug: "aerotropolis-mohali",
    title: "Aerotropolis Mohali property guide",
    shortTitle: "Aerotropolis",
    metaTitle: "Aerotropolis Mohali Guide to LOIs & Plots",
    metaDescription:
      "Compare Aerotropolis pockets, letters of intent and numbered plots. Check transfer records and distinguish Pocket H from Aerocity Block H.",
    image: "/images/aerotropolis-mohali-hero.jpg",
    imageAlt: "Aerial view of GMADA Aerotropolis planned sectors and expressway approach near Mohali International Airport",
    mapImage: "/images/gmada-aerotropolis-master-plan-preview.jpg",
    copy: "Trace an LOI, distinguish Pocket H from Aerocity Block H and check whether a specific site has been allotted.",
    intro:
      "For an Aerotropolis enquiry, start with the latest letter issued for the property. A village acquisition notice, a pooling entitlement and an allotment for a numbered site each tell you something different about what is being offered.",
    localContext:
      "Separate developed Aerocity blocks (Blocks A–J) from Aerotropolis land-pooling pockets (Pockets A–D closest to Airport Road; Pockets E–I extending toward Banur). Always check the exact pocket tender status and Hadbast tehsil schedule before comparing per sq yd rates.",
    mapQuery: "GMADA Aerotropolis Mohali Punjab",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=GMADA%20Aerotropolis%20Mohali%20Punjab",
    buyerChecks: [
      "Identify the exact pocket letter (Pockets A–I—official layouts do not define a 'Pocket Z') and whether the asset is an LOI or numbered plot allotment.",
      "Verify landowner land-pooling award, court/litigation clearance, and transfer permission eligibility via PUDA / GMADA citizen e-services.",
      "Download the relevant Tehsil (Mohali / Dera Bassi / Banur) Collector Rate PDF for the underlying village Hadbast on sasnagar.nic.in.",
      "Confirm actual paved sector road connectivity rather than assuming handover timelines from unverified social posts.",
    ],
    comparePoints: [
      {
        heading: "Pockets A–D (Airport Proximity)",
        copy: "Try the approach from Aerocity Blocks I and J at peak hours. Ask which stretches are open to through traffic and check the return route.",
      },
      {
        heading: "Pockets E–I (Zirakpur–Banur Expansion)",
        copy: "Longer-horizon sectors stretching down the Zirakpur–Banur highway; evaluate road tenders, utility progress, and holding patience carefully.",
      },
      {
        heading: "LOI vs Numbered Allotment",
        copy: "LOI transactions require heightened title, GPA/assignment, and GMADA endorsement checks compared to numbered freehold conveyance plots in Aerocity.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "Zirakpur–Banur Expressway (NH-205A Link), PR-7 & IXC Airport",
        detail:
          "Spans both sides of Zirakpur–Banur Road adjacent to PR-7 Airport Expressway, placing Pockets A–D within roughly 7–15 minutes of Chandigarh International Airport.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Feeder Reach to Proposed Airport & Zirakpur ISBT Hubs",
        detail:
          "RITES Phase 1 DPR Corridor 2 plans rapid transit access to Chandigarh Airport & Zirakpur ISBT (~planning/cabinet approval stage; zero physical civil construction yet).",
      },
      {
        category: "Schools & Universities",
        title: "Plaksha University, Amity, IISER & Manav Mangal Corridors",
        detail:
          "Draws direct commuter connectivity to Plaksha University (IT City Sec 101A), IISER Sec 81, and CBSE schools across Aerocity and Zirakpur.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Amcare Zirakpur, Fortis Mohali & Sohana Hospital",
        detail:
          "Accessible to Amcare Super Speciality Hospital (Zirakpur PR-7), Fortis Mohali (Sec 62 via Airport Road), and GMCH regional routes.",
      },
    ],
    quickLinks: [
      {
        label: "Expo City Dharamgarh, Banur–Tepla & Sector 101 Brief",
        href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
      },
      {
        label: "Pocket H documents and a worked price comparison",
        href: "/blog/aerotropolis-block-h-loi-price-check",
      },
      {
        label: "Land pooling and LOIs in Pockets A–D",
        href: "/blog/gmada-aerotropolis-mohali-pockets-a-d-land-pooling-investment-guide",
      },
      {
        label: "Dec 2026 Pocket-A 62A SIA & Dharamgarh Hearings Update",
        href: "/blog/mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide",
      },
      {
        label: "Open Aerotropolis Master Plan Map (PDF)",
        href: "/master-plans",
      },
      {
        label: "Compare Aerocity vs IT City vs Aerotropolis",
        href: "/blog/is-aerocity-mohali-good-investment-2027-guide",
      },
      {
        label: "Calculate Punjab Stamp Duty & GMADA Transfer Fee",
        href: "/tools/stamp-duty-calculator",
      },
      {
        label: "Explore Neighboring Aerocity Guide",
        href: "/areas/aerocity-mohali",
      },
    ],
    detailSections: [
      {
        heading: "Identify the pocket and the original parcel",
        paragraphs: [
          "Ask for the full project name, revenue village, award reference and the latest letter in the holder’s name. For a Pocket H enquiry, the Bakarpur acquisition notice gives project context. You still need a document connecting the holder to the specific right on offer.",
          "If someone sends an Aerocity Block H layout to support an Aerotropolis quote, ask for the matching scheme document. Both names can appear in an airport-side property search, but they refer to different records.",
        ],
      },
      {
        heading: "Read the entitlement one component at a time",
        paragraphs: [
          "Write down each residential area, any commercial share and any portion the holder intends to retain. Ask the estate office whether the proposed portion can be transferred separately and how the change would appear on the official record.",
          "Make a timeline of the original letter, later endorsements and any changes in ownership. If a relative or representative is handling the file, ask a lawyer to verify their authority and check for missing signatures or competing claims.",
        ],
      },
      {
        heading: "Evaluate a site visit before and after numbering",
        paragraphs: [
          "For a file without a number, a visit can show the surrounding roads, farmland and current works. Label photographs with the location and date. A roadside marker or a pin sent by a broker cannot assign a specific corner to the file.",
          "Once a number appears, match it to the current approved layout, then request the possession and boundary records. Walk the proposed access with the plan and record where the surfaced road, drains and utility connections actually end.",
        ],
      },
      {
        heading: "Understanding Aerotropolis Pockets A–I & LOI Trading",
        paragraphs: [
          "Unlike fully inhabited sectors inside Aerocity (Blocks A–J), GMADA's ~5,500-acre Aerotropolis township is being rolled out across numbered Pockets A through I along the Zirakpur–Banur expressway. Early land-pooling participants receive Letters of Intent (LOIs) for standard plot sizes (typically 100 to 500 sq yd) prior to draw-of-lots plot numbering.",
          "Ask for the latest letter showing the pocket, entitlement size and draw status. If the seller quotes a plot number, find that number on the allotment letter and match it to the layout before comparing the price.",
        ],
      },
      {
        heading: "Collector Rates, Hadbast Verification & Stamp Duty Timing",
        paragraphs: [
          "Because Aerotropolis spans acquired rural revenue estates bridging Tehsil Mohali, Dera Bassi/Zirakpur, and Banur, always verify the exact village Hadbast Collector Rate schedule published on sasnagar.nic.in rather than guessing uniform urban circle rates.",
          "Ask the estate office which transfer permissions and dues apply at the current stage. Have the local registration office confirm the stamp duty and registration fee for the proposed document before budgeting for it.",
        ],
      },
      {
        heading: "How to Visit Aerotropolis Safely Before Paying a Token",
        paragraphs: [
          "Insist on physical demarcation reference against GMADA's official Aerotropolis master layout plan (available on our Master Plans Hub), confirm whether civic infrastructure contracts (stormwater, sewerage, 200-ft dividing roads) have active site tenders in that specific pocket, and obtain independent advocate review of the land-pooling trail.",
        ],
        bullets: [
          "Cross-check original GMADA LOI / Allotment ID directly on puda.gov.in.",
          "Inspect both Pocket A–D airport frontage roads and Pocket E–I approaches in person.",
          "Check ongoing court stays or acquisition litigation status before any earnest deposit.",
          "Budget holding period realistically for developing GMADA land-pooling belts.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA ongoing projects & Aerotropolis updates",
        href: "https://www.gmada.gov.in/en/ongoing-projects",
      },
      {
        label: "PUDA / GMADA citizen e-Property portal",
        href: "https://puda.gov.in/",
      },
      {
        label: "SAS Nagar Collector Rate notifications (Mohali / Banur / Dera Bassi)",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "Punjab RERA public project registry",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "Can a tender establish a possession date?",
        answer:
          "A tender describes work an authority intends to procure. Ask for the applicable completion and possession records for the offered site before using a handover date in your plans.",
      },
      {
        question: "How do I compare two LOI quotes?",
        answer:
          "Compare the same project stage, residential area, commercial rights and transfer conditions. Write down the seller’s price and any outstanding authority balance separately. Leave any unconfirmed charge open.",
      },
      {
        question: "How many pockets exist in GMADA Aerotropolis Mohali?",
        answer:
          "Official GMADA Aerotropolis master-plan pockets span Pockets A through I along the Zirakpur–Banur road corridor (with Pockets A–D situated closest to existing Aerocity and Airport Road, and Pockets E–I expanding southward).",
      },
      {
        question: "Are GMADA Aerotropolis LOIs safe for resale buyers?",
        answer:
          "Genuine GMADA Letters of Intent can be verified via official PUDA/GMADA records (puda.gov.in), provided you confirm an unbroken assignment trail, zero pending dues or litigation caveats, and clear transfer permission rules through a property advocate prior to token payment.",
      },
    ],
  },
  {
    slug: "sectors-88-89-mohali",
    title: "Mohali Sectors 88 and 89 property guide",
    shortTitle: "Sectors 88–89",
    metaTitle: "Mohali Sectors 88 & 89 Guide to Flats & Plots",
    metaDescription:
      "Open the Sectors 88 and 89 layout plan in Mohali. Compare an apartment with a plot and check access, space, parking and upkeep on site.",
    image: "/images/gmada-sector-88-89-mohali-hero.jpg",
    imageAlt: "Residential towers and avenues across GMADA Sectors 88 and 89 Mohali",
    mapImage: "/images/gmada-sector-88-89-layout-map-preview.jpg",
    copy: "Compare a Sector 88 apartment, an independent floor and a Sector 89 plot with a focus on space, access and upkeep.",
    intro:
      "In Sectors 88 and 89, a society apartment, an independent floor and a numbered plot can share a commute while demanding very different amounts of time and upkeep. Use the sector layout to identify the block, then compare what you can use from day one.",
    localContext:
      "Compare GMADA residential plot dimensions (typically 100 to 500 sq yd) and Builder Floors against established gated towers such as Purab Premium Apartments and Hero Homes Sector 88—inspecting RERA/OC validity, society dues, and GMADA NDC status.",
    mapQuery: "Sector 88 89 Mohali Punjab",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sector%2088%2089%20Mohali%20Punjab",
    buyerChecks: [
      "Verify whether the unit falls under GMADA Sector 88/89 residential allotment (check UPN NDC on puda.gov.in) or a private group-housing society.",
      "Compare agreed deal value against Tehsil Mohali's ₹55,000/sq yd residential collector rate (Sectors 85–89) to avoid Section 47-A surcharges.",
      "Check Purab Premium / Hero Homes society maintenance, parking deeds, and tower Occupancy Certificates before token.",
      "For Stilt + 3/4 builder floors, confirm sanctioned building drawing compliance & Conveyance Deed UDS clause.",
    ],
    comparePoints: [
      {
        heading: "GMADA Sector 88–89 Plots & Floors",
        copy: "Central urban sector status with ₹55,000/sq yd collector baseline, broad sector dividing roads, and strong institutional catchment near DAC Sector 76.",
      },
      {
        heading: "Gated Society Living (Purab & Hero Homes)",
        copy: "Ready families-occupied high-rises yielding strong corporate and judicial-district rental liquidity; inspect tower-level CAM and club charges.",
      },
      {
        heading: "Commercial SCO & Neighborhood Retail",
        copy: "Serving growing high-rise occupancy around Sector 88–89 hubs; prioritize front parking, clear lease/ownership deeds, and permitted trade norms.",
      },
    ],
    corridorAccess: [
      {
        category: "Highways & Airport",
        title: "PR-7 Link, Landran–Banur / Lakhnaur Road & Sec 76–80 Junction",
        detail:
          "Quick 3–8 minute connectivity to Sector 76 District Administrative Complex, Judicial Courts, Airport Road, and IT City industrial/corporate parks.",
      },
      {
        category: "Proposed Metro Corridor (RITES DPR)",
        title: "Direct Feeder Distance to Proposed Mohali ISBT Metro Hub",
        detail:
          "Lies within straightforward commute range of the RITES DPR Corridor 2 spine passing through Mohali ISBT toward Airport Road & Zirakpur (planning stage).",
      },
      {
        category: "Schools & Universities",
        title: "Manav Mangal Smart School Sec 88, Oakridge & YPS Access",
        detail:
          "Immediate access to Manav Mangal Smart School (Sector 88 / 64), Amity & IISER routes, and established CBSE schools in Sectors 67–71.",
      },
      {
        category: "Hospitals & Healthcare",
        title: "Sohana Hospital (Sec 77), Fortis Mohali & Max Hospital",
        detail:
          "Minutes from Sohana Multi-Specialty Hospital (Sector 77), Fortis Hospital (Sector 62), and Grecian Hospital along major wide-lane sector avenues.",
      },
    ],
    quickLinks: [
      {
        label: "Compare project phases on Punjab RERA",
        href: "/blog/punjab-rera-project-search-mohali",
      },
      {
        label: "Sector 88–89 Layout Map PDF & Purab Rates Guide",
        href: "/blog/gmada-sector-88-89-mohali-layout-map-pdf-purab-premium-plot-rates-guide",
      },
      {
        label: "Open Sector 88–89 Layout PDF on Master Plans Hub",
        href: "/master-plans",
      },
      {
        label: "Hero Homes Sector 88 & Luxury Airport Rd Guide",
        href: "/blog/luxury-apartments-airport-road-mohali-marbella-homeland-falcon-hero-homes",
      },
      {
        label: "Mohali Collector Rate & Property Tax Calculator",
        href: "/tools/stamp-duty-calculator",
      },
    ],
    detailSections: [
      {
        heading: "Locate a Sector 89 plot by number",
        paragraphs: [
          "Open the sector numbering plan and find the block before the plot. Record the nearest junction and numbers on either side. Check the drawing against the allotment letter, particularly if an older sketch shows a different road or green strip.",
          "On site, compare the frontage with adjacent plots and check whether a utility cabinet or drain crosses the proposed driveway. For a corner site, ask an architect how the applicable building controls affect access and the layout you want.",
        ],
      },
      {
        heading: "Check a Sector 88 apartment at tower level",
        paragraphs: [
          "When comparing a flat in Purab Premium or another society, note the tower, floor, entrance gate and parking level. Try the route from the bay to the flat while carrying a bag. Check how an older visitor would manage the same journey.",
          "Ask the society for current monthly charges, approved special expenses and any outstanding balance against the unit. Compare the private flat with shared spaces such as the lift lobby, common terrace and service corridors.",
        ],
      },
      {
        heading: "Compare an independent floor with a society flat",
        paragraphs: [
          "For an independent floor, check the staircase, lift, water tank, roof access and parking arrangement against the proposed agreement. Ask how repair costs are divided if the owners disagree about a shared expense.",
          "For the society alternative, compare carpet area and recurring charges. Time the trip to Sector 76 or Sohana from both entrances during the same working period, including time inside the complex.",
        ],
      },
      {
        heading: "Why Sectors 88 & 89 command central Mohali urban demand",
        paragraphs: [
          "Positioned immediately beside Sectors 76–80 and the Judicial Courts / District Administrative Complex, Sectors 88 and 89 bridge established Mohali municipal infrastructure with spacious modern sector layouts. Families favor the short commute to Fortis, Sohana Hospital, Manav Mangal Smart School, and Sector 68–70 commercial markets.",
          "Under DC Order No. 1550, GMADA Sectors 85–89 share Mohali's urban plot collector baseline of ₹55,000/sq yd, confirming their established residential urban estate tier.",
        ],
      },
      {
        heading: "Comparing plots, builder floors & societies in Sectors 88–89",
        paragraphs: [
          "Buyers can evaluate GMADA allotted plots/kothis, Stilt+3 independent floors (checking Builder Floor Undivided Share under the Punjab Apartment Ownership Act, 1995), or gated apartments like GMADA Purab Premium Apartments and Hero Homes Sector 88.",
          "Each format carries distinct transfer processes—GMADA e-Property NDC & Conveyance Deed for plots vs society allotment/RERA/Sub-Registrar registry trails for group housing.",
        ],
      },
      {
        heading: "Due-diligence steps for Sector 88–89 buyers",
        paragraphs: [
          "Download the official GMADA Sectors 88–89 Master Layout Map PDF on our Master Plans Hub to inspect exact plot numbers and green belt alignments before visiting, and verify zero unpaid non-construction extension fees via puda.gov.in.",
        ],
        bullets: [
          "Verify GMADA UPN No Dues Certificate (NDC) for allotted sector plots.",
          "Cross-check Purab Premium / Hero Homes floor plan & OC compliance.",
          "Compute Punjab Stamp Duty (5%–7%) + ₹2L-capped Registration Fee beforehand.",
          "Obtain independent title and Section 47-A review before paying earnest money.",
        ],
      },
    ],
    sourceLinks: [
      {
        label: "GMADA Sector 88–89 zoning & layout plans",
        href: "https://gmada.gov.in/en/information/zoning-layout-plans",
      },
      {
        label: "PUDA / GMADA Citizen e-Property Services",
        href: "https://puda.gov.in/",
      },
      {
        label: "DC S.A.S. Nagar Collector Rates Schedule",
        href: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
      },
      {
        label: "Punjab RERA Public Project Search",
        href: "https://rera.punjab.gov.in/reraindex/PublicView/ProjectInfo",
      },
    ],
    faqs: [
      {
        question: "How should I compare plots with different road widths?",
        answer:
          "Use the same plot size and ownership stage. Check the road width on the approved drawing and look at actual access, parked vehicles, traffic noise and usable entry space before adding a premium.",
      },
      {
        question: "Which records matter for a resale flat in a phased project?",
        answer:
          "Match the tower to the applicable registration, approved drawing and occupation record. Request the seller’s ownership chain, current society statement and any mortgage release separately.",
      },
      {
        question: "What is the official 2026 residential collector rate in Sectors 88 and 89 Mohali?",
        answer:
          "Under DC S.A.S. Nagar Order No. 1550 (applicable in 2026), Sectors 85–89 fall in Tehsil Mohali's primary urban residential slab at ₹55,000 per sq yd for residential plots (group housing flats apply separate covered-area schedules).",
      },
      {
        question: "Are Sectors 88 and 89 good for self-use or long-term rental income?",
        answer:
          "Proximity to the District Courts, DAC Sector 76, Sohana & Fortis Hospitals, Manav Mangal Smart School, and Airport Road supports steady corporate, judicial, and family occupancy across Purab Premium, Hero Homes, and independent floors—subject to unit-specific verification.",
      },
    ],
  },
];

export const featuredAreas = areaGuides;
