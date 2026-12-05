import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MasterPlansExplorer } from "@/components/MasterPlansExplorer";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { masterPlans } from "@/data/masterPlans";
import { contact } from "@/data/site";
import {
  absoluteUrl,
  coreSeoKeywords,
  discoverRobotsMetadata,
  rssFeedAlternateTypes,
} from "@/data/seo";

export const metadata: Metadata = {
  title:
    "Mohali & New Chandigarh Official GMADA Master Plans & Layout Maps (9 PDFs)",
  description:
    "Download 9 official GMADA & Town Planning layout-cum-numbering PDF maps for Mohali and New Chandigarh: Eco City 1, Eco City 2 (Sec 11), Eco City 2 Ext (Sec 8), MediCity, New Chandigarh 2031, Aerocity, IT City, Sectors 88–89 & S.A.S. Nagar Master Plan.",
  alternates: {
    canonical: "/master-plans",
    types: rssFeedAlternateTypes,
  },
  robots: discoverRobotsMetadata,
  keywords: [
    ...coreSeoKeywords,
    "Mohali master plan PDF download",
    "GMADA layout map PDF",
    "New Chandigarh master plan 2031 PDF",
    "Eco City 1 layout map PDF",
    "Eco City 2 Sector 11 map PDF",
    "Eco City 2 Extension Sector 8 map",
    "Aerocity Mohali block map PDF",
    "IT City 82A 83A 101A layout PDF",
    "Sector 88 89 Mohali map PDF",
    "MediCity New Chandigarh layout plan",
  ],
  openGraph: {
    title:
      "Mohali & New Chandigarh Official GMADA Master Plans Hub (9 PDFs) | Vedang Properties",
    description:
      "Browse, preview, and download all 9 verified GMADA layout and zonal plans across New Chandigarh, Aerocity, IT City, Sectors 88–89, and S.A.S. Nagar.",
    url: "/master-plans",
    images: [
      {
        url: absoluteUrl("/images/mohali-master-plans-hub-hero.jpg"),
        alt: "Official GMADA Master Plans and Sector Layout Maps Hub by Vedang Properties",
      },
    ],
  },
};

