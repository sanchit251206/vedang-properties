import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { webStories } from "@/data/webStories";
import { absoluteUrl, businessId, websiteId, coreSeoKeywords, discoverRobotsMetadata, rssFeedAlternateTypes, websiteSocial } from "@/data/seo";

const storyDescription =
  "Explore Mohali and Tricity property in short visual guides covering Eco City 3, Aerotropolis plots, IT City charges, documents and local transport routes.";

export const metadata: Metadata = {
  title: "Mohali & Tricity Real Estate Web Stories",
  description: storyDescription,
  alternates: {
    canonical: "/web-stories",
    types: rssFeedAlternateTypes,
  },
  robots: discoverRobotsMetadata,
  ...websiteSocial(
    "/web-stories",
    "Mohali & Tricity Real Estate Web Stories",
    storyDescription,
    `${webStories[0].poster}-landscape.jpg`,
    webStories[0].slides[0].imageAlt,
  ),
  keywords: [
    ...coreSeoKeywords,
    "Mohali real estate web stories",
    "GMADA Mohali visual property guides",
    "Airport Road commercial property story",
  ],
};

export default function WebStoriesPage() {
  const pageUrl = absoluteUrl("/web-stories");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: "Mohali Real Estate Visual Web Stories | Vedang Properties",
        description: storyDescription,
        url: pageUrl,
        isPartOf: { "@id": websiteId },
        publisher: { "@id": businessId },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: webStories.length,
          itemListElement: webStories.map((story, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: story.title,
            url: absoluteUrl(`/web-stories/${story.slug}`),
            image: absoluteUrl(`${story.poster}.jpg`),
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
            name: "Articles",
            item: absoluteUrl("/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Web Stories",
            item: pageUrl,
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
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
            Mohali property Web Stories
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/80 md:text-lg">
            Explore GMADA deadlines, plot documents, area comparisons and property checks in short visual guides.
          </p>
          <Link
            href="/blog"
            className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#f2d68c] underline underline-offset-4 hover:text-white"
          >
            Browse all articles
          </Link>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
          {webStories.map((story, index) => (
            <article
              key={story.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <a
                href={`/web-stories/${story.slug}`}
                className="relative aspect-[3/4] overflow-hidden bg-[#10383a] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#d6a74e]"
              >
                <Image
                  src={`${story.poster}.jpg`}
                  alt={story.slides[0].imageAlt}
                  preload={index === 0}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091f21] via-[#091f21]/30 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-[#10383a]/90 px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#d6a74e] ring-1 ring-[#d6a74e]/40">
                    {story.category}
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <h2 className="mt-1.5 text-xl font-bold leading-snug">
                    {story.title}
                  </h2>
                  <p className="mt-3 text-sm font-semibold text-[#f2d68c]">
                    Open Web Story <span aria-hidden="true">→</span>
                  </p>
                </div>
              </a>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-6 text-slate-600">
                  {story.description}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <Link
                    href={`/blog/${story.articleSlug}`}
                    aria-label={`Full Article — ${story.title}`}
                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-3 text-sm font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                  >
                    Full Article
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
