"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import { MagneticButton } from "@/components/shared/MagneticButton";

interface IaFloatingButtonProps {
  onClick: () => void;
}

export function IaFloatingButton({ onClick }: IaFloatingButtonProps) {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <MagneticButton
        onClick={onClick}
        cursorLabel="CRIAR COM IA"
        ariaLabel="Montar meu vídeo com IA"
        className="group inline-flex items-center gap-3 pl-3 pr-5 py-3 rounded-full bg-[#080D1A]/94 hover:bg-[#111A2E] text-white border border-[#93A8FF]/28 thinker-glass-dark shadow-[0_12px_32px_rgba(4,7,15,0.42)] transition-all"
      >
        <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#84CC16] text-[#080D1A]">
          <span className="absolute inset-0 rounded-full bg-[#84CC16]/50 animate-pulse-ring" />
          <HelpCircle className="w-4 h-4 stroke-[2.5] relative z-10" />
        </span>
        <span className="font-display font-bold text-xs sm:text-sm tracking-tight whitespace-nowrap">
          Montar meu vídeo
        </span>
      </MagneticButton>
    </div>
  );
}
