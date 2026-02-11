import { Button } from "@/components/ui/button";
import { scrollToContactWithPath, scrollToSection } from "@/lib/scroll";

export function Hero() {
  return (
    <section className="border-b border-zinc-200 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-semibold leading-tight text-zinc-900 md:text-5xl lg:text-6xl">
          Technology Should Be an Asset — Not a Guess.
        </h1>
        <p className="mt-6 text-lg text-zinc-600 md:text-xl">
          Vyral is a technical strategy and execution partner for founders and
          operators who know technology should be doing more — but don&apos;t want
          to build the wrong thing.
        </p>
        <p className="mt-4 text-sm text-zinc-500">
          We pair premium US-based technical leadership with premium global
          execution talent, using AI in our workflows to accelerate outcomes.
        </p>
        <p className="mt-3 text-sm text-zinc-500">
          We measure our work by outcomes — not features shipped.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={() => scrollToContactWithPath("strategy")}
          >
            Schedule a Strategy Call
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => scrollToSection("model")}
          >
            See If We&apos;re a Fit
          </Button>
        </div>
      </div>
    </section>
  );
}
