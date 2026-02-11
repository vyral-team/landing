export function WhoWePartnerWith() {
  return (
    <section
      id="who-we-partner-with"
      className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Who We Partner With
        </h2>
        <p className="mt-6 text-zinc-600">
          We only work with a select few. We need to see that your idea or
          business is valuable and that we can work well together. When those
          conditions are met, our arrangements are flexible.
        </p>
        <ul className="mt-10 space-y-4">
          <li className="flex items-start gap-3 border-b border-zinc-200 pb-4 last:border-0 last:pb-0">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
              aria-hidden
            />
            <span className="text-zinc-600">
              <strong className="text-zinc-900">Fee-based:</strong> Standard
              engagement with clear scope and milestones.
            </span>
          </li>
          <li className="flex items-start gap-3 border-b border-zinc-200 pb-4 last:border-0 last:pb-0">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
              aria-hidden
            />
            <span className="text-zinc-600">
              <strong className="text-zinc-900">Backpay:</strong> Deferred
              compensation—we build first, get paid when you can.
            </span>
          </li>
          <li className="flex items-start gap-3 border-b border-zinc-200 pb-4 last:border-0 last:pb-0">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
              aria-hidden
            />
            <span className="text-zinc-600">
              <strong className="text-zinc-900">Equity:</strong> We take stakes
              in early-stage companies when the fit and upside make sense.
            </span>
          </li>
        </ul>
        <p className="mt-10 font-medium text-zinc-900">
          We structure deals that work for both sides. What we don&apos;t do is
          work with everyone. We partner only with founders and operators who
          value our judgment, treat us as a true partner, and are building
          something we want to stand behind.
        </p>
      </div>
    </section>
  );
}
