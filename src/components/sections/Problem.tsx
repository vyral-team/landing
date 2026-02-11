const bullets = [
  "What to build — and what not to build",
  "What to automate vs. what to keep manual",
  "What to buy vs. what to build",
  "How systems connect and where they break",
  "How to avoid expensive mistakes",
];

export function Problem() {
  return (
    <section className="border-b border-zinc-200 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Most businesses don&apos;t need more developers. They need technical
          judgment.
        </h2>
        <p className="mt-6 text-zinc-600">
          Across healthcare, fintech, and marketplace platforms, Vyral focuses
          on identifying the real constraint before building the visible
          solution. We solve the underlying problem — not just the requested
          feature.
        </p>
        <ul className="mt-10 space-y-4">
          {bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-3 border-b border-zinc-100 pb-4 last:border-0 last:pb-0"
            >
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
                aria-hidden
              />
              <span className="text-zinc-600">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
