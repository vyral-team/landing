import { Link } from "react-router-dom";

const services = [
  "Technical Strategy & Architecture",
  "Modernization & Automation",
  "Product Engineering (MVP to scale)",
  "Compliance-aware systems (HIPAA comfortable)",
];

export function Services() {
  return (
    <section
      id="services"
      className="border-b border-zinc-200 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Offering
        </h2>
        <p className="mt-6 text-zinc-600">
          We take on a limited number of engagements at a time. Each project is staffed with senior practitioners who work directly with leadership—no junior bench, no handoffs. Our clients are organizations that treat technology as a strategic asset rather than a cost center, and are prepared to invest accordingly.
        </p>
        <ul className="mt-10 space-y-3">
          {services.map((s, i) => (
            <li
              key={i}
              className="flex items-center gap-3 border-b border-zinc-100 pb-3 last:border-0 last:pb-0"
            >
              <span
                className="size-1 shrink-0 rounded-full bg-zinc-400"
                aria-hidden
              />
              <span className="text-zinc-600">{s}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/overview"
          className="mt-10 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
        >
          Full consulting overview →
        </Link>
      </div>
    </section>
  );
}
