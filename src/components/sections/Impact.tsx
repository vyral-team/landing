import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CTABlock } from "@/components/CTABlock";
import { cases } from "@/data/cases";

export function Impact() {
  return (
    <section
      id="work"
      className="border-b border-zinc-200 py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Our Work
        </h2>
        <p className="mt-4 text-zinc-600">
          Impact-first. Measurable outcomes and the reasoning behind decisions.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {cases.map((c) => (
            <Link key={c.slug} to={`/projects/${c.slug}`}>
              <Card className="h-full border-zinc-200 transition-shadow hover:shadow-md">
                <CardHeader>
                  <h3 className="font-semibold text-zinc-900">{c.title}</h3>
                  <p className="text-sm font-medium text-zinc-700">{c.outcome}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-zinc-600">{c.context}</p>
                  <p className="mt-3 text-xs text-zinc-500 italic">
                    Why it mattered: {c.why}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-zinc-700 underline-offset-4">
                    Read more →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-6 text-center">
          <Link
            to="/projects"
            className="text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
          >
            View all case studies →
          </Link>
          <CTABlock path="strategy" label="Let's talk" variant="compact" />
        </div>
      </div>
    </section>
  );
}
