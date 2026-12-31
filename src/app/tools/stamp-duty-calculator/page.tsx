import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StampDutyCalculator } from "@/components/StampDutyCalculator";
import { calculateSaleFees, registrySources } from "@/data/propertyRegistry";
import { absoluteUrl, discoverRobotsMetadata, websiteSocial } from "@/data/seo";

export const metadata: Metadata = {
  title: "Punjab Stamp Duty and Registry Fee Calculator",
  description:
    "Estimate Punjab stamp duty, registration fees and property purchase TDS using your agreement price and stamp-duty value. Includes a GMADA transfer estimate.",
  robots: discoverRobotsMetadata,
  alternates: {
    canonical: "/tools/stamp-duty-calculator",
  },
  ...websiteSocial(
    "/tools/stamp-duty-calculator",
    "Punjab Stamp Duty and Registry Fee Calculator",
    "Estimate Punjab registry charges, property purchase TDS and GMADA transfer fees.",
    "/images/mohali-collector-rate-property-tax-hero.jpg",
    "Punjab property registration and collector rates",
  ),
};

const calculatorFaqs = [
  {
    q: "How does the calculator estimate the registration fee?",
    a: "For an ordinary sale deed it applies 1% to the valuation, with a ₹50 minimum and a ₹2 lakh cap. It estimates stamp duty and infrastructure charges separately. Use the official challan to confirm the charges for your deed.",
  },
  {
    q: "When does the calculator show property purchase TDS?",
    a: "For eligible purchases from a resident seller, TDS is 1% of the higher of the consideration and stamp-duty value if either reaches ₹50 lakh. For payments or credits from 1 April 2026, use Form 141, Schedule B.",
  },
  {
    q: "How does Section 47-A affect Punjab stamp duty calculation?",
    a: "Use the higher of the agreement price and applicable stamp-duty valuation when budgeting. The district collector publishes locality- and category-specific schedules. Use the assessed value where the schedule calls for adjustments.",
  },
  {
    q: "Is transfer between blood relatives exempt from Punjab stamp duty?",
    a: "Punjab provides remissions on eligible lifetime transfers between specified relatives or spouses. Ask the Sub-Registrar to confirm the deed type, proof of relationship, and which fees remain payable.",
  },
];

const formatInr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const comparisonRows = [5_000_000, 8_500_000, 15_000_000, 30_000_000].map((value) => {
  const female = calculateSaleFees(value, value, 0.03);
  const joint = calculateSaleFees(value, value, 0.04);
  const standard = calculateSaleFees(value, value, 0.05);
  return [value, female.total, joint.total, standard.total, standard.registrationFee]
    .map((amount) => formatInr.format(amount));
});

