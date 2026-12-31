import type { NextRequest } from "next/server";
import { webStories } from "@/data/webStories";
import { absoluteUrl, businessId } from "@/data/seo";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const story = webStories.find((item) => item.slug === slug);

  if (!story) {
    return new Response("Web Story not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const storyUrl = absoluteUrl(`/web-stories/${story.slug}`);
  const requestHost = request.headers.get("host") ?? "";
  const localPreview = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(requestHost);
  const assetUrl = (path: string) =>
    localPreview ? new URL(path, `${request.nextUrl.protocol}//${requestHost}`).href : absoluteUrl(path);
  const articleUrl = assetUrl(`/blog/${story.articleSlug}?from_story=${story.slug}`);
  const publisherLogoUrl = assetUrl("/images/vedang-web-story-logo.png");
  const posterPortraitUrl = assetUrl(`${story.poster}.jpg`);
  const posterSquareUrl = assetUrl(`${story.poster}-square.jpg`);
  const posterLandscapeUrl = assetUrl(`${story.poster}-landscape.jpg`);
  const publishedIso = `${story.date}T00:00:00+05:30`;
  const modifiedIso = `${story.updatedDate || story.date}T00:00:00+05:30`;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${storyUrl}#article`,
    url: storyUrl,
    isPartOf: { "@type": "CollectionPage", "@id": absoluteUrl("/web-stories#collection"), url: absoluteUrl("/web-stories") },
    isBasedOn: absoluteUrl(`/blog/${story.articleSlug}`),
    isAccessibleForFree: true,
    articleSection: story.category,
    headline: story.title,
    description: story.description,
    image: [posterPortraitUrl, posterSquareUrl, posterLandscapeUrl],
    datePublished: publishedIso,
    dateModified: modifiedIso,
    inLanguage: "en-IN",
    author: {
      "@type": "Organization",
      "@id": businessId,
      name: "Vedang Properties",
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      "@id": businessId,
      name: "Vedang Properties",
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: publisherLogoUrl,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": storyUrl,
    },
  }).replace(/</g, "\\u003c");

  const pagesHtml = story.slides
    .map((slide, index) => {
      const isCover = index === 0;
      const isLast = index === story.slides.length - 1;
      const slideImageUrl = assetUrl(slide.image);
      const headingTag = isCover ? "h1" : "h2";
      const imageClass = slide.fit === "detail"
        ? "map-detail"
        : slide.fit === "contain" ? "map-image" : "photo";

      const outlinkHtml = isLast
        ? `
      <amp-story-page-outlink layout="nodisplay">
        <a href="${escapeHtml(articleUrl)}">${escapeHtml(story.ctaLabel)}</a>
      </amp-story-page-outlink>`
        : "";

      return `
    <amp-story-page id="slide-${escapeHtml(slide.id)}" class="${isLast ? "with-outlink" : "story-page"}${slide.fit ? " has-map" : ""}">
      <amp-story-grid-layer template="fill" class="${imageClass}">
        <amp-img
          src="${escapeHtml(slideImageUrl)}"
          width="${slide.imageWidth}"
          height="${slide.imageHeight}"
          alt="${escapeHtml(slide.imageAlt)}"
        ></amp-img>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="fill">
        <div class="scrim"></div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="bottom-card">
          <p class="kicker">${escapeHtml(slide.kicker)}</p>
          <${headingTag} class="${isCover ? "cover-title" : "slide-title"}">${escapeHtml(
            slide.headline,
          )}</${headingTag}>
          <p class="slide-summary">${escapeHtml(slide.summary)}</p>
        </div>
      </amp-story-grid-layer>${outlinkHtml}
    </amp-story-page>`;
    })
    .join("\n");

  const html = `<!doctype html>
<html amp lang="en-IN">
<head>
  <meta charset="utf-8">
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
  <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
  <title>${escapeHtml(story.title)} | Vedang Properties</title>
  <meta name="description" content="${escapeHtml(story.description)}">
  <meta name="robots" content="${localPreview ? "noindex" : "index, follow, max-image-preview:large"}">
  <meta name="author" content="Vedang Properties">
  <link rel="canonical" href="${escapeHtml(storyUrl)}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Vedang Properties">
  <meta property="og:title" content="${escapeHtml(story.title)}">
  <meta property="og:description" content="${escapeHtml(story.description)}">
  <meta property="og:url" content="${escapeHtml(storyUrl)}">
  <meta property="og:image" content="${escapeHtml(posterLandscapeUrl)}">
  <meta property="og:image:alt" content="${escapeHtml(story.slides[0].imageAlt)}">
  <meta property="article:published_time" content="${publishedIso}">
  <meta property="article:modified_time" content="${modifiedIso}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(story.title)}">
  <meta name="twitter:description" content="${escapeHtml(story.description)}">
  <meta name="twitter:image" content="${escapeHtml(posterLandscapeUrl)}">
  <meta name="twitter:image:alt" content="${escapeHtml(story.slides[0].imageAlt)}">
  <script type="application/ld+json">${jsonLd}</script>
  <style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style><noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>
  <style amp-custom>
    amp-story {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #ffffff;
    }
    amp-story-page {
      background-color: #10383a;
    }
    amp-img img {
      object-fit: cover;
    }
    .map-image,
    .map-detail {
      background: linear-gradient(180deg, #0d2b2d 0%, #081c1e 100%);
      padding: 54px 14px 205px;
      align-content: center;
      justify-content: center;
    }
    .with-outlink .map-image,
    .with-outlink .map-detail {
      padding-bottom: 245px;
    }
    .map-image amp-img,
    .map-detail amp-img {
      width: 100%;
      height: 100%;
      max-height: 100%;
      overflow: hidden;
    }
    .map-image amp-img img,
    .map-detail amp-img img {
      object-fit: contain;
      object-position: center center;
    }
    .has-map .scrim {
      background: linear-gradient(
        180deg,
        rgba(8, 28, 30, 0) 0%,
        rgba(8, 28, 30, 0) 62%,
        rgba(8, 28, 30, 0.94) 74%,
        #081c1e 100%
      );
    }
    .scrim {
      width: 100%;
      height: 100%;
      background: linear-gradient(
        180deg,
        rgba(8, 28, 30, 0.1) 0%,
        rgba(8, 28, 30, 0.06) 40%,
        rgba(8, 28, 30, 0.9) 76%,
        rgba(8, 28, 30, 0.96) 100%
      );
    }
    .content-layer {
      padding: 40px 22px 36px;
      align-content: end;
    }
    .with-outlink .content-layer {
      padding-bottom: 84px;
    }
    .kicker {
      margin: 0;
      color: #f2d68c;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .bottom-card {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .cover-title {
      margin: 0;
      font-size: 30px;
      line-height: 1.18;
      font-weight: 800;
      color: #ffffff;
    }
    .slide-title {
      margin: 0;
      font-size: 24px;
      line-height: 1.22;
      font-weight: 800;
      color: #ffffff;
    }
    .slide-summary {
      margin: 0;
      font-size: 16px;
      line-height: 1.48;
      color: rgba(255, 255, 255, 0.92);
    }
    .large-text .scrim {
      background: linear-gradient(180deg, rgba(8,28,30,.08) 32%, rgba(8,28,30,.86) 65%, #081c1e);
    }
    .large-text .kicker { font-size: 14px; }
    .large-text .cover-title { font-size: clamp(30px, 5vh, 38px); }
    .large-text .slide-title { font-size: clamp(24px, 4vh, 32px); }
    .large-text .slide-summary {
      font-size: clamp(17px, 2.6vh, 21px);
      line-height: 1.4;
    }
  </style>
</head>
<body>
  <amp-story
    standalone
    class="${story.largeText ? "large-text" : ""}"
    title="${escapeHtml(story.title)}"
    publisher="Vedang Properties"
    publisher-logo-src="${escapeHtml(publisherLogoUrl)}"
    poster-portrait-src="${escapeHtml(posterPortraitUrl)}"
    poster-square-src="${escapeHtml(posterSquareUrl)}"
    poster-landscape-src="${escapeHtml(posterLandscapeUrl)}"
  >
${pagesHtml}
  </amp-story>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": localPreview
        ? "no-store"
        : "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
