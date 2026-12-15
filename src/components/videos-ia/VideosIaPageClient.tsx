"use client";

import React, { useState } from "react";
import { IaNavbar } from "./IaNavbar";
import { IaHero } from "./IaHero";
import { IaThreeStagesBar } from "./IaThreeStagesBar";
import { IaSolucoesSection } from "./IaSolucoesSection";
import { IaProcessoSection } from "./IaProcessoSection";
import { IaFaqSection } from "./IaFaqSection";
import { IaFooter } from "./IaFooter";
import { IaFloatingButton } from "./IaFloatingButton";
import { IaBriefingModal } from "./IaBriefingModal";
import { IaPortfolioModal } from "./IaPortfolioModal";

export function VideosIaPageClient() {
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [briefingTypeIndex, setBriefingTypeIndex] = useState<number | null>(null);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  const openBriefing = (typeIdx: number | null = null) => {
    setBriefingTypeIndex(typeIdx);
    setBriefingOpen(true);
  };

  const openPortfolio = (sceneIdx = 0) => {
    setPortfolioIndex(sceneIdx);
    setPortfolioOpen(true);
  };

  return (
    <div className="relative bg-[#070B14]">
      <IaNavbar onOpenBriefing={() => openBriefing(null)} />

      {/* Main Editorial Curtain Wrapper (slides up over sticky curtain footer) */}
      <main className="relative z-10 bg-[#F5F6FA] shadow-[0_28px_80px_rgba(0,0,0,0.65)] lg:rounded-b-[36px] overflow-x-clip">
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

      {/* Interactive Briefing Modal */}
      <IaBriefingModal
        open={briefingOpen}
        initialTypeIndex={briefingTypeIndex}
        onClose={() => setBriefingOpen(false)}
      />

      {/* Interactive Portfolio Modal */}
      <IaPortfolioModal
        open={portfolioOpen}
        initialIndex={portfolioIndex}
        onClose={() => setPortfolioOpen(false)}
        onStartBriefing={(idx) => openBriefing(idx)}
      />
    </div>
  );
}