export default function StampDutyCalculatorPage() {
  const pageUrl = absoluteUrl("/tools/stamp-duty-calculator");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: "Punjab Stamp Duty and Registry Fee Calculator",
        url: pageUrl,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        description:
          "Estimate Punjab registry charges, GMADA transfer fees and property purchase TDS under Section 393.",
        provider: {
          "@type": "RealEstateAgent",
          name: "Vedang Properties",
          url: absoluteUrl("/"),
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
            name: "Guides & Tools",
            item: absoluteUrl("/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Stamp Duty Calculator",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#f2f5ee] text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader variant="dark" />

      <section className="border-b border-[#35645c] bg-[radial-gradient(ellipse_at_top_right,#2a5c4e,#10383a_65%)] pb-9 pt-6 text-white md:pb-12 md:pt-8">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/75 md:mb-8"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-white">
              Resource Hub
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f2d68c]" aria-current="page">Stamp Duty Calculator</span>
          </nav>

          <div className="grid items-center gap-7 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-12">
            <div className="border-t border-white/20 pt-5 md:pt-7">
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Punjab Stamp Duty and Registry Fee Calculator
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/80 md:text-lg">
                See a breakdown of sale deed fees and property purchase TDS, or work out the charges for a GMADA allotment transfer.
              </p>
              <div className="mt-5">
                <a href="#registry-calculator" className="inline-flex min-h-11 items-center rounded-xl bg-[#f2d68c] px-4 text-sm font-bold text-[#10383a] hover:bg-[#ffe5a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d68c]">
                  Use the calculator <span aria-hidden="true" className="ml-2">↓</span>
                </a>
              </div>
            </div>
            <div className="relative hidden aspect-[1.8] overflow-hidden rounded-3xl border border-white/20 shadow-lg md:block">
              <Image
                src="/images/mohali-collector-rate-property-tax-hero.jpg"
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 1280px) 510px, (min-width: 768px) 42vw, 1px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10383a]/35 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section id="registry-calculator" className="scroll-mt-24 bg-[linear-gradient(180deg,#e9eee5,transparent_250px)] py-7 md:py-10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <StampDutyCalculator />
        </div>
      </section>

      <section id="registry-examples" className="scroll-mt-24 border-t border-[#dce2da] bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <h2 className="mt-2 text-3xl font-semibold text-[#10383a]">
              Registry cost examples
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              The examples include the stamp duty, infrastructure charges, and capped registration
              fee used in the calculator. Confirm the final amount through{" "}
              <a
                href={registrySources.easyRegistry}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#10383a] underline"
              >
                Punjab Easy Registry
              </a>
              .
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-[#dce2da] shadow-sm" tabIndex={0} role="region" aria-label="Example registry costs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#10383a] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Valuation</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Sole female buyer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Joint male and female buyers</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Standard rate</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Registration fee included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dce2da] bg-white">
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="even:bg-[#f4f7f2] hover:bg-[#e8f1ec]">
                    {row.map((cell, idx) => (
                      <td
                        key={`${row[0]}-${idx}`}
                        className={`px-4 py-3 tabular-nums ${idx === 0 ? "font-bold text-[#10383a]" : "text-slate-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-11">
            <h2 className="text-2xl font-semibold tracking-tight text-[#10383a]">Common questions</h2>
            <div className="mt-4 grid items-start gap-3 md:grid-cols-2">
              {calculatorFaqs.map((faq) => (
                <details key={faq.q} className="group overflow-hidden rounded-2xl border border-[#dce2da] bg-[#f7f9f5]">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-[#10383a] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#28645a] [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-content-center rounded-full bg-[#e8f1ec] text-lg group-open:rotate-45">+</span>
                  </summary>
                  <p className="px-4 pb-4 text-sm leading-6 text-slate-700">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-[#10383a]/15 bg-[#edf3ef] p-6">
            <h2 className="text-xl font-bold text-[#10383a]">
              Related guides and official sources
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/blog/punjab-real-estate-laws-papra-rera-stamp-act-registry-guide"
                className="rounded-md bg-[#10383a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0c2b2d]"
              >
                Read Punjab Real Estate Laws (PAPRA, RERA, Sec 47-A) →
              </Link>
              <Link
                href="/blog/stamp-duty-and-property-registration-mohali-2026"
                className="rounded-md border border-[#10383a] bg-white px-4 py-2 text-xs font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
              >
                Full Easy Registry Step-by-Step Guide →
              </Link>
              <Link
                href="/blog/punjab-blood-relation-property-transfer-gift-deed-gmada-intkal-guide"
                className="rounded-md border border-[#10383a] bg-white px-4 py-2 text-xs font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
              >
                0% Blood-Relation Transfer &amp; Gift Deed Guide →
              </Link>
              <a
                href={registrySources.collectorRates}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#10383a] bg-white px-4 py-2 text-xs font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
              >
                Official SAS Nagar Collector PDFs ↗
              </a>
              <a href={registrySources.punjabFees} className="rounded-md border border-[#10383a] bg-white px-4 py-2 text-xs font-semibold text-[#10383a]">
                CAG report on Punjab registration charges
              </a>
              <a href={registrySources.propertyTds} className="rounded-md border border-[#10383a] bg-white px-4 py-2 text-xs font-semibold text-[#10383a]">
                Income Tax Department property TDS guidance
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
