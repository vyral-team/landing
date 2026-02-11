import { Link } from "react-router-dom";

const points = [
  "AI can write code; it cannot design your business architecture.",
  "AI lowers the cost of code; it does not lower the cost of bad decisions.",
  "Anyone can prompt AI; very few can architect systems that compound.",
];

export function WhyAI() {
  return (
    <section
      id="why-ai"
      className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Why Not Just Use AI?
        </h2>
        <div className="mt-10 space-y-6">
          {points.map((point, i) => (
            <p key={i} className="text-zinc-700">
              {point}
            </p>
          ))}
        </div>
        <p className="mt-10 font-medium text-zinc-900">
          We use AI aggressively — under executive technical judgment.
        </p>
        <Link
          to="/leverage"
          className="mt-6 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
        >
          Where we use AI, where we don&apos;t, and why →
        </Link>
      </div>
    </section>
  );
}
