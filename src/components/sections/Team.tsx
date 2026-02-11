import { Link } from "react-router-dom";

export function Team() {
  return (
    <section
      id="team"
      className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Who We Hire
        </h2>
        <p className="mt-6 text-zinc-600">
          Vyral hires engineers and product leaders who have built at both ends
          of the growth curve: 0→1 product creation and 1→1000 operational
          scaling.
        </p>
        <p className="mt-4 text-zinc-600">
          Our team includes professionals who have operated inside
          high-growth companies that scaled into multi-billion dollar
          enterprises, global financial institutions, regulated healthcare
          environments, and venture-backed companies through inflection points.
        </p>
        <p className="mt-4 text-zinc-600">
          We prioritize people who understand: <em>What</em> to build.{" "}
          <em>Why</em> to build it. <em>When</em> to build it. And when not to.
        </p>
        <p className="mt-4 font-medium text-zinc-900">
          Experience at scale shapes restraint. Restraint protects leverage.
        </p>
        <div className="mt-8">
          <Link
            to="/team"
            className="text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
          >
            More about our team →
          </Link>
        </div>
      </div>
    </section>
  );
}
