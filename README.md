This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The project ships the Inter variable font with its open font license. The build can load the font locally.

## Preview the articles and Web Stories

With the local server running, open `/blog` for the articles or `/web-stories` for the three tap-through guides. Each story links to its full article on the last slide. The Sectors 88 and 89 article includes the GMADA layout PDF. `/feed.xml` is the RSS feed and `/sitemap.xml` lists the article and story URLs.

## Website click tracking in GA4

| Event | What it records | Detail available in reports |
| --- | --- | --- |
| `site_cta_click` | Clicks on call, WhatsApp, contact, map, directions, Google profile and review links, plus calculator, listing, article, Web Story, and PDF links | `cta_action` (including `calculator_open`), `cta_placement`, and `cta_target` for content links |
| `enquiry_submit` | A visitor submits the website enquiry form, which attempts to open WhatsApp | `cta_placement` |
| `story_article_visit` | The destination article loads via the final Web Story link | `story_slug` |

### Set up and check the property

1. In Google Analytics, select the Vedang Properties property. Go to **Admin → Data collection and modification → Data streams**, open the web stream, and confirm the production measurement ID is `G-RK86ELKQ6C`. The website already uses the Google tag. A separate Tag Manager container is unnecessary.
2. When this release goes live, open **Enhanced measurement** in the web stream and turn off **Outbound clicks**, **Form interactions**, and **File downloads**. This avoids overlapping measurements and collection of full outgoing WhatsApp URLs. Browser-history page views can stay on. The change affects every site that shares the stream. [Google’s enhanced measurement reference](https://support.google.com/analytics/answer/9216061)
3. In **Admin → Data display → Custom definitions**, create four custom dimensions. Set **Scope** to **Event** each time and use the parameters below exactly. [Google’s custom dimensions guide](https://support.google.com/analytics/answer/14240153)

   | Dimension name | Event parameter |
   | --- | --- |
   | Button action | `cta_action` |
   | Button placement | `cta_placement` |
   | Content opened | `cta_target` |
   | Web Story | `story_slug` |

4. To test locally without mixing traffic into production, create a separate GA4 test property and web stream. Use the same Enhanced measurement settings there. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to the test stream ID in `.env.local`, restart the local server, and connect [Tag Assistant](https://tagassistant.google.com/) to the running local URL. Restore the previous setting when finished. With no override, local development sends no Google Analytics events. [Google’s DebugView guide](https://support.google.com/analytics/answer/7201382)
5. In the test property, open **Admin → Data display → DebugView**. Click a phone or WhatsApp link, open a listing, and download the Sector 88–89 PDF. Check for `site_cta_click` with the expected action. Open a Web Story from the hub and use its last-slide link to check `story_article_visit`. If you test the form, use synthetic details and a local backend without production delivery credentials. Clicks record intent, and the form event records submission. Calls completed and WhatsApp messages sent require separate confirmation outside the site.
6. When the site changes are eventually live, repeat the contact-link, PDF, and Story checks on the live domain in the production property. If form submissions are a business goal, go to **Admin → Data display → Events** and star `enquiry_submit` after it appears. Leave the general click event unstarred to keep content clicks out of your key event count. [Google’s key event guide](https://support.google.com/analytics/answer/13128484)
7. For a button report, open **Explore → Free form**. Add **Page path and screen class**, **Button action**, and **Button placement** as rows and **Event count** as values. Filter **Event name** to `site_cta_click`. Use **Content opened** to identify individual article, story, listing or PDF links. Allow 24–48 hours for newly registered dimensions to become available in reports.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
