import { cases } from "@/data/cases";

export const SITE_URL = "https://vyral.info";
export const SITE_NAME = "Vyral";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
};

/**
 * One entry per indexable page. Used by the build-time prerender (static HTML,
 * sitemap) and by <RouteHead /> to keep the tab title/description in sync on
 * client-side navigation.
 */
export const staticRoutes: RouteMeta[] = [
  {
    path: "/",
    title: "Vyral — Technical Strategy & Execution Partner",
    description:
      "Vyral is a technical strategy and execution partner for founders and operators who know technology should be doing more — but don't want to build the wrong thing.",
  },
  {
    path: "/projects",
    title: "Projects & Case Studies | Vyral",
    description:
      "How Vyral has helped healthcare, fintech and consumer teams cut manual work, ship MVPs and turn technology into revenue — real outcomes, not slideware.",
  },
  {
    path: "/what-we-build",
    title: "What We Build — AI Automation, Platforms & MVPs | Vyral",
    description:
      "AI workflow automation, internal tools, compliant healthcare software and production MVPs — built by a senior team that starts with the business problem.",
  },
  {
    path: "/team",
    title: "Team | Vyral",
    description:
      "Meet the senior engineers and operators behind Vyral's technical strategy and delivery work.",
  },
  {
    path: "/overview",
    title: "How Vyral Works | Vyral",
    description:
      "Vyral's engagement model: strategy first, then execution — so you build the right thing with a team accountable for outcomes.",
  },
  {
    path: "/leverage",
    title: "AI Leverage for Operators | Vyral",
    description:
      "Where AI actually creates leverage in an operating business — and how Vyral helps teams adopt it without building the wrong thing.",
  },
];

export const caseRoutes: RouteMeta[] = cases.map((c) => ({
  path: `/projects/${c.slug}`,
  title: `${c.title} — Case Study | Vyral`,
  description: `${c.outcome}. ${c.why}`.slice(0, 300),
}));

export const allRoutes: RouteMeta[] = [...staticRoutes, ...caseRoutes];

export function getRouteMeta(pathname: string): RouteMeta {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return allRoutes.find((r) => r.path === clean) ?? staticRoutes[0];
}

export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
