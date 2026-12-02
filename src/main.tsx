import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { PostHogProvider } from "@posthog/react";
import type { PostHogConfig } from "posthog-js";
import App from "./App";
import "./index.css";

const posthogOptions: Partial<PostHogConfig> = {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
  ...(import.meta.env.VITE_PUBLIC_POSTHOG_UI_HOST
    ? { ui_host: import.meta.env.VITE_PUBLIC_POSTHOG_UI_HOST }
    : {}),
  defaults: "2026-01-30",
  person_profiles: "identified_only",
  // Manual $pageview via PosthogPageviews (one per route change).
  capture_pageview: false,
};

// Old links used hash routes (vyral.info/#/projects). Move them to real paths.
let redirectedFromHash = false;
if (window.location.hash.startsWith("#/")) {
  const legacy = window.location.hash.slice(1);
  window.history.replaceState(null, "", legacy);
  redirectedFromHash = true;
}

const app = (
  <StrictMode>
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN}
      options={posthogOptions}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PostHogProvider>
  </StrictMode>
);

const container = document.getElementById("root")!;
// Pages are prerendered at build time; hydrate them unless the HTML was
// served for a different URL (SPA fallback or a legacy hash redirect).
const prerenderedPath = container.dataset.prerenderedPath;
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
if (container.hasChildNodes() && !redirectedFromHash && prerenderedPath === currentPath) {
  hydrateRoot(container, app);
} else {
  container.innerHTML = "";
  createRoot(container).render(app);
}
