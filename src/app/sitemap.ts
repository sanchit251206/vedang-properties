import type { MetadataRoute } from "next";
import { areaGuides } from "@/data/areas";
import { listings } from "@/data/listings";
import { masterPlans, plansForArea } from "@/data/masterPlans";
import { serviceGuides } from "@/data/services";
import { articles } from "@/data/site";
import { webStories } from "@/data/webStories";
import { absoluteUrl, articleDateTime } from "@/data/seo";

const pageDate = (value: string) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

function imageUrls(paths: string[]) {
  return [...new Set(paths.map(absoluteUrl))];
}

const guideMaps = areaGuides.map((area) => plansForArea(area.slug)[0]?.previewImage ?? area.mapImage);
const storyPosters = webStories.map((story) => `${story.poster}.jpg`);

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticleMod = Math.max(
    0, ...articles.map((article) => Date.parse(articleDateTime(article.updatedDate || article.date) ?? "") || 0),
  );
  const latestStoryMod = webStories.map((story) => story.updatedDate || story.date).sort().at(-1);

  return [
    {
      url: absoluteUrl("/"),
      images: imageUrls(["/images/gallery-home.jpg"]),
      lastModified: latestArticleMod ? new Date(latestArticleMod) : undefined,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/faqs"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/listings"),
      images: imageUrls(listings.map((listing) => listing.image)),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/master-plans"),
      images: imageUrls(masterPlans.map((plan) => plan.previewImage)),
      lastModified: pageDate("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/stamp-duty-calculator"),
      lastModified: pageDate("2026-12-12"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/blog"),
      images: imageUrls(articles.map((article) => article.image)),
      lastModified: latestArticleMod ? new Date(latestArticleMod) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/privacy-policy"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/terms"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/disclaimer"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...listings.map((listing) => ({
      url: absoluteUrl(`/listings/${listing.slug}`),
      images: imageUrls([listing.image]),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/areas"), images: imageUrls(guideMaps), changeFrequency: "monthly", priority: 0.9 },
    ...areaGuides.map((area) => ({
      url: absoluteUrl(`/areas/${area.slug}`),
      images: imageUrls([area.image, area.mapImage]),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...serviceGuides.map((service) => ({
      url: absoluteUrl(`/${service.slug}`),
      images: imageUrls([service.image]),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      images: imageUrls([article.image]),
      lastModified: pageDate(articleDateTime(article.updatedDate || article.date) ?? ""),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/web-stories"),
      images: imageUrls(storyPosters),
      lastModified: latestStoryMod ? pageDate(latestStoryMod) : undefined,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...webStories.map((story) => ({
      url: absoluteUrl(`/web-stories/${story.slug}`),
      images: imageUrls([`${story.poster}.jpg`, ...story.slides.map((slide) => slide.image)]),
      lastModified: pageDate(story.updatedDate || story.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
