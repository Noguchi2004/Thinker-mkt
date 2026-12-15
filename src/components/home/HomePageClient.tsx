"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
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

const ShowreelModal = dynamic(
  () => import("./ShowreelModal").then((mod) => mod.ShowreelModal),
  { ssr: false }
);

export function HomePageClient() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelMounted, setShowreelMounted] = useState(false);
  const [showreelIndex, setShowreelIndex] = useState(0);
  const [diagnosticTopic, setDiagnosticTopic] = useState<string | null>(null);

  const handleOpenShowreel = (index: number) => {
    setShowreelIndex(index);
    setShowreelMounted(true);
    setShowreelOpen(true);
  };

  return (
    <div className="relative bg-[#070B14]">
      <HomeNavbar />

      {/* Main Content Curtain Wrapper (lightweight border instead of massive full-page blur shadow) */}
      <main className="relative z-10 bg-[#080D1A] border-b border-white/10 lg:rounded-b-[36px] overflow-x-clip">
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

      {/* Lazy-Loaded Interactive Showreel Modal */}
      {showreelMounted && (
        <ShowreelModal
          open={showreelOpen}
          initialIndex={showreelIndex}
          onClose={() => setShowreelOpen(false)}
        />
      )}
    </div>
  );
}
