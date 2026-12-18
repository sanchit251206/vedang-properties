import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { areaGuides, type AreaGuide } from "@/data/areas";
import { plansForArea } from "@/data/masterPlans";
import { absoluteUrl, businessId, discoverRobotsMetadata, websiteId, websiteSocial } from "@/data/seo";

const title = "Mohali & Tricity Area Guides";
const description =
  "Compare eight Mohali and Tricity areas using layout plans, street maps, commute checks and questions to ask before visiting a flat, plot or shop.";

// Frame the drawing rather than the title block or legend on each plan sheet.
const planThumbnails: Record<string, { label: string; crop: string }> = {
  "aerocity-mohali": {
    label: "Aerocity · Blocks A–J",
    crop: "object-[50%_85%] origin-left scale-110",
  },
  "it-city-mohali": {
    label: "IT City · Sector layout",
    crop: "object-[50%_39%] origin-[20%_50%] scale-[1.65]",
  },
  "new-chandigarh": {
    label: "New Chandigarh · Land use",
    crop: "object-[50%_55%] scale-125",
  },
  "aerotropolis-mohali": {
    label: "Mohali master plan",
    crop: "object-[50%_78%] origin-left scale-110",
  },
  "sectors-88-89-mohali": {
    label: "Sectors 88–89 · Layout",
    crop: "origin-[74%_50%] scale-[1.45]",
  },
};

function AreaThumbnail({ area, first }: { area: AreaGuide; first: boolean }) {
  const thumbnail = planThumbnails[area.slug];
  const plan = thumbnail && plansForArea(area.slug)[0];

  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-black/10 bg-[#e6e8e3]">
      <Image
        src={plan?.previewImage ?? area.mapImage}
        alt={plan ? plan.previewAlt : `Location map of ${area.mapQuery}`}
        fill
        preload={first}
        unoptimized={!plan}
        className={plan ? `object-cover ${thumbnail.crop}` : "object-contain"}
        sizes="(min-width:1280px) 580px, (min-width:1024px) 64vw, (min-width:640px) 96vw, 160vw"
      />
      {plan && (
        <span
          aria-hidden="true"
          className={`absolute left-2 rounded-md bg-[#10383a]/95 px-2 py-1 text-xs font-medium text-white ${
            area.slug === "aerocity-mohali" ? "bottom-2" : "top-2"
          }`}
        >
          {thumbnail.label}
        </span>
      )}
    </div>
  );
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/areas" },
  robots: discoverRobotsMetadata,
  ...websiteSocial(
    "/areas",
    title,
    description,
    "/images/vedang-properties-areas-we-serve-landscape.webp",
    "Areas covered by Vedang Properties in Mohali and the Tricity",
  ),
};

export default function AreaDirectory() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/areas#collection"),
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": businessId },
    url: absoluteUrl("/areas"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: areaGuides.length,
      itemListElement: areaGuides.map((area, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: area.shortTitle,
        description: area.copy,
        image: absoluteUrl(plansForArea(area.slug)[0]?.previewImage ?? area.mapImage),
        url: absoluteUrl("/areas/" + area.slug),
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#f7f3e8] text-[#10383a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader variant="teal" />
      <section className="bg-[#10383a] text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#edc576]">Area guides</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Explore Mohali and the Tricity
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/90">
            Start with the neighbourhoods on your shortlist. Each guide includes a local map, routes to
            try and questions to ask at the property.
          </p>
        </div>
      </section>
      <nav
        aria-label="Locality guides"
        className="mx-auto grid max-w-7xl gap-5 px-5 py-9 sm:grid-cols-2 md:px-8 lg:grid-cols-3 xl:grid-cols-4"
      >
        {areaGuides.map((area, index) => (
          <Link
            key={area.slug}
            href={"/areas/" + area.slug}
            className="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <AreaThumbnail area={area} first={index === 0} />
            <div className="flex grow flex-col p-5">
              <h2 className="text-xl font-semibold">{area.shortTitle}</h2>
              <p className="mt-2 grow leading-7 text-slate-700">{area.copy}</p>
              <span className="mt-5 font-semibold text-clay group-hover:underline">
                Read area guide →
              </span>
            </div>
          </Link>
        ))}
      </nav>
      <div className="mx-auto max-w-7xl px-5 pb-12 md:px-8">
        <h2 className="mb-4 text-2xl font-semibold">Still choosing between areas?</h2>
        <div className="flex flex-wrap gap-3">
          {[
            [
              "Zirakpur vs Kharar",
              "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
            ],
            ["Aerocity vs Aerotropolis", "/blog/aerotropolis-block-h-loi-price-check"],
            ["Compare five localities", "/blog/aerocity-it-city-kharar-zirakpur-comparison"],
            ["View master plans", "/master-plans"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-[#10383a]/30 bg-white px-4 py-3 font-semibold hover:border-[#10383a]"
            >
              {label} →
            </Link>
          ))}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
