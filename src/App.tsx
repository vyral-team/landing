import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { PosthogPageviews } from "@/components/PosthogPageviews";
import { ScrollToTop } from "@/components/ScrollToTop";
import { RouteHead } from "@/seo/RouteHead";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";

const Projects = lazy(() => import("@/pages/Projects").then((m) => ({ default: m.Projects })));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail })));
const WhatWeBuild = lazy(() => import("@/pages/WhatWeBuild").then((m) => ({ default: m.WhatWeBuild })));
const Team = lazy(() => import("@/pages/Team").then((m) => ({ default: m.Team })));
const Overview = lazy(() => import("@/pages/Overview").then((m) => ({ default: m.Overview })));
const Leverage = lazy(() => import("@/pages/Leverage").then((m) => ({ default: m.Leverage })));

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <PosthogPageviews />
      <RouteHead />
      <ScrollToTop />
      <Nav />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center" aria-live="polite">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/what-we-build" element={<WhatWeBuild />} />
            <Route path="/team" element={<Team />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/leverage" element={<Leverage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
