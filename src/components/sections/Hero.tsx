import { Button } from "@/components/ui/button";
import { scrollToContactWithPath, scrollToSection } from "@/lib/scroll";

export function Hero() {
  return (
    <section className="border-b border-zinc-200 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-semibold leading-tight text-zinc-900 md:text-5xl lg:text-6xl">
          Technology as Your Leverage.
        </h1>
        <p className="mt-6 text-lg text-zinc-600 md:text-xl">
          Vyral is a technical strategy and execution partner for founders and
          operators who want technology that drives outcomes — not just ships features.
        </p>
        <p className="mt-4 text-sm text-zinc-500">
          Premium US-based leadership. Premium global execution. AI-accelerated workflows.
          We build systems that create measurable leverage.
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
