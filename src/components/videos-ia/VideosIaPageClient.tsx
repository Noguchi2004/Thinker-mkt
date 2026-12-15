"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { IaNavbar } from "./IaNavbar";
import { IaHero } from "./IaHero";
import { IaThreeStagesBar } from "./IaThreeStagesBar";
import { IaSolucoesSection } from "./IaSolucoesSection";
import { IaProcessoSection } from "./IaProcessoSection";
import { IaFaqSection } from "./IaFaqSection";
import { IaFooter } from "./IaFooter";
import { IaFloatingButton } from "./IaFloatingButton";

const IaBriefingModal = dynamic(
  () => import("./IaBriefingModal").then((mod) => mod.IaBriefingModal),
  { ssr: false }
);

const IaPortfolioModal = dynamic(
  () => import("./IaPortfolioModal").then((mod) => mod.IaPortfolioModal),
  { ssr: false }
);

export function VideosIaPageClient() {
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [briefingMounted, setBriefingMounted] = useState(false);
  const [briefingTypeIndex, setBriefingTypeIndex] = useState<number | null>(null);

  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [portfolioMounted, setPortfolioMounted] = useState(false);
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  const openBriefing = (typeIdx: number | null = null) => {
    setBriefingTypeIndex(typeIdx);
    setBriefingMounted(true);
    setBriefingOpen(true);
  };

  const openPortfolio = (sceneIdx = 0) => {
    setPortfolioIndex(sceneIdx);
    setPortfolioMounted(true);
    setPortfolioOpen(true);
  };

  return (
    <div className="relative bg-[#070B14]">
      <IaNavbar onOpenBriefing={() => openBriefing(null)} />

      {/* Main Editorial Curtain Wrapper (lightweight border instead of massive full-page blur shadow) */}
      <main className="relative z-10 bg-[#F5F6FA] border-b border-white/10 lg:rounded-b-[36px] overflow-x-clip">
        <IaHero
          onOpenBriefing={() => openBriefing(null)}
          onOpenPortfolio={openPortfolio}
        />
        <IaThreeStagesBar />
        <IaSolucoesSection onSelectSolution={(idx) => openBriefing(idx)} />
        <IaProcessoSection onOpenBriefing={() => openBriefing(null)} />
        <IaFaqSection />
      </main>

      {/* Sticky Curtain Footer Reveal */}
      <IaFooter
        onOpenBriefing={() => openBriefing(null)}
        onOpenPortfolio={() => openPortfolio(0)}
      />

      {/* Floating Pill: Montar meu vídeo */}
      <IaFloatingButton onClick={() => openBriefing(null)} />

      {/* Lazy-Loaded Interactive Briefing Modal */}
      {briefingMounted && (
        <IaBriefingModal
          open={briefingOpen}
          initialTypeIndex={briefingTypeIndex}
          onClose={() => setBriefingOpen(false)}
        />
      )}

      {/* Lazy-Loaded Interactive Portfolio Modal */}
      {portfolioMounted && (
        <IaPortfolioModal
          open={portfolioOpen}
          initialIndex={portfolioIndex}
          onClose={() => setPortfolioOpen(false)}
          onStartBriefing={(idx) => openBriefing(idx)}
        />
      )}
    </div>
  );
}
