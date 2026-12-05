"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getClickAction, getContentTarget, trackSiteEvent } from "@/data/analytics";

export function SiteAnalytics({
  storyArticlePaths,
}: {
  storyArticlePaths: Record<string, string>;
}) {
  const pathname = usePathname();
  const lastStoryArticle = useRef<string | null>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("a[href], button[data-analytics-action]");
      if (!control) return;
      if (event.type === "auxclick" && !(control instanceof HTMLAnchorElement)) return;
      const action = getClickAction(control, window.location.origin);
      if (!action) return;

      const placement = control.closest("[data-analytics-placement], header, footer, aside");
      const contentTarget = getContentTarget(action, control);
      trackSiteEvent("site_cta_click", {
        cta_action: action,
        cta_placement:
          placement?.getAttribute("data-analytics-placement") ??
          placement?.tagName.toLowerCase() ??
          "page_content",
        ...(contentTarget ? { cta_target: contentTarget } : {}),
      });
    }

    document.addEventListener("click", handleClick, true);
    document.addEventListener("auxclick", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("auxclick", handleClick, true);
    };
  }, []);

  useEffect(() => {
    const story = new URLSearchParams(window.location.search).get("from_story");
    if (!story || !Object.hasOwn(storyArticlePaths, story) || storyArticlePaths[story] !== pathname) {
      lastStoryArticle.current = null;
      return;
    }
    const visit = `${pathname}:${story}`;
    if (lastStoryArticle.current !== visit) {
      lastStoryArticle.current = visit;
      trackSiteEvent("story_article_visit", { story_slug: story });
    }
  }, [pathname, storyArticlePaths]);

  return null;
}
