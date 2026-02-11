const dontList = [
  "We do not overbuild before profitability.",
  "We do not scale before validation.",
  "We do not introduce complexity before it earns its place.",
];

const optimizeFor = [
  "Solving the underlying constraint",
  "Fast value realization",
  "Capital efficiency",
  "Architectural integrity",
  "Future flexibility",
];

export function HowWeThink() {
  return (
    <section
      id="how-we-think"
      className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          How We Think
        </h2>
        <p className="mt-6 text-zinc-600">
          Across engagements, the pattern is consistent:
        </p>
        <ul className="mt-4 space-y-2">
          {dontList.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-zinc-600">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-zinc-600">
          We optimize for:
        </p>
        <ul className="mt-4 space-y-2">
          {optimizeFor.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-zinc-600">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 font-medium text-zinc-900">
          We build systems that create measurable impact quickly — without
          compromising long-term leverage.
        </p>
      </div>
    </section>
  );
}
