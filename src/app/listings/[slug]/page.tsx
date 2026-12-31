import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListingCard } from "@/components/ListingCard";
import { ListingsFooter } from "@/components/ListingsFooter";
import { ListingsHeader } from "@/components/ListingsHeader";
import { MapFacade } from "@/components/MapFacade";
import { getListing, listings } from "@/data/listings";
import { contact } from "@/data/site";
import { absoluteUrl, businessId, discoverRobotsMetadata, websiteId, websiteSocial } from "@/data/seo";

type ListingPageProps = {
  params: Promise<{ slug: string }>;
};

const listingRelatedGuides: Record<string, { label: string; href: string }[]> = {
  "suman-marvellous-1745-sqft-3bhk": [
    {
      label: "Aero City Zirakpur vs GMADA Aerocity: 3 BHK Guide",
      href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
    },
    {
      label: "Check a Mohali / Zirakpur Project on Punjab RERA",
      href: "/blog/punjab-rera-project-search-mohali",
    },
  ],
  "atlantis-360-2325-sqft-flat": [
    {
      label: "Aero City Zirakpur vs GMADA Aerocity: 3 BHK Guide",
      href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
    },
    {
      label: "Zirakpur PR-7 & Kharar Sector 115 Buyer Guide",
      href: "/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide",
    },
  ],
  "dharamgarh-mohali-1-kanal-land": [
    {
      label: "Expo City Dharamgarh, Sector 101 & Eco City 4 Brief",
      href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
    },
    {
      label: "Dec 2026 Expressway & Aerotropolis SIA Hearing Schedule",
      href: "/blog/mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide",
    },
  ],
  "banur-tepla-road-5-5-bigha-plot": [
    {
      label: "Dera Bassi, Lalru & Banur–Tepla Warehousing Guide 2027",
      href: "/blog/dera-bassi-lalru-nh152-mohali-flats-plots-warehousing-collector-rate-guide",
    },
    {
      label: "Banur–Tepla Industrial Rates, Expo City & Eco City 4 Brief",
      href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
    },
    {
      label: "Dec 2026 Expressways, PR-9 Banur–Tepla & Land Acquisition",
      href: "/blog/mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide",
    },
  ],
  "mardapur-ghanaur-road-7-bigha-land": [
    {
      label: "Dera Bassi, Lalru & Banur–Tepla Warehousing Guide 2027",
      href: "/blog/dera-bassi-lalru-nh152-mohali-flats-plots-warehousing-collector-rate-guide",
    },
    {
      label: "Banur–Tepla, Rajpura IMC & Expo City Acquisition Brief",
      href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
    },
    {
      label: "Punjab Land Records & Registry Verification Guide",
      href: "/blog/verify-property-documents-mohali",
    },
  ],
  "it-city-sector-83-15000-sqft-commercial-lease": [
    {
      label: "IT City Sector 83 / 101 & Expo City Commercial Brief",
      href: "/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide",
    },
    {
      label: "GMADA IT City 82A, 83A & 101A Master Plan & Rates",
      href: "/blog/gmada-it-city-mohali-plot-rates-commercial-investment-guide",
    },
  ],
  "aerocity-e-block-300-sqyd-resale-plot": [
    {
      label: "Aero City Zirakpur vs GMADA Aerocity Mohali Comparison",
      href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
    },
    {
      label: "Aerotropolis Block H vs Aerocity Block H Price Check",
      href: "/blog/aerotropolis-block-h-loi-price-check",
    },
  ],
  "amellia-kothi-mohali-150-sqyd-resale-plot": [
    {
      label: "Buying a Plot in Mohali: Conveyance, NDC & Collector Checks",
      href: "/blog/buying-plot-mohali-shortlisting-checks",
    },
    {
      label: "Aero City Zirakpur vs GMADA Aerocity Mohali Comparison",
      href: "/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide",
    },
  ],
};

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({
  params,
}: ListingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);

  if (!listing) {
    return {};
  }

  const transactionText = listing.transaction.toLowerCase().includes("lease")
    ? "for Lease"
    : listing.transaction.toLowerCase().includes("rent")
    ? "for Rent"
    : listing.transaction.toLowerCase().includes("resale")
    ? "for Resale"
    : "for Sale";

  const rawTitle = `${listing.title} ${transactionText}`;
  const cleanTitle =
    rawTitle.length <= 49 ? rawTitle : `${listing.shortTitle} ${transactionText}`;

  const suffix = ` | ${listing.location} (${listing.price})`;
  const maxSummary = Math.max(70, 156 - suffix.length);
  const clippedSummary =
    listing.summary.length <= maxSummary
      ? listing.summary
      : `${listing.summary.slice(0, maxSummary - 1).replace(/\s+\S*$/, "")}…`;
  const seoDesc = `${clippedSummary}${suffix}`.slice(0, 158);

  return {
    title: cleanTitle,
    description: seoDesc,
    robots: discoverRobotsMetadata,
    alternates: { canonical: `/listings/${listing.slug}` },
    ...websiteSocial(
      `/listings/${listing.slug}`,
      cleanTitle,
      seoDesc,
      listing.image,
      listing.imageAlt,
    ),
  };
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { slug } = await params;
  const listing = getListing(slug);

  if (!listing) {
    notFound();
  }

  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hello Vedang Properties, I want to enquire about ${listing.shortTitle} in ${listing.location}.`,
  )}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    listing.mapQuery,
  )}`;
  const relatedListings = listings
    .filter((item) => item.slug !== listing.slug)
    .sort((a, b) => {
      const aScore =
        Number(a.category === listing.category) +
        Number(a.locality === listing.locality);
      const bScore =
        Number(b.category === listing.category) +
        Number(b.locality === listing.locality);
      return bScore - aScore;
    })
    .slice(0, 3);

  const listingUrl = absoluteUrl(`/listings/${listing.slug}`);
  const mainEntityNode = {
    "@type": listing.additionalSchemaType
      ? [listing.schemaType, listing.additionalSchemaType]
      : listing.schemaType,
    "@id": `${listingUrl}#property`,
    name: listing.title,
    description: listing.summary,
    url: listingUrl,
    image: absoluteUrl(listing.image),
    address: {
      "@type": "PostalAddress",
      addressLocality: listing.locality,
      addressRegion: "Punjab",
      addressCountry: "IN",
      streetAddress: listing.location,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: listing.geo.latitude,
      longitude: listing.geo.longitude,
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: listing.floorSizeValue,
      unitCode: listing.floorSizeUnitCode,
      unitText: listing.floorSizeText,
    },
    ...(listing.numberOfRooms ? { numberOfRooms: listing.numberOfRooms } : {}),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateListing",
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": businessId },
        "@id": `${listingUrl}#listing`,
        name: listing.title,
        description: listing.summary,
        url: listingUrl,
        image: absoluteUrl(listing.image),
        about: listing.category,
        mainEntity: mainEntityNode,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "INR",
            description: listing.priceNote || listing.price,
          },
          itemOffered: { "@id": `${listingUrl}#property` },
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
            name: "Listings",
            item: absoluteUrl("/listings"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: listing.title,
            item: listingUrl,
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
      <ListingsHeader />

      <section className="bg-[#10383a] pb-14 text-white md:pb-20">
        <div className="mx-auto max-w-7xl px-5 pt-4 md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 py-5 text-sm text-white/60"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/listings" className="hover:text-white">
              Listings
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/85">{listing.shortTitle}</span>
          </nav>

          <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold ring-1 ring-white/15">
                  {listing.category}
                </span>
                <span className="rounded-full bg-[#d6a74e] px-3 py-1 text-sm font-semibold text-[#10383a]">
                  {listing.status}
                </span>
                <span className="rounded-full border border-emerald-300/40 bg-emerald-950/60 px-3 py-1 text-sm font-semibold text-emerald-100">
                  {listing.compliance.authorityLabel}
                </span>
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
                {listing.title}
              </h1>
              <p className="mt-4 text-lg text-white/75">{listing.location}</p>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
                {listing.summary}
              </p>

              <div className="mt-7 rounded-xl border border-white/15 bg-white/8 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <p className="text-sm text-white/60">
                    {listing.transaction.toLowerCase().includes("lease")
                      ? "Lease terms"
                      : "Asking price"}
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-[#d6a74e]">
                    {listing.price}
                  </p>
                  <p className="mt-2 max-w-xl text-xs leading-5 text-white/75">
                    {listing.priceNote}
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-0 sm:flex sm:shrink-0">
                  <a
                    href={`tel:${contact.tel}`}
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 px-4 text-sm font-semibold transition hover:bg-white/10"
                  >
                    Call now
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#d6a74e] px-4 text-sm font-semibold text-[#10383a] transition hover:bg-[#e0b862]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-xl border border-white/15 bg-[#eee8dc] shadow-2xl shadow-black/20">
              <Image
                src={listing.image}
                alt={listing.imageAlt}
                fill
                priority
                className="object-contain"
                sizes="(min-width: 1024px) 44vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
              Property at a glance
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#10383a] md:text-4xl">
              Key listing details
            </h2>
            <dl className="mt-7 grid overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-2 xl:grid-cols-3">
              {listing.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-slate-200 p-5 last:border-b-0 sm:border-r sm:last:border-r-0"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 font-semibold text-[#10383a]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 rounded-xl border border-[#10383a]/15 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#285846]">
                  {listing.compliance.type}
                </span>
                {listing.compliance.registrationNumber ? (
                  <span className="rounded-md bg-[#10383a] px-3 py-1 font-mono text-xs font-semibold text-[#d6a74e]">
                    {listing.compliance.registrationNumber}
                  </span>
                ) : null}
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-[#10383a]">
                Regulatory &amp; RERA compliance verification
              </h2>
              {listing.compliance.promoterName ? (
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  Registered Promoter: {listing.compliance.promoterName}
                </p>
              ) : null}
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {listing.compliance.note}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={listing.compliance.verificationPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#10383a] px-4 text-xs font-semibold text-white transition hover:bg-[#0c2b2d]"
                >
                  {listing.compliance.verificationPortalLabel} ↗
                </a>
                <Link
                  href="/tools/stamp-duty-calculator"
                  className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#10383a] px-4 text-xs font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
                >
                  Estimate Stamp Duty &amp; Registry Fee →
                </Link>
              </div>
              {listingRelatedGuides[listing.slug] ? (
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Relevant research &amp; due-diligence guides
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {listingRelatedGuides[listing.slug].map((guide) => (
                      <Link
                        key={guide.href}
                        href={guide.href}
                        className="inline-flex min-h-9 items-center rounded-md border border-[#d6a74e]/60 bg-[#faf7f0] px-3 py-1.5 text-xs font-semibold text-[#10383a] transition hover:border-[#bb8222] hover:bg-[#f2e8cf]"
                      >
                        {guide.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-12">
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
                About this listing
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#10383a]">
                {listing.transaction.toLowerCase().includes("lease")
                  ? "What tenants should know"
                  : "What buyers should know"}
              </h2>
              <div className="mt-5 grid gap-4 text-lg leading-8 text-slate-600">
                {listing.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-6">
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
              Arrange an enquiry
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#10383a]">
              Confirm details before travelling
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Mention this property when you call or message. We will reconfirm
              availability, current terms and the correct visit location.
            </p>
            <div className="mt-6 grid gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-clay px-4 font-semibold text-white transition hover:bg-[#803823]"
              >
                Ask on WhatsApp
              </a>
              <a
                href={`tel:${contact.tel}`}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#10383a] px-4 font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
              >
                {contact.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 border-t border-slate-200 pt-5 text-xs leading-5 text-slate-600">
              Do not send a token or advance solely on the basis of this page.
              Verify the property and transaction documents first.
            </p>
            <div className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <p className="font-semibold text-[#10383a]">Vedang Properties Office</p>
              <p className="mt-1">{contact.addressShort}</p>
              <a
                href={contact.googleProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block font-semibold text-clay underline underline-offset-4 hover:text-[#10383a]"
              >
                Verify office &amp; Google reviews ↗
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
              Nearby area context
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#10383a]">
              Connectivity and conveniences
            </h2>
            <ul className="mt-6 grid gap-3">
              {listing.nearby.map((place) => (
                <li
                  key={place}
                  className="flex gap-3 rounded-lg bg-[#f7f3e8] p-4 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#b85f45]" />
                  <span>{place}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-600">
              These are general locality references, not guaranteed travel
              distances from the exact property.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
              {listing.transaction.toLowerCase().includes("lease")
                ? "Tenant verification"
                : "Buyer verification"}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#10383a]">
              Check before you proceed
            </h2>
            <ol className="mt-6 grid gap-4">
              {listing.verification.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-4 rounded-lg border border-slate-200 p-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#10383a] text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm leading-6 text-slate-600">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
                Approximate map context
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#10383a] md:text-4xl">
                Explore the surrounding locality
              </h2>
            </div>
            <a
              href={mapHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#10383a] px-5 text-sm font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="mt-7 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <MapFacade
              title={`${listing.location} Context`}
              mapQuery={listing.mapQuery}
              mapUrl={mapHref}
              badgeText="Locality Map"
              aspectRatio="aspect-[16/7]"
            />
            <p className="p-5 text-sm leading-6 text-slate-600">
              This map shows approximate locality context. Ask Vedang
              Properties to confirm the exact visit point; it is not a plot
              boundary or land survey.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#eef3ed] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-clay">
                More options
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#10383a]">
                Related listings
              </h2>
            </div>
            <Link
              href="/listings"
              className="hidden text-sm font-semibold text-[#10383a] underline decoration-[#d6a74e] decoration-2 underline-offset-4 sm:block"
            >
              View all listings
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedListings.map((item) => (
              <ListingCard key={item.slug} listing={item} />
            ))}
          </div>
          <Link
            href="/listings"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-[#10383a] px-5 text-sm font-semibold text-[#10383a] sm:hidden"
          >
            View all listings
          </Link>
        </div>
      </section>

      <ListingsFooter />
    </main>
  );
}

