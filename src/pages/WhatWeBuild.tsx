const softwareTypes = [
  "Web applications (SPAs, dashboards, portals)",
  "Mobile apps (iOS and Android)",
  "Platforms and marketplaces",
  "APIs, integrations, and data pipelines",
  "Internal tools and workflow automation",
  "Reporting and analytics systems",
];

const scopeNotes = [
  "We scope to business outcomes, not feature lists",
  "We advise on build vs. buy — and when to configure vs. customize",
  "We design for future flexibility, not over-engineering",
];

export function WhatWeBuild() {
  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900 md:text-4xl">
            What Can You Build?
          </h1>
        </header>

        <div className="mt-12 space-y-12 text-zinc-600">
          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Software — broadly
            </h2>
            <p className="mt-4">
              We build software: web apps, mobile apps, platforms, APIs,
              integrations, and automation. Websites. Dashboards. Workflow
              engines. Data pipelines. The full range of modern software that
              businesses run on.
            </p>
            <ul className="mt-6 space-y-2">
              {softwareTypes.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Software + business — not generic software
            </h2>
            <p className="mt-4">
              We focus on the intersection of software and business. We don&apos;t
              build tech for tech&apos;s sake. We build systems that create
              measurable leverage: revenue, efficiency, compliance, or
              operational clarity. Every decision is filtered through whether it
              serves the business constraint.
            </p>
            <p className="mt-4">
              That means we ask &quot;why&quot; before &quot;how.&quot; We scope to
              business outcomes, not feature lists. We advise on build vs. buy
              — and when to configure existing tools vs. custom-build.
            </p>
            <ul className="mt-4 space-y-2">
              {scopeNotes.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Working with your team — or ours
            </h2>
            <p className="mt-4">
              We work with your marketing and design teams — or bring in our own.
              We build systems to track users and understand behavior. We
              automate internal technical infrastructure to reduce overhead. We
              create ways to understand users and iterate on real value quickly,
              rather than shipping features blindly.
            </p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>User tracking and analytics that inform decisions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Internal infrastructure automation to cut overhead</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Feedback loops to learn from users and iterate fast</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>Collaboration with marketing and design — or we source them</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Hardware
            </h2>
            <p className="mt-4">
              We are not hardware experts — yet. We focus on software: the logic,
              data, and interfaces that sit on top of systems. That said, we
              regularly work with hardware teams when software needs to integrate
              with devices, sensors, or physical infrastructure. We can own the
              software layer, design APIs and data flows, and collaborate with
              hardware engineers on the handoff.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              What we don&apos;t do
            </h2>
            <p className="mt-4">
              We don&apos;t do purely creative work (brand design, content
              strategy) — though we work alongside those teams. We don&apos;t do
              managed hosting or DevOps-as-a-service as a standalone offering;
              we build systems that can run anywhere. And we don&apos;t take on
              projects where the primary goal is &quot;we need a website&quot;
              without a clear business outcome. We&apos;re built for founders and
              operators who need technical leverage — not just a presence.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
