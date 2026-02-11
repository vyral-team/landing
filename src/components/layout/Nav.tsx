import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { scrollToSection, scrollToContactWithPath } from "@/lib/scroll";

const navLinks = [
  { anchor: "how-we-think", label: "Method" },
  { anchor: "work", label: "Results" },
  { anchor: "services", label: "Offering" },
  { anchor: "team", label: "About Us" },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleSectionClick = (anchor: string) => {
    setMobileOpen(false);
    if (isHome) {
      scrollToSection(anchor);
    } else {
      navigate("/", { state: { scrollTo: anchor } });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80"
      role="banner"
    >
      <nav
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (isHome) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="font-serif text-lg font-semibold text-zinc-900"
          aria-label="Vyral - Home"
        >
          Vyral
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.anchor}
              type="button"
              onClick={() => handleSectionClick(link.anchor)}
              className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              scrollToContactWithPath("strategy");
            }}
            className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-900 px-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
          >
            Schedule a Strategy Call
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 hover:bg-zinc-100 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            className="size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "border-t border-zinc-200 bg-white md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
        role="dialog"
        aria-label="Mobile menu"
      >
        <div className="space-y-1 px-4 py-4">
          {navLinks.map((link) => (
            <button
              key={link.anchor}
              type="button"
              className="block w-full py-2 text-left text-sm text-zinc-600 hover:text-zinc-900"
              onClick={() => handleSectionClick(link.anchor)}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                scrollToContactWithPath("strategy");
              }}
              className="flex w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
            >
              Schedule a Strategy Call
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
