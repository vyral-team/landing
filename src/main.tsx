import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import posthog from "posthog-js";
import App from "./App";
import "./index.css";

posthog.init("phc_p2tVAo5Dbz6KkB6zNrQYKTBmGWFQV5XVjM4St8NEsRgM", {
  api_host: "https://sub.letshang.co",
  ui_host: "https://us.posthog.com",
  defaults: "2026-01-30",
  person_profiles: "identified_only",
  // Manual $pageview via PosthogPageviews (HashRouter + SPA navigations).
  capture_pageview: false,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
