export type CaseStudy = {
  slug: string;
  title: string;
  outcome: string;
  context: string;
  why: string;
  link?: string;
  /** Extended content for project detail page */
  situation?: string;
  approach?: string;
  approachBullets?: string[];
  results?: string;
  resultBullets?: string[];
  resultBulletsIntro?: string;
  highlights?: string[];
  punchline?: string;
  impact?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "documiner",
    title: "Documiner",
    outcome: "10x reduction in manual processing",
    context:
      "Healthcare billing teams were spending significant time on repetitive document entry and correction. We redesigned the structure of the workflow itself — by simplifying how data was defined, extracted, and triggered.",
    why: "Operational leverage increased without increasing headcount — in a regulated healthcare environment.",
    situation:
      "Healthcare billing teams were spending significant time on repetitive document entry and correction. Documents arrived from multiple sources with inconsistent formats. The obvious path would have been incremental automation layered onto inefficient workflows.",
    approach:
      "Instead, we redesigned the structure of the workflow itself. By simplifying how data was defined, extracted, and triggered:",
    approachBullets: [
      "Manual data entry time decreased by ~10x",
      "Administrative correction cycles dropped significantly",
      "Billing throughput increased",
      "Compliance integrity was maintained",
    ],
    punchline: "We did not automate the chaos. We removed it.",
    impact:
      "Operational leverage increased without increasing headcount — in a regulated healthcare environment.",
    highlights: [
      "Workflow redesign before automation",
      "~10x reduction in manual data entry time",
      "Reduced correction cycles and increased throughput",
      "Compliance maintained (HIPAA, audit trails)",
    ],
  },
  {
    slug: "rent-to-own-fintech",
    title: "Rent-to-Own Fintech Platform",
    outcome: "From pre-seed concept to $20K+ monthly revenue",
    context:
      "We partnered at the earliest stage with a founder building a rent-to-own financial platform. Our involvement extended beyond development — we helped shape the business model, designed the system architecture, built the MVP, and personally hired every engineer.",
    why: "Revenue traction with disciplined burn. Independent team continuity. Architecture aligned with long-term survivability.",
    situation:
      "We partnered at the earliest stage with a founder building a rent-to-own financial platform. Our involvement extended beyond development.",
    approach: "We:",
    approachBullets: [
      "Helped shape the business model from conception",
      "Designed the system architecture",
      "Built the MVP",
      "Personally hired every engineer",
      "Embedded architectural discipline into the team",
      "Structured the engineering organization to operate independently",
    ],
    results: "",
    resultBulletsIntro: "The platform:",
    resultBullets: [
      "Reached $20K+ in monthly recurring revenue (~$240K+ annualized run rate)",
      "Secured pre-seed capital",
      "Continued operating with a self-sustaining internal team",
    ],
    punchline: "We did not just deliver code. We built the engineering foundation.",
    impact:
      "Revenue traction with disciplined burn. Independent team continuity. Architecture aligned with long-term survivability.",
    highlights: [
      "Pre-seed advisory from conception to MVP",
      "$20K+ MRR before raising",
      "Hired and embedded full engineering team",
      "Raised pre-seed on traction",
    ],
  },
  {
    slug: "lets-hang",
    title: "Let's Hang!",
    outcome: "Full platform built in 1 year, now hosting tens of thousands of events",
    context:
      "The event technology space is dominated by established competitors valued in the hundreds of millions. Vyral architected and built Let's Hang! — a multi-tenant, automation-first event platform with web and mobile apps — in one year. It now hosts tens of thousands of events annually, at a fraction of traditional build cost.",
    why: "Full-scale platform in 12 months. Real-world scale. Competing with heavily capitalized players without enterprise-level burn.",
    link: "https://www.letshang.app",
    situation:
      "The event technology space is dominated by competitors valued in the hundreds of millions. Vyral was asked to build Let's Hang! — a multi-tenant, automation-first event platform with web and mobile apps — designed to compete in that market.",
    approach:
      "We built the full platform in one year. The system includes:",
    approachBullets: [
      "Web and mobile applications, built in parallel",
      "Multi-tenant architecture scaling to tens of thousands of events",
      "Multi-role user flows (hosts, attendees, organizers)",
      "Ticketed and non-ticketed workflows",
      "Automation-driven event management",
      "Extensible infrastructure for ongoing growth",
    ],
    results:
      "Today the platform hosts tens of thousands of events annually. Unlike heavily capitalized competitors, it was built in one year with disciplined architectural leverage and cost efficiency.",
    resultBulletsIntro: "One year to launch. Now:",
    resultBullets: [
      "Tens of thousands of events hosted annually",
      "Web and mobile apps in production",
      "Competing with platforms valued in the hundreds of millions",
      "Ongoing iteration grounded in real-world usage",
    ],
    punchline: "We built a full-scale event platform in one year. It now hosts tens of thousands of events.",
    impact:
      "Full-scale platform delivered in 12 months. Real-world validation at meaningful scale. Competitive performance without enterprise-level burn.",
    highlights: [
      "Full platform built in 1 year",
      "Tens of thousands of events hosted annually",
      "Web and mobile apps in production",
      "Built at a fraction of typical platform cost",
      "Competing with platforms valued in the hundreds of millions",
    ],
  },
  {
    slug: "nplb",
    title: "NPLB (Healthcare Operations & Compliance)",
    outcome: "From 6-month plan to live system in 14 days",
    context:
      "We were initially brought in for a defined feature request — estimated internally as a 6-month build. Before building, we asked: Why is this needed? Our review uncovered deeper structural issues: patient workflow breakdowns, revenue leakage, HIPAA compliance gaps, cross-domain tracking failures.",
    why: "Rapid deployment. Immediate financial recovery. Compliance stabilization. Long-term operational clarity.",
    situation:
      "We were initially brought in for a defined feature request — estimated internally as a 6-month build. Before building, we asked: Why is this needed?",
    approach:
      "Our review uncovered deeper structural issues: patient workflow breakdowns across hospitals, revenue leakage, HIPAA compliance gaps, cross-domain tracking failures. Instead of executing the requested task in isolation, we:",
    approachBullets: [
      "Identified and patched compliance vulnerabilities",
      "Rebuilt core workflow tracking",
      "Addressed the structural constraint",
      "Deployed a focused 80% solution targeting the real problem",
    ],
    results:
      "Within weeks: hundreds of thousands in revenue were protected or recovered.",
    resultBulletsIntro: "Within 14 days:",
    resultBullets: [
      "The system was live",
      "Patient gaps were closed",
      "Compliance risks were mitigated",
      "Revenue leakage began reversing",
    ],
    highlights: [
      "14-day deployment (vs. 6-month estimate)",
      "HIPAA gaps identified and patched first",
      "Hundreds of thousands in revenue protected/recovered",
    ],
    punchline: "The original 6-month build would have treated symptoms. We addressed the cause.",
    impact:
      "Rapid deployment. Immediate financial recovery. Compliance stabilization. Long-term operational clarity.",
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}
