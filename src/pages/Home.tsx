import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Model } from "@/components/sections/Model";
import { WhyAI } from "@/components/sections/WhyAI";
import { HowWeThink } from "@/components/sections/HowWeThink";
import { Impact } from "@/components/sections/Impact";
import { Team } from "@/components/sections/Team";
import { Services } from "@/components/sections/Services";
import { WhoWePartnerWith } from "@/components/sections/WhoWePartnerWith";
import { WhatCanYouBuild } from "@/components/sections/WhatCanYouBuild";
import { scrollToSection } from "@/lib/scroll";

interface LocationState {
  scrollTo?: string;
}

export function Home() {
  const location = useLocation();
  const state = location.state as LocationState | null;

  useEffect(() => {
    if (state?.scrollTo) {
      const timer = setTimeout(() => scrollToSection(state.scrollTo!), 100);
      return () => clearTimeout(timer);
    }
  }, [state?.scrollTo]);

  return (
    <>
      <Hero />
      <Problem />
      <Model />
      <WhyAI />
      <HowWeThink />
      <Impact />
      <Team />
      <Services />
      <WhoWePartnerWith />
      <WhatCanYouBuild />
    </>
  );
}
