import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ContactForm } from "@/components/ContactForm";
import { scrollToContactWithPath, getContactPath, clearContactPath, CONTACT_PATH_EVENT, type ContactPath } from "@/lib/scroll";

const EMAIL_PLACEHOLDER = "mailto:vyralteam@vyral.info";

const ENGAGEMENT_OPTIONS: {
  path: ContactPath;
  title: string;
  shortDesc: string;
  buttonLabel: string;
  example: string;
}[] = [
  {
    path: "strategy",
    title: "Strategy Call",
    shortDesc: "Focused on business, product, and marketing decisions. You're not sure what to build, how to prioritize, or where to start. We'll have a conversation and help shape the path.",
    buttonLabel: "Schedule a Strategy Call",
    example:
      "You're a founder with several ideas. You don't know which to pursue first, what to buy vs. build, or how to sequence investments. You need someone to talk it through with.",
  },
  {
    path: "review",
    title: "Technical Review",
    shortDesc: "Focused on product, tech, and budget. You have something defined and want an independent assessment of how to best build it before you commit.",
    buttonLabel: "Request a Technical Review",
    example:
      "You're a business owner who wants to build an app or website to solve a workflow problem worth $50K to your business. You think you know what you need, but you're not sure how to best build it or whether your approach is sound.",
  },
];

const SELECTION_DESCRIPTIONS: Record<ContactPath, string> = {
  strategy:
    "Fill out the form below to schedule your strategy call. We'll reach out to talk through your situation and help shape the conversation.",
  review:
    "Fill out the form below to request a technical review. We'll send a detailed assessment of your project or technical question.",
};

export function Footer() {
  // Start from the default so prerendered HTML and first client render match;
  // pick up a path chosen on another page once mounted.
  const [path, setPath] = useState<ContactPath>("strategy");

  useEffect(() => {
    const saved = getContactPath();
    if (saved) {
      clearContactPath();
      setPath(saved);
    }
  }, []);

  useEffect(() => {
    const handlePathChange = (e: Event) => {
      setPath((e as CustomEvent<ContactPath>).detail);
    };
    window.addEventListener(CONTACT_PATH_EVENT, handlePathChange);
    return () => window.removeEventListener(CONTACT_PATH_EVENT, handlePathChange);
  }, []);

  return (
    <footer
      id="contact"
      className="border-t border-zinc-200 bg-zinc-50 scroll-mt-20"
      role="contentinfo"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
            Empower your business with Vyral technology.
          </h2>
          <p className="mt-4 text-zinc-600">
            Choose how you&apos;d like to engage:
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-6 sm:flex-row sm:justify-center sm:gap-8">
            {ENGAGEMENT_OPTIONS.map((opt) => {
              const isSelected = path === opt.path;
              return (
                <button
                  key={opt.path}
                  type="button"
                  onClick={() => {
                    setPath(opt.path);
                    scrollToContactWithPath(opt.path);
                  }}
                  className={`rounded-lg border p-6 text-left shadow-sm transition-colors ${
                    isSelected ? "border-zinc-900 bg-zinc-900" : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <h3 className={`font-semibold ${isSelected ? "text-white" : "text-zinc-900"}`}>
                    {opt.title}
                  </h3>
                  <p className={`mt-2 text-sm ${isSelected ? "text-zinc-300" : "text-zinc-600"}`}>
                    {opt.shortDesc}
                  </p>
                  <p className={`mt-3 text-xs italic ${isSelected ? "text-zinc-400" : "text-zinc-500"}`}>
                    {opt.example}
                  </p>
                  <span
                    className={`mt-4 inline-flex h-10 items-center justify-center rounded-md px-5 text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-white text-zinc-900"
                        : "bg-zinc-900 text-white"
                    }`}
                  >
                    {opt.buttonLabel}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-zinc-600">
            {SELECTION_DESCRIPTIONS[path]}
          </p>
        </div>

        <div className="mt-12">
          <ContactForm path={path} />
        </div>

        <p className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm">
            <a
              href={EMAIL_PLACEHOLDER}
              className="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline"
            >
              vyralteam@vyral.info
            </a>
        </p>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 md:flex-row">
          <Link to="/" className="font-serif text-sm font-semibold text-zinc-900">
            Vyral
          </Link>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link to="/" className="hover:text-zinc-700">Home</Link>
            <Link to="/projects" className="hover:text-zinc-700">Projects</Link>
            <Link to="/what-we-build" className="hover:text-zinc-700">What We Build</Link>
            <Link to="/overview" className="hover:text-zinc-700">Overview</Link>
            <Link to="/leverage" className="hover:text-zinc-700">Leverage</Link>
            <Link to="/team" className="hover:text-zinc-700">Team</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
