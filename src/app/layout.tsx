import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { MobileQuickBar } from "@/components/MobileQuickBar";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { businessHours, contact } from "@/data/site";
import { webStories } from "@/data/webStories";
import {
  absoluteUrl,
  coreSeoKeywords,
  discoverRobotsMetadata,
  rssFeedAlternateTypes,
  siteUrl,
} from "@/data/seo";
import "./globals.css";

const inter = localFont({
  // Latin subset of the bundled Inter font, including ₹ and the guide symbols.
  src: "./fonts/InterVariable-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const configuredAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const googleAnalyticsMeasurementId =
  configuredAnalyticsId ?? (process.env.NODE_ENV === "production" ? "G-RK86ELKQ6C" : "");
const analyticsEnabled = /^G-[A-Z0-9]+$/.test(googleAnalyticsMeasurementId);
const storyArticlePaths = Object.fromEntries(
  webStories.map((story) => [story.slug, `/blog/${story.articleSlug}`]),
);

export const viewport: Viewport = {
  themeColor: "#102f33",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${siteUrl}/#localbusiness`,
  name: "Vedang Properties",
  description:
    "Vedang Properties is a Mohali real estate advisory and property consultant helping buyers, sellers, and investors compare residential, plot, and commercial property options across Mohali and Tricity.",
  telephone: contact.tel,
  url: siteUrl,
  image: absoluteUrl("/images/vedang-logo-card.png"),
  logo: absoluteUrl("/images/vedang-logo-mark.png"),
  priceRange: "₹₹ - ₹₹₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Cheque, Bank Transfer, UPI",
  address: {
    "@type": "PostalAddress",
    streetAddress: "171, MCC - 2, GMADA Aerocity",
    addressLocality: "Matran, Sahibzada Ajit Singh Nagar",
    addressRegion: "Punjab",
    postalCode: "140306",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "30.6554",
    longitude: "76.8197",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: businessHours.days,
      opens: businessHours.opens,
      closes: businessHours.closes,
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: contact.tel,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Punjabi"],
  },
  sameAs: Array.from(
    new Set(
      [
        contact.googleProfileUrl,
        contact.googleMapsUrl,
        contact.googleDirectionsUrl,
        `https://wa.me/${contact.whatsapp}`,
      ].filter((item): item is string => Boolean(item)),
    ),
  ),
  areaServed: [
    "Mohali",
    "Aerocity Mohali",
    "IT City Mohali",
    "Kharar",
    "Zirakpur",
    "New Chandigarh",
  ],
  knowsAbout: [
    "property consultants in Mohali",
    "property dealers in Mohali",
    "residential property in Mohali",
    "commercial property in Mohali",
    "plots in Mohali",
    "Aerocity Mohali property",
  ],
  hasMap: contact.googleMapsUrl,
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Residential property consultation in Mohali",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Commercial property consultation in Mohali",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Plot and land consultation in Mohali",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Property Consultants in Mohali | Vedang Properties",
    template: "%s | Vedang Properties",
  },
  description:
    "Vedang Properties: local Mohali property consultants for luxury flats, GMADA plots, commercial SCOs & buyer verification in Tricity.",
  keywords: coreSeoKeywords,
  robots: discoverRobotsMetadata,
  alternates: {
    types: rssFeedAlternateTypes,
  },
  openGraph: {
    title: "Property Consultants in Mohali | Vedang Properties",
    description:
      "Local Mohali property consultants for residential homes, plots, commercial property, buyer & seller guidance across Tricity.",
    url: siteUrl,
    siteName: "Vedang Properties",
    images: [
      {
        url: absoluteUrl("/images/vedang-logo-card.png"),
        width: 1200,
        height: 630,
        alt: "Vedang Properties Mohali",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Property Consultants in Mohali | Vedang Properties",
    description:
      "Compare property options across Mohali, Aerocity, IT City, Kharar, Zirakpur, and New Chandigarh.",
    images: [absoluteUrl("/images/vedang-logo-card.png")],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Vedang Properties",
  description:
    "Property consultants in Mohali for residential homes, plots, commercial property, and buyer/seller guidance.",
  publisher: {
    "@id": `${siteUrl}/#localbusiness`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${inter.variable}`}
      suppressHydrationWarning
    >
      {analyticsEnabled ? (
        <Script id="google-analytics-config" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function gtag(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            var gaId = ${JSON.stringify(googleAnalyticsMeasurementId)};
            var canonicalHost = ${JSON.stringify(new URL(siteUrl).hostname.replace(/^www\./, ""))};
            var currentHost = location.hostname.startsWith('www.') ? location.hostname.slice(4) : location.hostname;
            var isCanonicalHost = currentHost === canonicalHost;
            if (isCanonicalHost || ${Boolean(configuredAnalyticsId)}) {
              window.gtag('config', gaId, {allow_google_signals: false, allow_ad_personalization_signals: false});
            } else {
              window['ga-disable-' + gaId] = true;
            }
          `}
        </Script>
      ) : null}
      <body
        className="flex min-h-full flex-col pb-16 font-sans lg:pb-0"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([localBusinessJsonLd, websiteJsonLd]),
          }}
        />
        {analyticsEnabled ? (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsMeasurementId}`}
            strategy="afterInteractive"
          />
        ) : null}
        <SiteAnalytics storyArticlePaths={storyArticlePaths} />
        {children}
        <MobileQuickBar />
      </body>
    </html>
  );
}

