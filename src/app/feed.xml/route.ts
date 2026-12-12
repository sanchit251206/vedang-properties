import { articles } from "@/data/site";
import { absoluteUrl, articleDateTime } from "@/data/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function mimeTypeFromPath(imagePath: string): string {
  const lower = imagePath.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export const dynamic = "force-static";

export function GET() {
  const feedUrl = absoluteUrl("/feed.xml");
  const blogUrl = absoluteUrl("/blog");
  const logoUrl = absoluteUrl("/images/vedang-logo-card.png");
  const sortedArticles = articles
    .map((article) => ({
      article,
      published: new Date(articleDateTime(article.date) ?? ""),
      modified: new Date(articleDateTime(article.updatedDate) ?? ""),
    }))
    .filter(({ published }) => Number.isFinite(published.getTime()))
    .sort((a, b) => b.published.getTime() - a.published.getTime());
  const lastBuild = Math.max(
    ...sortedArticles.map(({ published, modified }) =>
      Number.isFinite(modified.getTime()) ? modified.getTime() : published.getTime(),
    ),
  );

  const itemsXml = sortedArticles
    .map(({ article, published }) => {
      const link = absoluteUrl(`/blog/${article.slug}`);
      const imageUrl = absoluteUrl(article.image);
      const imageType = mimeTypeFromPath(article.image);
      const summary = article.metaDescription || article.excerpt;
      const categoriesXml = [
        `<category>${escapeXml(article.category)}</category>`,
        ...article.tags.map((tag) => `<category>${escapeXml(tag)}</category>`),
      ].join("\n      ");

      const safeSummary = summary.replace(/\]\]>/g, "]]]]><![CDATA[>");
      const takeawaysHtml =
        article.keyTakeaways && article.keyTakeaways.length > 0
          ? `<p><strong>Key Takeaways:</strong></p><ul>${article.keyTakeaways
              .map((item) => `<li>${escapeXml(item)}</li>`)
              .join("")}</ul>`
          : "";

      const content = `<p><img src="${escapeXml(imageUrl)}" alt="${escapeXml(article.imageAlt)}" /></p><p>${escapeXml(safeSummary)}</p>${takeawaysHtml}<p><a href="${escapeXml(link)}">Read the full guide</a></p>`.replace(/\]\]>/g, "]]]]><![CDATA[>");
      return `  <item>
    <title>${escapeXml(article.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="true">${escapeXml(link)}</guid>
    <pubDate>${published.toUTCString()}</pubDate>
    <dc:creator>${escapeXml(article.author || "Vedang Properties")}</dc:creator>
    ${categoriesXml}
    <description>${escapeXml(summary)}</description>
    <content:encoded><![CDATA[${content}]]></content:encoded>
    <media:content url="${escapeXml(imageUrl)}" medium="image" type="${imageType}" />
  </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:media="http://search.yahoo.com/mrss/">
<channel>
  <title>Vedang Properties — Mohali Real Estate Guides &amp; Market Notes</title>
  <link>${escapeXml(blogUrl)}</link>
  <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
  <description>Mohali property buyer guides, GMADA Aerocity &amp; IT City plot analysis, pre-leased commercial yields, Punjab RERA due diligence, and local advisory from Vedang Properties.</description>
  <language>en-in</language>
  ${Number.isFinite(lastBuild) ? `<lastBuildDate>${new Date(lastBuild).toUTCString()}</lastBuildDate>` : ""}
  <ttl>60</ttl>
  <image>
    <url>${escapeXml(logoUrl)}</url>
    <title>Vedang Properties</title>
    <link>${escapeXml(blogUrl)}</link>
  </image>
${itemsXml}
</channel>
</rss>`;

  return new Response(rssXml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
