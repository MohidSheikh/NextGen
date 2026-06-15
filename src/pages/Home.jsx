import React, { useState, useEffect } from "react";
import LiftDoorIntro from "../components/LiftDoorIntro";
import HeroSection from "../components/HeroSection";
import ProductServiceCards from "../components/ProductServiceCards";
import StatsSection from "../components/StatsSection";
import FeaturedProjects from "../components/FeaturedProjects";
import ContactCTA from "../components/ContactCTA";

// Module-level flag: persists as long as the page is not reloaded (lives in memory across client-side router navigation).
// On page reload, the whole JS bundle and environment reload, resetting this to false, so the intro plays again.
let introHasPlayedThisPageLoad = false;

export default function Home() {
  const [isIntroComplete, setIsIntroComplete] = useState(introHasPlayedThisPageLoad);
  const [isDoorsOpen, setIsDoorsOpen] = useState(introHasPlayedThisPageLoad);

  return (
    <>
      {/* 1. Cinematic Metallic Elevator Doors Overlay (runs only once per page load) */}
      {!isIntroComplete && (
        <LiftDoorIntro 
          onComplete={() => {
            setIsIntroComplete(true);
            setIsDoorsOpen(true);
            introHasPlayedThisPageLoad = true;
          }} 
        />
      )}

      <main className="relative min-h-screen bg-white">
        {/* 2. Hero banner loaded, triggers subtitle animations when doors open */}
        <HeroSection isDoorsOpen={isDoorsOpen || isIntroComplete} />

        {/* 3. Products/Services Grid overview cards */}
        <ProductServiceCards />

        {/* 4. Quality Credibility stats */}
        <StatsSection />

        {/* 5. Highlighted Architectural Projects */}
        <FeaturedProjects />

        {/* 6. Intersecting Call To Action block */}
        <ContactCTA />
      </main>
    </>
  );
}
