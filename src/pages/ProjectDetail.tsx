import { Link, useParams } from "react-router-dom";
import { getCaseBySlug } from "@/data/cases";
import { CTABlock } from "@/components/CTABlock";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const caseStudy = slug ? getCaseBySlug(slug) : undefined;

  if (!caseStudy) {
    return (
      <article className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-2xl font-semibold text-zinc-900">
            Project not found
          </h1>
          <Link to="/projects" className="mt-4 inline-block text-zinc-600 underline-offset-4 hover:underline">
            ← Back to Our Work
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="mb-8 inline-block text-sm text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline"
        >
          ← Back to Our Work
        </Link>

        <header>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900 md:text-4xl">
            {caseStudy.title}
          </h1>
          <p className="mt-4 text-lg font-medium text-zinc-700">
            {caseStudy.outcome}
          </p>
        </header>

        <div className="mt-12 space-y-12 text-zinc-600">
          <p>{caseStudy.context}</p>

          {caseStudy.situation && (
            <section>
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                The situation
              </h2>
              <p className="mt-4">{caseStudy.situation}</p>
            </section>
          )}

          {caseStudy.approach && (
            <section>
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                Our approach
              </h2>
              <p className="mt-4">{caseStudy.approach}</p>
              {caseStudy.approachBullets && caseStudy.approachBullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {caseStudy.approachBullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {(caseStudy.results || (caseStudy.resultBullets && caseStudy.resultBullets.length > 0)) && (
            <section>
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                Results
              </h2>
              {caseStudy.resultBullets && caseStudy.resultBullets.length > 0 ? (
                <>
                  {caseStudy.resultBulletsIntro && (
                    <p className="mt-4 font-medium text-zinc-900">{caseStudy.resultBulletsIntro}</p>
                  )}
                  <ul className="mt-2 space-y-2">
                    {caseStudy.resultBullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              {caseStudy.results && <p className="mt-4">{caseStudy.results}</p>}
            </section>
          )}

          {caseStudy.punchline && (
            <p className="font-medium text-zinc-900">{caseStudy.punchline}</p>
          )}

          {caseStudy.impact && (
            <section>
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                Impact
              </h2>
              <p className="mt-4">{caseStudy.impact}</p>
            </section>
          )}

          {caseStudy.highlights && caseStudy.highlights.length > 0 && (
            <section>
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                At a glance
              </h2>
              <ul className="mt-4 space-y-2">
                {caseStudy.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {caseStudy.link && (
            <p>
              <a
                href={caseStudy.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
              >
                Explore the live system: {caseStudy.link.replace("https://", "").replace("www.", "")}
              </a>
            </p>
          )}
        </div>

        <div className="mt-16 border-t border-zinc-200 pt-12">
          <p className="mb-6 font-medium text-zinc-900">
            Have a similar challenge? Let&apos;s talk.
          </p>
          <CTABlock path="review" variant="compact" />
        </div>
      </div>
    </article>
  );
}
