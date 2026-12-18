const normalizeSiteUrl = (value?: string) => {
  if (!value) {
    return undefined;
  }

  return value.startsWith("http") ? value : `https://${value}`;
};

export const siteUrl = new URL(
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  "https://vedangproperties.in",
).origin;

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();
export const businessId = absoluteUrl("/#localbusiness");
export const websiteId = absoluteUrl("/#website");

export function websiteSocial(path: string, title: string, description: string, image: string, alt: string) {
  const social = {
    title: `${title} | Vedang Properties`,
    description,
    images: [{ url: absoluteUrl(image), alt }],
  };
  return {
    openGraph: {
      ...social,
      url: absoluteUrl(path),
      siteName: "Vedang Properties",
      locale: "en_IN",
      type: "website" as const,
    },
    twitter: { ...social, card: "summary_large_image" as const },
  };
}

export function policyMetadata(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...websiteSocial(path, title, description, "/images/vedang-logo-card.png", "Vedang Properties Mohali"),
  };
}

export function articleDateTime(value?: string) {
  if (!value) return undefined;

  // Editorial dates are calendar dates in India, regardless of the build host.
  const day = new Date(`${value} UTC`);
  if (!Number.isFinite(day.getTime())) return undefined;
  return `${day.toISOString().slice(0, 10)}T00:00:00+05:30`;
}

export const discoverRobotsMetadata = {
  index: true,
  follow: true,
  "max-image-preview": "large" as const,
  "max-snippet": -1,
  "max-video-preview": -1,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const rssFeedAlternateTypes = {
  "application/rss+xml": [
    {
      url: "/feed.xml",
      title: "Vedang Properties — Mohali Real Estate Guides & Market Notes RSS",
    },
  ],
};

export const coreSeoKeywords = [
  "Vedang Properties",
  "property consultants in Mohali",
  "property consultant in Mohali",
  "property dealers in Mohali",
  "property dealer Mohali",
  "best property dealers in Mohali",
  "best property dealer in Mohali",
  "real estate consultant in Mohali",
  "real estate agent in Mohali",
  "property dealer in Aerocity Mohali",
  "Aerocity Mohali property consultant",
  "aero city zirakpur",
  "ready to move 3 BHK in Aero City Zirakpur",
  "Aerotropolis Mohali plots",
  "commercial plots for sale in Mohali",
  "registry fee in punjab 2026",
  "NRI property Mohali Punjab",
  "NRI selling property TDS Form 128 Form 141",
  "NRI Power of Attorney Mohali",
  "residential property consultant Mohali",
  "commercial property consultant Mohali",
  "plot dealer in Mohali",
  "Kharar property consultant",
  "Zirakpur property consultant",
  "New Chandigarh property consultant",
  "flats in Zirakpur PR-7",
  "ready to move flats in Zirakpur",
  "flats in Kharar Sector 115",
  "plots in Kharar Sunny Enclave",
  "GMADA plot transfer fee NDC",
  "Mohali Collector Rate 2026",
  "Ambala Mohali greenfield expressway NH-205A",
  "GMADA Aerotropolis SIA 62 acres",
  "Dharamgarh Expo City Mohali",
  "PR-9 Mohali Banur Tepla",
  "Chandigarh Tricity metro DPR status",
  "Punjab RERA project check",
  "Jamabandi Punjab Fard check",
  "MC Zirakpur property tax",
];
