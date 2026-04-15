import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePostHog } from "@posthog/react";

/** Dedupe React Strict Mode double-invoke in dev (same URL back-to-back). */
let lastPageviewHref = "";
let lastPageviewAt = 0;
const STRICT_DEDUPE_MS = 120;

/**
 * Emits PostHog $pageview on client-side navigations. Required with HashRouter
 * because automatic history-based pageviews do not track hash route changes.
 */
export function PosthogPageviews() {
  const location = useLocation();
  const posthog = usePostHog();

  useEffect(() => {
    const href = window.location.href;
    const now = Date.now();
    if (
      href === lastPageviewHref &&
      now - lastPageviewAt < STRICT_DEDUPE_MS
    ) {
      return;
    }
    lastPageviewHref = href;
    lastPageviewAt = now;

    posthog.capture("$pageview", {
      $current_url: href,
    });
  }, [location, posthog]);

  return null;
}
