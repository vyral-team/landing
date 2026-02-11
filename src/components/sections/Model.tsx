import { Card, CardContent, CardHeader } from "@/components/ui/card";

const columns = [
  {
    title: "Executive-Level Oversight",
    description:
      "US-based strategy and architecture. We decide what to build, in what order, and what to defer.",
  },
  {
    title: "Dedicated Engineering Team",
    description:
      "Premium global execution talent. People who can build 0→1 and scale 1→1000.",
  },
  {
    title: "AI-Integrated Workflows",
    description:
      "Testing, automation, documentation, optimization. AI increases speed; judgment protects leverage.",
  },
];

export function Model() {
  return (
    <section
      id="model"
      className="border-b border-zinc-200 py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          Strategy. Execution. Leverage.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {columns.map((col, i) => (
            <Card key={i} className="border-zinc-200">
              <CardHeader>
                <h3 className="font-semibold text-zinc-900">{col.title}</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-zinc-600">{col.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
