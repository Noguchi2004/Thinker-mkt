"use client";

import React, { useState } from "react";
import { HomeNavbar } from "./HomeNavbar";
import { HomeHero } from "./HomeHero";
import { ClientMarquee } from "./ClientMarquee";
import { ComoAtuamosSection } from "./ComoAtuamosSection";
import { ServicosSection } from "./ServicosSection";
import { VideosIaTeaser } from "./VideosIaTeaser";
import { BastidoresSection } from "./BastidoresSection";
import { DiagnosticoSection } from "./DiagnosticoSection";
import { DepoimentosSection } from "./DepoimentosSection";
import { FaqSection } from "./FaqSection";
import { HomeFooter } from "./HomeFooter";
import { HomeFloatingWhatsApp } from "./HomeFloatingWhatsApp";
import { ShowreelModal } from "./ShowreelModal";

export function HomePageClient() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelIndex, setShowreelIndex] = useState(0);
  const [diagnosticTopic, setDiagnosticTopic] = useState<string | null>(null);

  const handleOpenShowreel = (index: number) => {
    setShowreelIndex(index);
    setShowreelOpen(true);
  };

  return (
    <div className="relative bg-[#070B14]">
      <HomeNavbar />

      {/* Main Content Curtain Wrapper (slides over the sticky curtain footer) */}
      <main className="relative z-10 bg-[#080D1A] shadow-[0_28px_80px_rgba(0,0,0,0.68)] lg:rounded-b-[36px] overflow-x-clip">
        <HomeHero onOpenShowreel={handleOpenShowreel} />
        <ClientMarquee />
        <ComoAtuamosSection />
        <ServicosSection
          onOpenShowreel={handleOpenShowreel}
          onSelectTopic={setDiagnosticTopic}
        />
        <VideosIaTeaser />
        <BastidoresSection />
        <DiagnosticoSection preselectedTopic={diagnosticTopic} />
        <DepoimentosSection />
        <FaqSection />
      </main>

      {/* Sticky Curtain Footer Reveal */}
      <HomeFooter />

      {/* Floating WhatsApp Pill */}
      <HomeFloatingWhatsApp />

      {/* Interactive Showreel Modal */}
      <ShowreelModal
        open={showreelOpen}
        initialIndex={showreelIndex}
        onClose={() => setShowreelOpen(false)}
      />
    </div>
  );
}
