import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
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
  // Manual $pageview via PosthogPageviews (HashRouter + SPA navigations).
  capture_pageview: false,
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN}
      options={posthogOptions}
    >
      <HashRouter>
        <App />
      </HashRouter>
    </PostHogProvider>
  </StrictMode>
);
