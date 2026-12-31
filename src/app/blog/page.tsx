import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { areaGuides } from "@/data/areas";
import { articles, contact } from "@/data/site";
import { absoluteUrl, articleDateTime, businessId, websiteId, discoverRobotsMetadata, rssFeedAlternateTypes, websiteSocial } from "@/data/seo";

const blogTitle = "Mohali Property Guides and Real Estate Articles";
const blogDescription =
  "Property guides for buyers and sellers in Mohali and Tricity, covering area comparisons, collector rates, registration, and document checks.";
const blogImage = "/images/vedang-properties-areas-we-serve-landscape.webp";
const blogImageAlt = "Mohali and the surrounding areas served by Vedang Properties";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: "/blog",
    types: rssFeedAlternateTypes,
  },
  robots: discoverRobotsMetadata,
  keywords: [
    "Mohali property guides",
    "registry fee in Punjab 2026 2027",
    "stamp duty Mohali",
    "blood relation transfer stamp duty Punjab",
    "TDI City Sector 117 118 Mohali plots rates",
    "Gillco Valley Sector 127 Kharar",
    "Dera Bassi flats rates 2027",
    "Lalru warehousing plots NH-152",
    "GMADA Aerocity IT City plots",
    "Aero City Zirakpur vs Mohali 3 BHK",
    "Punjab RERA project search",
  ],
  ...websiteSocial(
    "/blog",
    blogTitle,
    blogDescription,
    blogImage,
    blogImageAlt,
  ),
};

const whatsappText =
  "Hello Vedang Properties, I read your property articles and want guidance for Mohali.";

const sortedArticles = articles
  .map((article) => ({ article, published: articleDateTime(article.date) }))
  .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export default function BlogPage() {
  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    whatsappText,
  )}`;

  const blogUrl = absoluteUrl("/blog");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        name: blogTitle,
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        description: blogDescription,
        url: blogUrl,
        publisher: {
          "@id": businessId,
          "@type": "Organization",
          name: "Vedang Properties",
          url: absoluteUrl("/"),
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/images/vedang-logo-mark.png"),
          },
        },
        blogPost: sortedArticles.map(({ article, published }) => ({
          "@type": "BlogPosting",
          "@id": `${absoluteUrl(`/blog/${article.slug}`)}#article`,
          headline: article.title,
          description: article.excerpt,
          url: absoluteUrl(`/blog/${article.slug}`),
          image: absoluteUrl(article.image),
          datePublished: published,
          dateModified: articleDateTime(article.updatedDate) ?? published,
          author: { "@id": businessId, name: article.author || "Vedang Properties" },
        })),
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
            name: "Articles",
            item: blogUrl,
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

      <section className="bg-[#10383a] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="text-sm font-semibold uppercase text-[#d6a74e]">
            Articles and news
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Mohali property guides from local real estate consultants
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
            Buyer guides, seller preparation notes, area comparisons, and
            official-update references for people comparing property dealers,
            property consultants, and real estate options across Mohali and
            Tricity.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/tools/stamp-duty-calculator"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#d6a74e] px-4 text-xs font-bold uppercase tracking-wider text-[#102f33] transition hover:bg-[#e5ba67]"
            >
              Stamp Duty &amp; Registry Calculator →
            </Link>
            <Link
              href="/blog/stamp-duty-and-property-registration-mohali-2026"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Punjab Registry Fee 2026–2027 →
            </Link>
            <Link
              href="/blog/punjab-blood-relation-property-transfer-gift-deed-gmada-intkal-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              0% Blood-Relation &amp; Gift Deed →
            </Link>
            <Link
              href="/blog/tdi-city-sector-117-118-119-mohali-gillco-valley-collector-rate-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              TDI City 117–119 &amp; Gillco 127 →
            </Link>
            <Link
              href="/blog/dera-bassi-lalru-nh152-mohali-flats-plots-warehousing-collector-rate-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Dera Bassi &amp; Lalru NH-152 →
            </Link>
            <Link
              href="/blog/aero-city-zirakpur-vs-gmada-aerocity-mohali-3bhk-flats-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Aero City Zirakpur vs Mohali 3 BHK →
            </Link>
            <Link
              href="/blog/expo-city-mohali-sector-101-dharamgarh-banur-tepla-eco-city-4-kansal-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Expo City, Banur–Tepla &amp; Eco City 4 →
            </Link>
            <Link
              href="/blog/punjab-real-estate-laws-papra-rera-stamp-act-registry-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Punjab Real Estate Laws (PAPRA / RERA) →
            </Link>
            <Link
              href="/blog/mohali-december-2026-infrastructure-expressway-aerotropolis-sia-metro-guide"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Dec 2026 Infra, Expressway &amp; SIA →
            </Link>
            <Link
              href="/blog/nri-buying-selling-property-mohali-punjab-tds-form-128-poa-repatriation"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              NRI Property Guide (FEMA &amp; TDS) →
            </Link>
            <Link
              href="/areas"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d6a74e]/60 bg-[#102f33] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Area guides →
            </Link>
            <Link
              href="/web-stories"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#d6a74e] hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Visual Web Stories →
            </Link>
            <Link
              href="/master-plans"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#d6a74e] hover:bg-[#d6a74e] hover:text-[#102f33]"
            >
              Master Plans Hub (9 PDFs) →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_320px] md:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {sortedArticles.map(({ article, published }, index) => (
              <article
                key={article.slug}
                className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    preload={index === 0}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 422px, (min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-clay">
                    <span>{article.category}</span>
                    <span className="text-slate-300">/</span>
                    {published ? (
                      <time dateTime={published.slice(0, 10)}>{article.date}</time>
                    ) : (
                      <span>{article.date}</span>
                    )}
                    <span className="text-slate-300">/</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold text-[#10383a]">
                    {article.title}
                  </h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#edf3ef] px-2.5 py-1 text-xs font-medium text-[#285846]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${article.slug}`}
                    aria-label={`Read article — ${article.title}`}
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-md border border-[#10383a] px-4 text-sm font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
                  >
                    Read article<span className="sr-only"> about {article.title}</span>
                    <ArrowIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-black/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold uppercase text-clay">
              Area guides
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#10383a]">Explore by locality</h2>
            <div className="mt-5 grid gap-2">
              {areaGuides.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2.5 font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                >
                  {area.shortTitle} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>

            <div className="mt-5 border-t border-slate-200 pt-5">
              <p className="text-sm font-semibold text-slate-900">
                Vedang Properties on Google
              </p>
              <div className="mt-3 grid gap-2">
                <a
                  href={contact.googleDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                >
                  <MapPinIcon />
                  Get directions
                </a>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                >
                  <StarIcon />
                  Read Google reviews
                </a>
              </div>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#10383a] px-4 text-sm font-semibold text-white transition hover:bg-[#0c2b2d]"
            >
              Discuss requirement
              <MessageIcon />
            </a>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function MapPinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-1.9 5.3 8.5 8.5 0 0 1-10.2 2.1L3 21l2.1-5.7A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8 10h8" />
      <path d="M8 14h5" />
    </svg>
  );
}
