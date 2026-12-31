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
  websiteSocial,
  websiteId,
  businessId,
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
  "@id": businessId,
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
    streetAddress: "171, MCC - 2, Gmada Aerocity",
    addressLocality: "Sahibzada Ajit Singh Nagar, Matran",
    addressRegion: "Punjab",
    postalCode: "140306",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "30.6371",
    longitude: "76.7582",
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
  sameAs: [contact.googleProfileUrl],
  areaServed: [
    "Mohali",
    "Aerocity Mohali",
    "IT City Mohali (Sectors 66B, 82A, 83A, 101A)",
    "Airport Road (PR-7), Mohali",
    "Aerotropolis, Mohali",
    "Sectors 88 and 89, Mohali",
    "TDI City Mohali (Sectors 117, 118, 119) and Gillco Valley (Sector 127)",
    "Dharamgarh and Expo Extension, Mohali",
    "Banur-Tepla Corridor, S.A.S. Nagar",
    "Dera Bassi and Lalru (NH-152 Chandigarh–Ambala Highway)",
    "Rajpura",
    "Kharar (Sector 115 and Sunny Enclave)",
    "Zirakpur (PR-7, VIP Road, Peer Muchalla, Gazipur)",
    "New Chandigarh (Eco City 1 to 4, Kansal, Mullanpur)",
  ].map((name) => ({
    "@type": "Place",
    name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Sahibzada Ajit Singh Nagar, Punjab, India",
    },
  })),
  knowsAbout: [
    "Property consultants in Mohali",
    "Property dealers in Mohali",
    "GMADA plot transfers, UPN verification and allotment checks",
    "Punjab Stamp Act registration fees, Easy Registry and S.A.S. Nagar collector rates",
    "Punjab blood-relation property transfer (0% stamp duty), Gift Deeds and PLRS Intkal",
    "TDI City Sectors 117–119, Gillco Valley Sector 127 and Kharar residential rates",
    "Dera Bassi and Lalru (NH-152) flats, township plots and warehousing CLU checks",
    "Punjab RERA project search and Occupancy Certificate verification",
    "NRI property FEMA rules and Income-tax Act 2025 TDS in Punjab",
    "Expo City Mohali, Banur-Tepla industrial land and Eco City 4 Kansal",
    "Aero City Zirakpur PR-7 vs GMADA Aerocity Mohali 3 BHK comparison",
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
  other: {
    "geo.region": "IN-PB",
    "geo.placename": "Sahibzada Ajit Singh Nagar (Mohali), Punjab",
    "geo.position": "30.6371;76.7582",
    ICBM: "30.6371, 76.7582",
  },
  ...websiteSocial(
    "/",
    "Property Consultants in Mohali",
    "Compare homes, plots and commercial property in Aerocity, IT City, Kharar, Zirakpur and New Chandigarh with local advisors in Mohali.",
    "/images/vedang-properties-areas-we-serve-landscape.webp",
    "Mohali and the surrounding areas served by Vedang Properties",
  ),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  inLanguage: "en-IN",
  url: siteUrl,
  name: "Vedang Properties",
  description:
    "Property consultants in Mohali for residential homes, plots, commercial property, and buyer/seller guidance.",
  publisher: {
    "@id": businessId,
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

