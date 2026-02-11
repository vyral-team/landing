const services = [
  {
    title: "Technical Strategy & Architecture",
    description: "Roadmaps, system design, and technology decisions aligned with business outcomes. We help you choose what to build, in what order, and what to defer.",
  },
  {
    title: "Modernization & Automation",
    description: "Legacy systems brought forward. Manual processes automated. We reduce technical debt while enabling new capability.",
  },
  {
    title: "Product Engineering (MVP to scale)",
    description: "From zero to first release, then from first release to production at scale. We build software that ships and evolves.",
  },
  {
    title: "Compliance-aware systems",
    description: "HIPAA-comfortable architecture and implementation. We design for audit readiness from the start.",
  },
];

export function Overview() {
  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900 md:text-4xl">
            Consulting Overview
          </h1>
          <p className="mt-4 text-lg text-zinc-600">
            How we work, what we offer, and who we work with.
          </p>
        </header>

        <div className="mt-12 space-y-12 text-zinc-600">
          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              How we work
            </h2>
            <p className="mt-4">
              We take on a limited number of engagements at a time. Each project is staffed with senior practitioners who work directly with leadership—no junior bench, no handoffs. You work with the people who make decisions and ship code.
            </p>
            <p className="mt-4">
              Engagements typically begin with a strategy call to align on goals and fit. From there, we propose a scope tied to business outcomes rather than vague deliverables. We’re not built for commodity work; we’re built for organizations that treat technology as a strategic asset.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              What we offer
            </h2>
            <ul className="mt-6 space-y-6">
              {services.map((item, i) => (
                <li key={i} className="border-b border-zinc-100 pb-6 last:border-0 last:pb-0">
                  <h3 className="font-medium text-zinc-900">{item.title}</h3>
                  <p className="mt-2 text-sm">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Who we work with
            </h2>
            <p className="mt-4">
              Our clients are founders, operators, and leadership teams who have a clear problem and are prepared to invest in solving it. We work best when there’s an engaged stakeholder on your side—someone who can make decisions, provide context, and unblock work. We don’t thrive in environments where technology is an afterthought or where the goal is to offload responsibility.
            </p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Organizations with meaningful revenue or funding, ready to scale</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Teams that want a technical partner, not a vendor</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Projects where outcomes matter more than hours logged</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              What to expect
            </h2>
            <p className="mt-4">
              Engagements are scoped to outcomes. We provide executive-level oversight and dedicated execution—strategy and delivery in one team. We use AI to accelerate implementation while keeping human judgment at the center of architecture and product decisions.
            </p>
            <p className="mt-4">
              If you’re exploring fit, the best next step is a strategy call. We’ll discuss your goals, constraints, and timeline, and determine whether we’re the right partners for this stage.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
