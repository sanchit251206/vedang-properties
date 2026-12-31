import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapFacade } from "@/components/MapFacade";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { articles, contact } from "@/data/site";
import {
  absoluteUrl,
  articleDateTime,
  discoverRobotsMetadata,
  rssFeedAlternateTypes,
  businessId,
} from "@/data/seo";

type BlogArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const whatsappText =
  "Hello Vedang Properties, I read your article and want property guidance in Mohali.";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const metaTitle = article.metaTitle || article.title;
  const metaDescription = article.metaDescription || article.excerpt;
  const publishedTime = articleDateTime(article.date);
  const modifiedTime = articleDateTime(article.updatedDate) ?? publishedTime;
  const authorName = article.author || "Vedang Properties";

  return {
    title: metaTitle,
    description: metaDescription,
    robots: discoverRobotsMetadata,
    keywords: article.tags,
    authors: [{ name: authorName, url: absoluteUrl("/about") }],
    alternates: {
      canonical: `/blog/${article.slug}`,
      types: rssFeedAlternateTypes,
    },
    openGraph: {
      title: `${metaTitle} | Vedang Properties`,
      description: metaDescription,
      type: "article",
      siteName: "Vedang Properties",
      locale: "en_IN",
      publishedTime,
      modifiedTime,
      section: article.category,
      tags: article.tags,
      authors: [absoluteUrl("/about")],
      url: `/blog/${article.slug}`,
      images: [
        {
          url: absoluteUrl(article.image),
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${metaTitle} | Vedang Properties`,
      description: metaDescription,
      images: [{ url: absoluteUrl(article.image), alt: article.imageAlt }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const isoDate = articleDateTime(article.date);
  const modifiedIsoDate = articleDateTime(article.updatedDate) ?? isoDate;
  const authorName = article.author || "Vedang Properties";

  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    whatsappText,
  )}`;

  const textFragments: string[] = [
    article.title,
    article.excerpt,
    ...(article.keyTakeaways || []),
    ...(article.faqs || []).flatMap((faq) => [faq.question, faq.answer]),
    ...article.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs || []),
      ...(section.bullets || []),
      ...(section.callout ? [section.callout.title, section.callout.body] : []),
      ...(section.table
        ? [
            section.table.caption || "",
            ...section.table.headers,
            ...section.table.rows.flat(),
            section.table.note || "",
          ]
        : []),
    ]),
  ];
  const wordCount = textFragments
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const currentIdx = articles.findIndex((item) => item.slug === article.slug);
  const articleTags = new Set(article.tags.map((t) => t.toLowerCase()));
  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .map((item, offset) => {
      const overlap = item.tags.filter((t) =>
        articleTags.has(t.toLowerCase()),
      ).length;
      return { item, score: overlap * 10 + (offset % 3) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.item);

  // Also ensure ring-neighbor connectivity so no guide sits isolated in crawl graphs.
  const nextGuide =
    currentIdx >= 0 ? articles[(currentIdx + 1) % articles.length] : undefined;
  const sidebarGuides =
    nextGuide && !relatedArticles.some((r) => r.slug === nextGuide.slug)
      ? [nextGuide, ...relatedArticles.slice(0, 2)]
      : relatedArticles;

  const citationUrls = [...new Set(article.sources?.map(({ href }) => absoluteUrl(href)))];
  const sections = article.sections.map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
  }));

  const articleUrl = absoluteUrl(`/blog/${article.slug}`);
  const spatialPlace = {
    "@type": "Place",
    name:
      article.geo?.locality ??
      "Mohali, Sahibzada Ajit Singh Nagar, Punjab, India",
    ...(article.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: article.geo.latitude,
            longitude: article.geo.longitude,
          },
        }
      : {}),
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Sahibzada Ajit Singh Nagar, Punjab, India",
    },
  };
  const speakableSelectors = [
    "h1",
    ...(article.quickAnswer ? ["[data-geo-answer]"] : []),
    ...(article.keyTakeaways && article.keyTakeaways.length > 0
      ? ["[data-key-takeaways]"]
      : []),
    ...(article.faqs && article.faqs.length > 0 ? ["#faq"] : []),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        url: articleUrl,
        isPartOf: { "@id": `${absoluteUrl("/blog")}#blog` },
        headline: article.title,
        abstract: article.quickAnswer ?? article.excerpt,
        description: article.metaDescription || article.excerpt,
        about: article.tags.slice(0, 6).map((tag) => ({
          "@type": "Thing",
          name: tag,
        })),
        spatialCoverage: spatialPlace,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: speakableSelectors,
        },
        image: [article.image, ...(article.imageVariants ?? [])].map(absoluteUrl),
        datePublished: isoDate,
        dateModified: modifiedIsoDate,
        wordCount,
        hasPart: sections.map(({ heading, id }) => ({
          "@type": "WebPageElement",
          name: heading,
          url: `${articleUrl}#${id}`,
        })),
        ...(article.webStorySlug
          ? { subjectOf: { "@type": "Article", url: absoluteUrl(`/web-stories/${article.webStorySlug}`) } }
          : {}),
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        author: {
          "@type": "Organization",
          "@id": businessId,
          name: authorName,
          url: absoluteUrl("/"),
        },
        publisher: {
          "@type": "Organization",
          "@id": businessId,
          name: "Vedang Properties",
          url: absoluteUrl("/"),
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/images/vedang-logo-mark.png"),
            width: 260,
            height: 252,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        keywords: article.tags.join(", "),
        articleSection: article.category,
        ...(citationUrls.length > 0 ? { citation: citationUrls } : {}),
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
            item: absoluteUrl("/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  if (article.faqs && article.faqs.length > 0) {
    (jsonLd["@graph"] as Record<string, unknown>[]).push({
      "@type": "FAQPage",
      "@id": `${articleUrl}#faq`,
      mainEntity: article.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <main className="min-h-screen bg-[#f7f3e8] text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader variant="dark" />

      <article>
        <section className="bg-[#10383a] py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_420px] md:px-8">
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#f2d68c] transition hover:text-white"
              >
                <ArrowBackIcon />
                Back to articles
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-[#d6a74e]">
                <span>{article.category}</span>
                <span className="text-white/30">/</span>
                <time dateTime={isoDate}>{article.date}</time>
                {article.updatedDate && article.updatedDate !== article.date ? (
                  <>
                    <span className="text-white/30">/</span>
                    <span>
                      Updated <time dateTime={modifiedIsoDate}>{article.updatedDate}</time>
                    </span>
                  </>
                ) : null}
                <span className="text-white/30">/</span>
                <span>{article.readTime}</span>
                <span className="text-white/30">/</span>
                <Link href="/about" rel="author" className="hover:underline">{authorName}</Link>
              </div>
              <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                {article.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
                {article.excerpt}
              </p>
              {article.webStorySlug ? (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`/web-stories/${article.webStorySlug}`}
                    data-analytics-placement="article_hero"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#d6a74e] px-4 py-2.5 text-sm font-bold text-[#10383a] shadow-sm transition hover:bg-[#e0b862]"
                  >
                    <StoryDeckIcon />
                    <span>Open Web Story</span>
                  </a>
                </div>
              ) : null}
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                quality={article.heroQuality}
                preload
                fetchPriority="high"
                className="object-cover"
                sizes="(min-width: 1024px) 420px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 md:px-8 lg:grid-cols-[minmax(0,760px)_320px]">
            <div className="min-w-0 rounded-lg border border-black/10 bg-white p-5 shadow-sm sm:p-6 md:p-8">
              <div className="grid min-w-0 grid-cols-1 gap-9">
                {article.quickAnswer ? (
                  <section
                    id="quick-answer"
                    data-geo-answer="true"
                    aria-labelledby="quick-answer-heading"
                    className="min-w-0 rounded-xl border border-[#10383a]/20 bg-[#f4f7f6] p-5 md:p-6"
                  >
                    <h2 id="quick-answer-heading" className="text-xs font-bold uppercase tracking-[0.1em] text-[#10383a]">
                      Quick answer
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-black/85 md:text-[15px]">
                      {article.quickAnswer}
                    </p>
                  </section>
                ) : null}
                {article.keyTakeaways && article.keyTakeaways.length > 0 ? (
                  <div
                    data-key-takeaways="true"
                    className="min-w-0 rounded-xl border border-[#d6a74e]/50 bg-gradient-to-br from-[#fdfbf4] to-[#f7f0dc] p-5 md:p-6"
                  >
                    <h2 className="text-base font-bold text-[#10383a]">Key takeaways</h2>
                    <ul className="mt-4 grid grid-cols-1 gap-2.5">
                      {article.keyTakeaways.map((takeaway) => (
                        <li key={takeaway} className="flex min-w-0 items-start gap-2.5">
                          <span className="mt-0.5 shrink-0 text-[#10383a]">
                            <CheckCircleIcon />
                          </span>
                          <span className="min-w-0 text-base leading-7 text-slate-900 [overflow-wrap:anywhere]">
                            {takeaway}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {sections.length >= 4 && (
                  <details className="rounded-lg border border-slate-200 px-4">
                    <summary className="cursor-pointer py-3 font-semibold text-[#10383a]">
                      In this article
                    </summary>
                    <nav aria-label="Article contents" className="grid gap-1 pb-3">
                      {sections.map(({ id, heading }) => (
                        <a key={id} href={`#${id}`} className="py-2 text-[#10383a] underline underline-offset-4">
                          {heading}
                        </a>
                      ))}
                      {article.faqs?.length ? <a href="#faq" className="py-2 underline">Frequently asked questions</a> : null}
                      {article.sources?.length ? <a href="#sources" className="py-2 underline">Sources and references</a> : null}
                    </nav>
                  </details>
                )}
                {sections.map((section) => (
                  <section id={section.id} key={section.id} className="min-w-0 scroll-mt-24">
                    <h2 className="text-2xl font-bold text-[#10383a] [overflow-wrap:anywhere]">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-4 text-base leading-8 text-slate-900 [overflow-wrap:anywhere]"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.table ? (
                      <div className="mt-6">
                        <div
                          className="overflow-x-auto rounded-xl border border-slate-200 focus-visible:outline-2 focus-visible:outline-[#10383a]"
                          role="region"
                          aria-label={section.table.caption || section.heading}
                          tabIndex={0}
                        >
                          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                            {section.table.caption ? (
                              <caption className="bg-[#edf3ef] px-4 py-3 text-left font-semibold text-[#10383a]">
                                {section.table.caption}
                              </caption>
                            ) : null}
                            <thead>
                              <tr className="bg-[#10383a] text-white">
                                {section.table.headers.map((header) => (
                                  <th
                                    key={header}
                                    scope="col"
                                    className="px-4 py-3 text-xs font-bold uppercase tracking-wider"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {section.table.rows.map((row, rowIndex) => (
                                <tr
                                  key={`${section.heading}-row-${rowIndex}`}
                                  className={
                                    rowIndex % 2 === 0 ? "bg-white" : "bg-[#faf8f2]"
                                  }
                                >
                                  {row.map((cell, cellIndex) => (
                                    <td
                                      key={`${section.heading}-row-${rowIndex}-cell-${cellIndex}`}
                                      className={`px-4 py-3 align-top leading-6 ${
                                        cellIndex === 0
                                          ? "font-semibold text-[#10383a]"
                                          : "text-slate-700"
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {section.table.note ? (
                          <p className="mt-2 text-xs leading-5 text-slate-600">
                            {section.table.note}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                    {section.callout ? (
                      <div
                        className={`mt-6 min-w-0 rounded-lg border-l-4 p-4 sm:p-5 ${
                          section.callout.tone === "warning"
                            ? "border-[#b85f45] bg-[#fdf6f3]"
                            : section.callout.tone === "tip"
                              ? "border-[#10383a] bg-[#edf3ef]"
                              : "border-[#d6a74e] bg-[#fbf8ed]"
                        }`}
                      >
                        <p className="text-sm font-bold text-[#10383a] [overflow-wrap:anywhere]">
                          {section.callout.title}
                        </p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-800 [overflow-wrap:anywhere]">
                          {section.callout.body}
                        </p>
                      </div>
                    ) : null}
                    {section.bullets ? (
                      <ul className="mt-4 grid grid-cols-1 gap-3">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex min-w-0 gap-3">
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#b85f45]" />
                            <span className="min-w-0 whitespace-pre-line text-base leading-7 text-slate-900 [overflow-wrap:anywhere]">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.masterPlan ? (
                      <figure id="master-plan" className="mt-6 overflow-hidden rounded-lg border border-[#d6a74e]/60">
                        <div className="grid gap-4 border-b border-[#d6a74e]/60 bg-[#faf6eb] p-4 text-[#10383a] sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
                          <div>
                            <h3 className="text-xl font-bold leading-tight sm:text-2xl">
                              {section.masterPlan.title}
                            </h3>
                            <p className="mt-2 text-base leading-6">
                              {section.masterPlan.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 border-t border-[#d6a74e]/50 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                            <Image src="/images/vedang-logo-mark.png" width={48} height={47} alt="" />
                            <div className="text-base leading-6">
                              <p className="font-bold">Vedang Properties</p>
                              <a href={`tel:${contact.tel}`} className="font-semibold text-[#91421d] underline underline-offset-4">
                                {contact.phoneDisplay}
                              </a>
                              <p className="mt-1 text-sm">{contact.addressShort}</p>
                            </div>
                          </div>
                        </div>
                        <a href={section.masterPlan.pdf} className="block overflow-hidden text-center focus-visible:outline-offset-[-3px]">
                          {/* Hide the 161px printed header on the 1400px-wide map. */}
                          <Image
                            src={section.masterPlan.preview}
                            alt={section.masterPlan.alt}
                            width={1400}
                            height={1211}
                            sizes="(min-width: 800px) 700px, 100vw"
                            className="-mt-[11.5%] h-auto w-full"
                          />
                          <span className="block bg-[#10383a] px-4 py-3 text-base font-semibold text-white underline underline-offset-4">
                            Open full-size master plan (PDF)
                          </span>
                        </a>
                        <figcaption className="bg-[#faf6eb] p-4 text-base leading-6 text-slate-700">
                          {section.masterPlan.caption}
                        </figcaption>
                      </figure>
                    ) : null}

                    {section.image ? (
                      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        <div className="relative w-full overflow-hidden bg-slate-900/5">
                          <Image
                            src={section.image}
                            alt={section.imageAlt || section.heading}
                            width={1200}
                            height={1200}
                            className="h-auto w-full object-contain"
                            sizes="(min-width: 1024px) 760px, 100vw"
                          />
                        </div>
                        {section.imageCaption ? (
                          <p className="border-t border-slate-200/80 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600">
                            {section.imageCaption}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {section.googleProfileCard ? (
                      <div className="mt-6 rounded-lg border-2 border-[#10383a]/15 bg-gradient-to-br from-[#fbf9f4] to-[#edf3ef] p-5 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10383a] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#d6a74e]">
                              <StarIcon />
                              {section.googleProfileCard.badge ||
                                "Verified Google Profile"}
                            </span>
                            <span className="text-xs font-semibold text-emerald-800">
                              ● Open All 7 Days
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-slate-600">
                            Google Business Profile
                          </span>
                        </div>

                        <div className="mt-3">
                          <h3 className="text-xl font-bold text-[#10383a]">
                            {section.googleProfileCard.businessName}
                          </h3>
                          <div className="mt-1">
                            <span className="text-xs font-bold text-slate-700">
                              {section.googleProfileCard.ratingText ||
                                "Read the latest client feedback on Google"}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-slate-600">
                            📍 {section.googleProfileCard.address}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2.5 border-t border-slate-200/70 pt-3">
                          <a
                            href={section.googleProfileCard.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#10383a] px-3.5 text-xs font-semibold text-white transition hover:bg-[#0c2b2d]"
                          >
                            <GoogleLogoIcon />
                            Google Business Profile
                          </a>
                          {section.googleProfileCard.directionsUrl ? (
                            <a
                              href={section.googleProfileCard.directionsUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 text-xs font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                            >
                              <MapPinIcon />
                              Get Directions
                            </a>
                          ) : null}
                          {section.googleProfileCard.reviewsUrl ? (
                            <a
                              href={section.googleProfileCard.reviewsUrl}
                              data-analytics-action="google_reviews"
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 text-xs font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                            >
                              <StarIcon />
                              Read Reviews
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ) : null}

                    {section.downloadCard ? (
                      <div className="mt-6 overflow-hidden rounded-xl border-2 border-[#d6a74e]/40 bg-gradient-to-br from-[#10383a] via-[#0d2e30] to-[#0a2426] p-5 sm:p-6 text-white shadow-lg">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d6a74e]/20 text-[#d6a74e] border border-[#d6a74e]/40">
                              <MasterMapIcon />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded bg-[#d6a74e] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#10383a]">
                                  {section.downloadCard.badge || "Official GMADA Layout"}
                                </span>
                                {section.downloadCard.fileSize ? (
                                  <span className="text-xs text-white/70">
                                    ● High-Resolution PDF ({section.downloadCard.fileSize})
                                  </span>
                                ) : null}
                              </div>
                              <h3 className="mt-1.5 text-lg font-bold text-white md:text-xl">
                                {section.downloadCard.title}
                              </h3>
                              <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/80">
                                {section.downloadCard.description}
                              </p>
                            </div>
                          </div>
                          <a
                            href={section.downloadCard.fileUrl}
                            data-analytics-placement="article_download"
                            download={section.downloadCard.fileName}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#d6a74e] px-5 text-xs font-bold uppercase tracking-wider text-[#10383a] shadow-md transition hover:bg-[#e0b862] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#d6a74e]/30"
                          >
                            <DownloadIcon />
                            <span>{section.downloadCard.buttonText || "Download Master Plan PDF"}</span>
                          </a>
                        </div>
                      </div>
                    ) : null}

                    {section.links && section.links.length > 0 ? (
                      <div className="mt-6 rounded-lg border border-slate-200 bg-[#faf8f2] p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-clay">
                          {section.googleProfileCard ||
                          section.links.some(
                            (l) =>
                              l.variant === "google" ||
                              l.variant === "direction" ||
                              l.variant === "review",
                          )
                            ? "Direct guides & verified profile links:"
                            : section.links.some((l) => l.isExternal)
                              ? "Official portals & related guides:"
                              : "Related guides & next steps:"}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {section.links.map((link) =>
                            link.isExternal ? (
                              <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel={
                                  /\.(gov\.in|nic\.in|org\.in)\b|puda\.enivida\.com|mczirakpur\.org|pspcl\.in|shcilestamp\.com/i.test(
                                    link.href,
                                  )
                                    ? "noopener noreferrer"
                                    : "noreferrer nofollow"
                                }
                                className="inline-flex items-center gap-1.5 rounded-md border border-[#10383a]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#10383a] transition hover:border-[#10383a] hover:bg-[#10383a] hover:text-white"
                              >
                                {link.variant === "google" ? (
                                  <GoogleLogoIcon />
                                ) : link.variant === "direction" ? (
                                  <MapPinIcon />
                                ) : (
                                  <ExternalLinkIcon />
                                )}
                                <span>{link.label}</span>
                              </a>
                            ) : (
                              <Link
                                key={link.label}
                                href={link.href}
                                className="inline-flex items-center gap-1.5 rounded-md border border-[#10383a]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#10383a] transition hover:border-[#10383a] hover:bg-[#10383a] hover:text-white"
                              >
                                <span>{link.label}</span>
                                <ArrowForwardIcon />
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-10 min-w-0 space-y-6 border-t border-slate-200/80 pt-8">
                <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#10383a]/15 bg-[#faf8f2] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10383a] text-[#d6a74e]">
                    <VerifiedShieldIcon />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-800">
                      <span>Published by</span>
                      <Link
                        href="/about"
                        className="font-bold text-[#10383a] underline decoration-[#d6a74e] underline-offset-4 hover:text-clay"
                      >
                        {authorName}
                      </Link>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-600">{contact.addressShort}</span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Published <time dateTime={isoDate}>{article.date}</time>
                      {article.updatedDate && modifiedIsoDate !== isoDate && (
                        <> • Updated <time dateTime={modifiedIsoDate}>{article.updatedDate}</time></>
                      )}
                    </p>
                  </div>
                </div>

                {article.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#edf3ef] px-2.5 py-1 text-xs font-semibold text-[#285846]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              {article.faqs && article.faqs.length > 0 ? (
                <section id="faq" className="mt-10 min-w-0 scroll-mt-24 border-t border-slate-200/80 pt-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#10383a] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#d6a74e]">
                      Buyer FAQs
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      Frequently Asked Questions
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#10383a] [overflow-wrap:anywhere]">
                    {article.faqHeading ||
                      "Frequently asked questions: luxury apartments on Airport Road Mohali"}
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-4">
                    {article.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="min-w-0 rounded-lg border border-slate-200 bg-[#faf8f2] p-5 shadow-xs"
                      >
                        <h3 className="text-base font-bold text-[#10383a] [overflow-wrap:anywhere]">
                          {faq.question}
                        </h3>
                        <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700 [overflow-wrap:anywhere]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {article.map ? (
                <section className="mt-10 overflow-hidden rounded-lg border border-slate-200 bg-[#f7f3e8]">
                  <MapFacade
                    title={article.map.title}
                    mapQuery={article.map.query}
                    mapUrl={article.map.href}
                    badgeText="Map Context"
                    aspectRatio="aspect-[16/10]"
                  />
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-clay">
                        Map context
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-[#10383a] md:text-2xl">
                        {article.map.title}
                      </h2>
                    </div>
                    <a
                      href={article.map.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-md border-2 border-[#10383a] px-5 text-sm font-bold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
                    >
                      View on Google Maps
                      <ArrowForwardIcon />
                    </a>
                  </div>
                </section>
              ) : null}
            </div>

            <aside className="h-fit min-w-0 rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold uppercase text-clay">
                Careful guidance
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#10383a]">
                Need help applying this to a real property?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Share your location, budget, and property type. We can help
                shortlist options and tell you what to verify before a visit.
              </p>

              {article.sources?.length ? (
                <div id="sources" className="mt-5 min-w-0 scroll-mt-24 border-t border-slate-200 pt-5">
                  <p className="text-sm font-semibold text-slate-900">
                    Sources and references
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {article.sources.map((source) => (
                      <a
                        key={source.href}
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-[#10383a] [overflow-wrap:anywhere] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                      >
                        {source.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              {sidebarGuides.length > 0 ? (
                <div className="mt-5 min-w-0 border-t border-slate-200 pt-5">
                  <p className="text-sm font-semibold text-slate-900">
                    Related property guides
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {sidebarGuides.map((guide) => (
                      <Link
                        key={guide.slug}
                        href={`/blog/${guide.slug}`}
                        className="min-w-0 rounded-md border border-slate-200 px-3 py-2 text-xs font-semibold leading-5 text-[#10383a] [overflow-wrap:anywhere] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                      >
                        {guide.metaTitle || guide.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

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
                WhatsApp Vedang Properties
                <MessageIcon />
              </a>
              <a
                href={`tel:${contact.tel}`}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#10383a] px-4 text-sm font-semibold text-[#10383a] transition hover:bg-[#10383a] hover:text-white"
              >
                Call {contact.phoneDisplay}
                <PhoneIcon />
              </a>
            </aside>
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}

function ArrowBackIcon() {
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
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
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

function ArrowForwardIcon() {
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

function PhoneIcon() {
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
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GoogleLogoIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function MasterMapIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

function VerifiedShieldIcon() {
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CheckCircleIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function StoryDeckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M3 6v12" />
      <path d="M21 6v12" />
    </svg>
  );
}
