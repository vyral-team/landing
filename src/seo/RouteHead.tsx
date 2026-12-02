import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl, getRouteMeta } from "@/seo/routes";

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Keeps <title>, description, canonical and og tags in sync on client-side
 * navigation. The initial values are written into each page's static HTML at
 * build time (scripts/prerender.mjs), so crawlers don't depend on this.
 */
export function RouteHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const url = canonicalUrl(meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname]);

  return null;
}
