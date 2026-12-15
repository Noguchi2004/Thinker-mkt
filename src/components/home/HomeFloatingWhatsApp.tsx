"use client";

import React from "react";
import { THINKER_CONTACT } from "@/data/thinkerData";
import { WhatsAppIcon } from "@/components/shared/Icons";
import { MagneticButton } from "@/components/shared/MagneticButton";

export function HomeFloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <MagneticButton
        href={THINKER_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        cursorLabel="WHATSAPP"
        ariaLabel="Falar com a Thinker pelo WhatsApp"
        className="group inline-flex items-center gap-3 pl-3.5 pr-5 py-3 rounded-full bg-[#0B1221]/94 hover:bg-[#111A2E] text-white border border-[#93A8FF]/25 thinker-glass-dark shadow-[0_12px_32px_rgba(4,7,15,0.52)] transition-all"
      >
        <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#84CC16] text-[#080D1A]">
          <span className="absolute inset-0 rounded-full bg-[#84CC16]/50 animate-pulse-ring" />
          <WhatsAppIcon className="w-4 h-4 relative z-10" />
        </span>
        <span className="font-display font-semibold text-xs sm:text-sm tracking-tight whitespace-nowrap">
          Falar com a Thinker
        </span>
      </MagneticButton>
    </div>
  );
}
