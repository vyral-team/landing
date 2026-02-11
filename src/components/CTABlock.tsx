import { scrollToContactWithPath } from "@/lib/scroll";

type ContactPath = "strategy" | "review";

interface CTABlockProps {
  /** Single path (one button) or both paths (two buttons) */
  path?: ContactPath | "both";
  /** Custom label for single-button mode */
  label?: string;
  variant?: "default" | "compact";
}

const DEFAULT_LABELS: Record<ContactPath, string> = {
  strategy: "Schedule a Strategy Call",
  review: "Request a Technical Review",
};

export function CTABlock({
  path = "both",
  label,
  variant = "default",
}: CTABlockProps) {
  const isCompact = variant === "compact";

  if (path === "strategy" || path === "review") {
    const buttonLabel = label ?? DEFAULT_LABELS[path];
    return (
      <div className={isCompact ? "mt-8" : "mt-12 flex flex-col items-center"}>
        <button
          type="button"
          onClick={() => scrollToContactWithPath(path)}
          className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-900 px-8 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
        >
          {buttonLabel}
        </button>
      </div>
    );
  }

  return (
    <div className={isCompact ? "mt-8" : "mt-12 flex flex-col items-center gap-4"}>
      <button
        type="button"
        onClick={() => scrollToContactWithPath("strategy")}
        className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-900 px-8 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
      >
        Schedule a Strategy Call
      </button>
      <button
        type="button"
        onClick={() => scrollToContactWithPath("review")}
        className={`inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 bg-transparent px-8 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 ${
          isCompact ? "mt-2" : ""
        }`}
      >
        Request a Technical Review
      </button>
    </div>
  );
}
