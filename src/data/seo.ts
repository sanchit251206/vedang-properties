const normalizeSiteUrl = (value?: string) => {
  if (!value) {
    return undefined;
  }

  return value.startsWith("http") ? value : `https://${value}`;
};

export const siteUrl =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeSiteUrl(process.env.VERCEL_URL) ??
  "https://vedangproperties.in";

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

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
  "Punjab RERA project check",
  "Jamabandi Punjab Fard check",
  "MC Zirakpur property tax",
];
