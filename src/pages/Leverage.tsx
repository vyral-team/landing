export function Leverage() {
  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900 md:text-4xl">
            Where We Use AI—and Where We Don&apos;t
          </h1>
          <p className="mt-4 text-lg text-zinc-600">
            AI increases leverage when the cost of error is low and iteration is fast. It becomes dangerous when decisions are consequential and review is absent. Here&apos;s how we think about the spectrum.
          </p>
        </header>

        <div className="mt-12 space-y-12 text-zinc-600">
          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              The extremes
            </h2>
            <div className="mt-6 space-y-8">
              <div>
                <h3 className="font-medium text-zinc-900">Safe end: trivial iteration</h3>
                <p className="mt-2">
                  AI is excellent for work where mistakes are cheap to fix and iteration is expected. Generating boilerplate, drafting documentation, suggesting test cases, refactoring style—these tasks benefit from AI because you can review quickly, reject what&apos;s wrong, and re-run. The cost of a bad output is a few seconds of your time. No regulatory impact. No customer-facing risk. No secrets at stake.
                </p>
                <p className="mt-4">
                  In our practice, we use AI heavily for: test generation, code documentation, migration scripts, internal tooling, and exploratory coding. The human reviews everything before it ships. The system is designed so that AI accelerates, but never decides.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-zinc-900">Danger end: consequential data, no review</h3>
                <p className="mt-2">
                  Introducing AI without review into systems that handle patient information, financial data, credentials, or decisions that affect people&apos;s rights—that&apos;s reckless. A hallucinated diagnosis. A leaked API key. A misrouted payment. The cost of error is high, irreversible, or both. AI does not have accountability. Humans do.
                </p>
                <p className="mt-4">
                  We do not pipeline protected health information, secrets, or payment data through unreviewed AI. We do not let AI make decisions that go straight to production without a human gate. The system architecture must enforce that—not policy documents that no one reads.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              The middle: context matters
            </h2>
            <p className="mt-4">
              Most real-world cases fall between the extremes. The question is not &quot;is AI allowed?&quot; but &quot;what is the cost of failure, and who checks the output?&quot;
            </p>
            <ul className="mt-6 space-y-6">
              <li className="flex flex-col gap-2">
                <span className="font-medium text-zinc-900">Generated code that ships to production</span>
                <span>
                  AI can draft implementations, but a senior engineer reviews before merge. The AI suggestion is a starting point; the human is the gate. We treat AI-generated code like contractor code—thoroughly reviewed, never trusted by default.
                </span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="font-medium text-zinc-900">Customer-facing content and copy</span>
                <span>
                  AI can draft marketing copy, support responses, or UI strings. Acceptable if a human edits and approves before publish. Not acceptable if AI output goes live without review—tone drift, factual errors, and brand mismatch are real risks.
                </span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="font-medium text-zinc-900">Data transformation and ETL</span>
                <span>
                  AI can help design pipelines or suggest transformations. The logic still needs to be verified against sample data and edge cases. For non-sensitive data, AI-assisted development is fine. For PII, PHI, or financial data, the transformation logic must be auditable and human-approved—no black boxes.
                </span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="font-medium text-zinc-900">Recommendations and search</span>
                <span>
                  AI-powered search or recommendations can improve UX, but ranking and filtering logic should be inspectable. When the system affects what users see or buy, we design for observability and allow manual overrides. &quot;The algorithm decided&quot; is not an acceptable answer when a user is harmed.
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Best practices: leverage with guardrails
            </h2>
            <p className="mt-4">
              We use AI to multiply output, not to replace judgment. The system in place—architecture, review gates, observability—is what makes that safe.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span><strong className="text-zinc-900">Match AI to consequence.</strong> Low-consequence work: AI does more, review is lighter. High-consequence work: AI assists, human decides. Never automate the deciding step on high-stakes paths.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span><strong className="text-zinc-900">Enforce review in the system, not in policy.</strong> Code review, approval workflows, staging environments—these are technical controls. &quot;Someone should check&quot; is not a control.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span><strong className="text-zinc-900">Keep sensitive data out of AI training and inference paths</strong> unless you have a formal risk assessment and controls. Default to isolation.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span><strong className="text-zinc-900">Design for auditability.</strong> When AI influences outcomes, you need to explain what happened. Logs, versioning, and reproducible pipelines matter.</span>
              </li>
            </ul>
            <p className="mt-8">
              The goal is leverage: more output per unit of human attention, without compromising safety or accountability. AI accelerates the work that fits its strength; humans own the decisions that matter.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
