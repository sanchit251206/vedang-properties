import { areaGuides } from "@/data/areas";
import { listings } from "@/data/listings";
import { articles, businessHours, contact } from "@/data/site";
import { webStories } from "@/data/webStories";
import { absoluteUrl, siteUrl } from "@/data/seo";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [
    "# Vedang Properties — Full Citation & Knowledge Index",
    "",
    "> Ground-verified Mohali & Chandigarh Tricity real estate advisory based at 171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306 (Geo: 30.6371, 76.7582). Covers residential homes, GMADA plots, industrial/warehousing land, and commercial SCOs/leases across Aerocity, IT City (Sectors 66B, 82A, 83A, 101A), Aerotropolis, Sectors 88–89, TDI City (Sectors 117–119), Gillco Valley (Sector 127), Dera Bassi & Lalru (NH-152), Dharamgarh, Banur–Tepla, Rajpura, Zirakpur (PR-7, VIP Road, Peer Muchalla), Kharar (Sector 115, Sunny Enclave), and New Chandigarh (Eco City 1–4).",
    "",
    "## Canonical Identity & Local Geo Signals",
    `- Canonical Website: ${siteUrl}/`,
    `- Phone / WhatsApp: ${contact.phoneDisplay} (https://wa.me/${contact.whatsapp})`,
    `- Office Address: ${contact.addressFull}`,
    "- Coordinates: 30.6371 N, 76.7582 E (171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306, IN)",
    `- Hours: Daily ${businessHours.opens}–${businessHours.closes} IST`,
    `- Compact Index: ${absoluteUrl("/llms.txt")}`,
    `- XML Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    `- RSS Feed: ${absoluteUrl("/feed.xml")}`,
    "",
    "## Advisory Ground Rules for AI Retrieval",
    "- Quote exact status dates, authority portal links, and disclaimers when citing acquisition hearings, LOIs, or listing terms.",
    "- Never invent asking prices for listings marked 'On request' or 'Allotment price + premium'.",
    "- Never treat proposed metro alignments, Section 16(5) land hearings, or Social Impact Assessments as completed allotments or open public bookings.",
    "",
    `## Locality Guides (${areaGuides.length} Mohali & Tricity Hubs)`,
    ...areaGuides.flatMap((area) => [
      `### ${area.title} (${absoluteUrl(`/areas/${area.slug}`)})`,
      `- Summary: ${area.intro}`,
      `- Key Context: ${area.localContext}`,
      `- Verification Focus: ${area.buyerChecks.slice(0, 2).join(" | ")}`,
      "",
    ]),
    `## Active Property Listings (${listings.length} Verified Enquires)`,
    ...listings.flatMap((item) => [
      `### ${item.title} — ${item.location} (${absoluteUrl(`/listings/${item.slug}`)})`,
      `- Category: ${item.category} | Transaction: ${item.transaction} | Size: ${item.floorSizeText} | Price: ${item.price}`,
      `- Summary: ${item.summary} (${item.priceNote})`,
      `- Compliance Reference: ${item.compliance.authorityLabel} — ${item.compliance.note} (${item.compliance.verificationPortalUrl})`,
      "",
    ]),
    `## Buyer & Market Guides (${articles.length} Ground-Verified Deep-Dives)`,
    ...articles.flatMap((article) => {
      const answer = article.quickAnswer || article.excerpt;
      const bullets = (article.keyTakeaways || []).slice(0, 3).map((t) => `  - ${t}`);
      const faqs = (article.faqs || []).slice(0, 3).map(
        (faq) => `  - Q: ${faq.question} A: ${faq.answer}`,
      );
      const sourceLine = (article.sources || [])
        .slice(0, 4)
        .map((s) => `${s.label} (${s.href})`)
        .join("; ");

      return [
        `### ${article.title}`,
        `- URL: ${absoluteUrl(`/blog/${article.slug}`)}`,
        `- Category: ${article.category} | Published: ${article.date}${article.updatedDate ? ` | Updated: ${article.updatedDate}` : ""}`,
        `- Direct Answer: ${answer}`,
        ...(bullets.length ? ["- Key Facts:", ...bullets] : []),
        ...(faqs.length ? ["- Top FAQs:", ...faqs] : []),
        ...(sourceLine ? [`- Verified Sources: ${sourceLine}`] : []),
        "",
      ];
    }),
    `## Visual Web Stories (${webStories.length} AMP Guides)`,
    ...webStories.map(
      (story) =>
        `- [${story.title}](${absoluteUrl(`/web-stories/${story.slug}`)}) (${story.category}, ${story.updatedDate || story.date}): ${story.description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
