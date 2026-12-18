"use client";

import { useState } from "react";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { SpatialCanvas } from "@/components/three/SpatialCanvas";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export function PortfolioApp() {
  const [intensity, setIntensity] = useState<"high" | "subtle">("high");

  return (
    <div className="relative min-h-screen bg-[#04060d] text-slate-100">
      <IntroLoader />
      <CustomCursor />
      <SpatialCanvas intensity={intensity} />

      {/* Subtle atmospheric radial gradients + spatial architectural grid */}
      <div
        aria-hidden="true"
        className="bg-spatial-grid pointer-events-none fixed inset-0 z-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-48 -left-48 z-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 z-0 h-[480px] w-[480px] rounded-full bg-violet-600/12 blur-[150px]"
      />

      <Navbar
        intensity={intensity}
        onToggleIntensity={() =>
          setIntensity((prev) => (prev === "high" ? "subtle" : "high"))
        }
      />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
