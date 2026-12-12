type ClickAction =
  | "call"
  | "whatsapp"
  | "directions"
  | "map_open"
  | "map_load"
  | "google_profile"
  | "google_reviews"
  | "enquire"
  | "listing_open"
  | "article_open"
  | "story_open"
  | "story_browse"
  | "article_browse"
  | "listing_browse"
  | "calculator_open"
  | "pdf_download";

const explicitActions = new Set<string>([
  "map_load",
  "map_open",
  "google_reviews",
  "enquire",
]);

const contentActions = new Set<ClickAction>([
  "article_open",
  "listing_open",
  "story_open",
  "pdf_download",
]);

export function getContentTarget(action: ClickAction, element: Element) {
  if (!contentActions.has(action) || !(element instanceof HTMLAnchorElement)) return;
  const slug = element.pathname.split("/").filter(Boolean).at(-1);
  return slug && /^[a-z0-9-]+(?:\.pdf)?$/.test(slug) ? slug.slice(0, 100) : undefined;
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params: Record<string, string>,
    ) => void;
  }
}

export function trackSiteEvent(
  eventName: "site_cta_click" | "enquiry_submit" | "story_article_visit",
  params: Record<string, string>,
) {
  window.gtag?.("event", eventName, {
    ...params,
    page_location: window.location.origin + window.location.pathname,
  });
}

export function getClickAction(element: Element, origin: string): ClickAction | undefined {
  const explicitAction = element.getAttribute("data-analytics-action");
  if (explicitAction && explicitActions.has(explicitAction)) {
    return explicitAction as ClickAction;
  }
  if (!(element instanceof HTMLAnchorElement) || !element.hasAttribute("href")) return;

  if (element.protocol === "tel:") return "call";
  if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(element.hostname)) {
    return "whatsapp";
  }
  if (element.origin === origin) {
    if (element.pathname.startsWith("/downloads/") && element.pathname.endsWith(".pdf")) {
      return "pdf_download";
    }
    if (element.pathname.startsWith("/web-stories/")) return "story_open";
    if (element.pathname.startsWith("/blog/")) return "article_open";
    if (element.pathname.startsWith("/listings/")) return "listing_open";
    if (element.pathname === "/web-stories") return "story_browse";
    if (element.pathname === "/blog") return "article_browse";
    if (element.pathname === "/listings") return "listing_browse";
    if (element.pathname === "/tools/stamp-duty-calculator") return "calculator_open";
    if (element.pathname === "/contact" || element.hash === "#contact") return "enquire";
    return;
  }
  if (element.hostname === "www.google.com" || element.hostname === "maps.google.com") {
    if (element.pathname.startsWith("/maps/dir")) return "directions";
    if (element.pathname.startsWith("/maps")) return "map_open";
  }
  if (element.hostname === "maps.app.goo.gl") return "map_open";
  if (
    element.hostname === "share.google" ||
    element.hostname === "g.page" ||
    (element.hostname === "search.google.com" && element.pathname.startsWith("/local/"))
  ) return "google_profile";
}
