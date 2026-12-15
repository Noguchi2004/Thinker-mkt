"use client";

import React from "react";
import Link from "next/link";
import { THINKER_CONTACT } from "@/data/thinkerData";
import { ThinkerLogo } from "@/components/shared/ThinkerLogo";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";

interface IaFooterProps {
  onOpenBriefing: () => void;
  onOpenPortfolio: () => void;
}

export function IaFooter({ onOpenBriefing, onOpenPortfolio }: IaFooterProps) {
  const { scrollTo, openPrivacyModal } = useThinkerApp();

  const handleAnchor = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    scrollTo(target, -72);
  };

  return (
    <footer className="relative z-0 lg:sticky lg:bottom-0 w-full bg-[#070B14] text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-20" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2 w-[980px] h-[520px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(123,149,255,0.42) 0%, rgba(56,189,248,0.14) 45%, rgba(7,11,20,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 pt-20 sm:pt-24 pb-10">
        {/* Top Monumental CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 sm:pb-16 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111A2E] border border-[#93A8FF]/22 font-mono-tech text-[10px] font-semibold tracking-[0.24em] text-[#8FA6FF] uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              THINKER MARKETING
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.03em] leading-[1.06] text-white">
              <span className="font-light text-white/85">Vamos criar algo </span>
              <span className="font-extrabold text-thinker-gradient">incrível juntos?</span>
            </h2>
          </div>

          <MagneticButton
            onClick={onOpenBriefing}
            cursorLabel="CRIAR COM IA"
            className="self-start lg:self-end inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#7B95FF] hover:bg-[#6a86f8] text-white font-display font-extrabold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-[0_0_40px_rgba(123,149,255,0.38)] transition-colors"
          >
            <span>CRIAR MEU PROJETO ↗</span>
          </MagneticButton>
        </div>

        {/* 4 Exact Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
          {/* Column 1 */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <ThinkerLogo variant="dark" size="md" />
            </Link>
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">
              Estratégia, conteúdo, audiovisual, tráfego pago e acompanhamento comercial.
            </p>
          </div>

          {/* Column 2: PÁGINA */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              PÁGINA
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href="#solucoes-ia"
                  onClick={(e) => handleAnchor(e, "#solucoes-ia")}
                  className="hover:text-white transition-colors"
                >
                  Soluções com IA
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPortfolio}
                  className="hover:text-white transition-colors"
                >
                  Portfólio
                </button>
              </li>
              <li>
                <a
                  href="#processo-ia"
                  onClick={(e) => handleAnchor(e, "#processo-ia")}
                  className="hover:text-white transition-colors"
                >
                  Processo
                </a>
              </li>
              <li>
                <a
                  href="#faq-ia"
                  onClick={(e) => handleAnchor(e, "#faq-ia")}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: THINKER */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              THINKER
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/#como-atuamos" className="hover:text-white transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/#servicos" className="hover:text-white transition-colors">
                  Outros serviços
                </Link>
              </li>
              <li>
                <Link href="/#depoimentos" className="hover:text-white transition-colors">
                  Depoimentos
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTATO */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              CONTATO
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={THINKER_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8FA6FF] transition-colors font-medium"
                >
                  {THINKER_CONTACT.whatsappFormatted}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${THINKER_CONTACT.email}`}
                  className="hover:text-[#8FA6FF] transition-colors"
                >
                  {THINKER_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Base Legal Line */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-mono-tech">
          <div>
            {THINKER_CONTACT.legalName} · CNPJ {THINKER_CONTACT.cnpj}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span>© {THINKER_CONTACT.copyrightYear} Thinker Marketing.</span>
            <span>·</span>
            <button
              type="button"
              onClick={openPrivacyModal}
              className="text-white/65 hover:text-[#8FA6FF] underline underline-offset-4 transition-colors"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