export default function MasterPlansPage() {
  const pageUrl = absoluteUrl("/master-plans");
  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Hello Vedang Properties, I downloaded a GMADA layout map from your Master Plans hub and want to verify a specific plot number.",
  )}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: "Mohali & New Chandigarh Official GMADA Master Plans Hub",
        description:
          "Verified library of 9 official GMADA and Department of Town & Country Planning (Punjab) layout-cum-numbering and zonal master plan PDFs curated by Vedang Properties.",
        url: pageUrl,
        inLanguage: "en-IN",
        publisher: {
          "@type": "Organization",
          name: "Vedang Properties",
          url: absoluteUrl("/"),
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: masterPlans.length,
          itemListElement: masterPlans.map((plan, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: plan.title,
            url: absoluteUrl(plan.pdfUrl),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Master Plans & Maps",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which official GMADA & New Chandigarh maps are included in the 9-map hub?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The hub includes verified D.T.P. S.A.S. Nagar PDFs for New Chandigarh Master Plan 2031 (2252/15), Eco City Phase 1 (2152/13), Eco City Phase 2 Sector 11 (2289/17), Eco City Phase 2 Extension Sector 8 (2290/17), MediCity Phase 1 & 2 (2268/16), GMADA Aerocity Blocks A–J (2254/17), IT City 82A/83A/101A (2315/18), Sectors 88 & 89 (2319/18), and S.A.S. Nagar Revised Zonal Plan (2280/16).",
            },
          },
          {
            "@type": "Question",
            name: "How should buyers read a GMADA Layout-cum-Numbering PDF before paying bayana?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Match your plot number and block against the official block-wise plot table on the drawing legend, check adjoining road width (40', 60', 80', 100', or 150'/200' corridor), verify whether green belts, high-tension utility buffers, village abadi, or PLPA boundaries touch the plot, and obtain a fresh PUDA/GMADA No Dues Certificate (NDC).",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#f7f3e8] text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader variant="dark" />

      <section className="bg-[#10383a] py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#d6a74e]">
              Official GMADA &amp; D.T.P. Blueprint Directory
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
              Mohali &amp; New Chandigarh Master Plans &amp; Layout Map PDFs
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 md:text-lg">
              Download 9 official GMADA and Department of Town &amp; Country Planning
              layout-cum-numbering drawings with block plot numbers, road widths,
              PLPA buffers, and sector companion guides.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/blog/new-chandigarh-eco-city-1-2-3-4-layout-map-pdf-rates-guide"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#d6a74e] px-5 text-xs font-bold uppercase tracking-wider text-[#10383a] transition hover:bg-[#e0b862]"
              >
                New Chandigarh &amp; Eco City 1–4 Guide →
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-white/25 px-5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
              >
                Verify a Plot Number on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15 shadow-2xl">
            <Image
              src="/images/mohali-master-plans-hub-hero.jpg"
              alt="Official GMADA Master Plans and Sector Maps Library curated by Vedang Properties"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Summary Strip */}
      <section className="border-b border-black/10 bg-white py-5">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 text-center sm:grid-cols-4 md:px-8">
          <div className="rounded-lg bg-[#faf8f2] px-3 py-3">
            <p className="text-2xl font-bold text-[#10383a]">9</p>
            <p className="text-xs font-semibold text-slate-600">
              Official GMADA &amp; Zonal PDFs
            </p>
          </div>
          <div className="rounded-lg bg-[#faf8f2] px-3 py-3">
            <p className="text-2xl font-bold text-[#10383a]">16,192+</p>
            <p className="text-xs font-semibold text-slate-600">
              Mapped Numbered Residential Plots
            </p>
          </div>
          <div className="rounded-lg bg-[#faf8f2] px-3 py-3">
            <p className="text-2xl font-bold text-[#10383a]">5</p>
            <p className="text-xs font-semibold text-slate-600">
              New Chandigarh &amp; Eco City Maps
            </p>
          </div>
          <div className="rounded-lg bg-[#faf8f2] px-3 py-3">
            <p className="text-2xl font-bold text-[#10383a]">100%</p>
            <p className="text-xs font-semibold text-slate-600">
              Free Direct Vector &amp; High-Res PDFs
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MasterPlansExplorer plans={masterPlans} />
        </div>
      </section>

      {/* On-Ground Due Diligence Bar */}
      <section className="border-t border-black/10 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#b85f45]">
              Before You Pay Bayana (Token Money)
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#10383a] md:text-3xl">
              Four things to verify alongside every GMADA layout map
            </h2>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10383a]" />
                <span>
                  <strong className="text-[#10383a]">Check Latest Amendments on gmada.gov.in:</strong>{" "}
                  Verify if any revised pocket drawing, litigation patch, or 66kV/HT utility buffer applies after the base approval date.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10383a]" />
                <span>
                  <strong className="text-[#10383a]">Confirm PLPA &amp; Forest Clearance Status:</strong>{" "}
                  Across New Chandigarh and Shivalik fringe pockets, verify Khasra numbers are clear of Punjab Land Preservation Act (PLPA) restrictions.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10383a]" />
                <span>
                  <strong className="text-[#10383a]">Cross-Check District Collector Floor:</strong>{" "}
                  Mohali Urban Sectors (Aerocity, IT City 82A, Sec 88–89) carry ₹55,000/sq yd while New Chandigarh Eco City 1 &amp; 2 carry ₹60,000/sq yd collector floors.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10383a]" />
                <span>
                  <strong className="text-[#10383a]">Verify PUDA/GMADA No Dues Certificate (NDC):</strong>{" "}
                  Confirm zero pending non-construction fees, extension charges, or installment balance before signing an Agreement to Sell.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border-2 border-[#d6a74e]/40 bg-gradient-to-br from-[#10383a] to-[#0a2426] p-6 text-white shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#d6a74e]">
              Vedang Properties Advisory Desk
            </p>
            <h3 className="mt-2 text-2xl font-semibold">
              Need Plot Demarcation or Map Verification?
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Send your sector, block, and plot number or LOI file reference. We cross-verify physical orientation, road width, and transfer compliance from our Aerocity office.
            </p>
            <p className="mt-3 text-xs text-white/70">
              📍 {contact.addressFull}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-[#d6a74e] px-4 text-xs font-bold uppercase tracking-wider text-[#10383a] transition hover:bg-[#e0b862]"
              >
                WhatsApp Advisory
              </a>
              <Link
                href="/blog/mohali-collector-rate-2026-mc-mohali-online-property-tax-guide"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/25 px-4 text-xs font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Collector Rates 2026
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
