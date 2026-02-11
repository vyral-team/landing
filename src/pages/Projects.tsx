import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cases } from "@/data/cases";

export function Projects() {
  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900 md:text-4xl">
            Our Work
          </h1>
          <p className="mt-4 text-zinc-600">
            Impact-first. Measurable outcomes and the reasoning behind decisions.
          </p>
        </header>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {cases.map((c) => (
            <Link key={c.slug} to={`/projects/${c.slug}`}>
              <Card className="border-zinc-200 transition-shadow hover:shadow-md">
                <CardHeader>
                  <h2 className="font-serif text-xl font-semibold text-zinc-900">
                    {c.title}
                  </h2>
                  <p className="font-medium text-zinc-700">{c.outcome}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-zinc-600">{c.context}</p>
                  <p className="mt-4 text-sm text-zinc-500 italic">
                    Why it mattered: {c.why}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-zinc-700 underline-offset-4">
                    Read more →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
