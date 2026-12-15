"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, ChevronLeft, ChevronRight, ArrowDownRight } from "lucide-react";
import { SHOWREEL_PRODUCTIONS } from "@/data/thinkerData";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ArchitecturalHeroScene = dynamic(
  () => import("@/components/three/ArchitecturalHeroScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-end pr-16 opacity-35">
        <div className="w-72 h-72 rounded-full bg-[#7B95FF]/20 blur-3xl animate-pulse" />
      </div>
    ),
  }
);

interface HomeHeroProps {
  onOpenShowreel: (index: number) => void;
}

export function HomeHero({ onOpenShowreel }: HomeHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollTo } = useThinkerApp();
  const [reelIndex, setReelIndex] = useState(0);

  const activeProduction = SHOWREEL_PRODUCTIONS[reelIndex];

  const handlePrev = () => {
    setReelIndex((prev) =>
      prev === 0 ? SHOWREEL_PRODUCTIONS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setReelIndex((prev) => (prev + 1) % SHOWREEL_PRODUCTIONS.length);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          ".hero-line",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.14 },
          "-=0.4"
        )
        .fromTo(
          ".hero-sub",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          "-=0.55"
        )
        .fromTo(
          ".hero-cta-row",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ".hero-reel-control",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          "-=0.6"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full bg-[#080D1A] overflow-hidden flex flex-col justify-between pt-28 pb-24 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Radial Aura & Blueprint Grid (pure radial-gradient, zero heavy filter blur) */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-35" />
      <div
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[1100px] h-[680px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(123,149,255,0.42) 0%, rgba(56,189,248,0.14) 38%, rgba(8,13,26,0) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[6%] w-[640px] h-[520px] opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,179,71,0.34) 0%, rgba(255,179,71,0.08) 42%, rgba(8,13,26,0) 70%)",
        }}
      />

      {/* Interactive 3D Architectural Maquette Canvas */}
      <div
        className="absolute inset-0 z-10 pointer-events-none md:pointer-events-auto opacity-75 md:opacity-100"
        data-cursor="EXPLORAR"
      >
        <ArchitecturalHeroScene />
      </div>

      {/* Left-to-right readability vignette over 3D scene */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(95deg, rgba(8,13,26,0.92) 0%, rgba(8,13,26,0.72) 42%, rgba(8,13,26,0.15) 75%, rgba(8,13,26,0.45) 100%)",
        }}
      />

      {/* Main Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-8 my-auto py-8 sm:py-12">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="hero-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111A2E]/90 border border-[#93A8FF]/22 mb-7">
            <span className="w-2 h-2 rounded-full bg-[#84CC16] shadow-[0_0_10px_#84CC16]" />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.24em] text-[#8FA6FF] uppercase">
              MARKETING IMOBILIÁRIO
            </span>
          </div>

          {/* Line-by-line Masked Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-[-0.03em] leading-[1.04] mb-7">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block text-white">Do anúncio à visita.</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block text-thinker-gradient">
                Da visita à venda.
              </span>
            </span>
          </h1>

          {/* Exact Subtitle */}
          <p className="hero-sub text-base sm:text-lg lg:text-[1.15rem] text-white/75 leading-relaxed max-w-xl mb-10">
            A Thinker produz vídeos, cria campanhas e acompanha o atendimento da sua equipe para
            que mais conversas no WhatsApp virem visitas aos imóveis.
          </p>

          {/* Primary Magnetic CTA */}
          <div className="hero-cta-row flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#diagnostico"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#diagnostico", -64);
              }}
              cursorLabel="COMEÇAR"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-bold text-sm sm:text-base tracking-tight shadow-[0_0_38px_rgba(143,166,255,0.38)] transition-all"
            >
              <span>Solicitar diagnóstico</span>
              <span className="w-6 h-6 rounded-full bg-[#080D1A]/12 flex items-center justify-center group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
                <ArrowDownRight className="w-4 h-4" />
              </span>
            </MagneticButton>

            <div className="hidden sm:flex items-center gap-3 pl-2 text-xs font-mono-tech text-white/45 uppercase tracking-[0.16em]">
              <span className="w-8 h-[1px] bg-[#8FA6FF]/40" />
              RIO CLARO · SP
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Scroll Cue + Showreel Control (Bottom Right) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        {/* Scroll Telemetry */}
        <button
          type="button"
          onClick={() => scrollTo("#como-atuamos", -64)}
          data-cursor="EXPLORAR"
          className="hidden sm:inline-flex items-center gap-3 text-white/50 hover:text-white/85 transition-colors font-mono-tech text-[11px] uppercase tracking-[0.2em]"
        >
          <span className="relative w-5 h-8 rounded-full border border-white/25 flex justify-center pt-1.5">
            <span className="w-1 h-2 rounded-full bg-[#8FA6FF] animate-bounce" />
          </span>
          ROLE PARA EXPLORAR
        </button>

        {/* Showreel Control (Bottom Right) */}
        <div className="hero-reel-control w-full sm:w-auto flex items-center justify-between sm:justify-end gap-4 rounded-2xl bg-[#111A2E]/88 thinker-glass-dark border border-[#93A8FF]/20 px-4 py-3.5 shadow-[0_16px_42px_rgba(4,7,15,0.48)]">
          <button
            type="button"
            onClick={() => onOpenShowreel(reelIndex)}
            data-cursor="ASSISTIR"
            className="group flex items-center gap-3.5 text-left"
          >
            {/* Pulsing Circular Play Button */}
            <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#8FA6FF] text-[#080D1A] shrink-0 group-hover:scale-105 transition-transform">
              <span className="absolute inset-0 rounded-full border border-[#8FA6FF] animate-pulse-ring" />
              <Play className="w-4 h-4 fill-current ml-0.5 relative z-10" />
            </span>

            <span className="pr-2">
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8FA6FF]">
                Assistir ao vídeo
              </span>
              <span className="block font-display font-bold text-sm sm:text-base text-white group-hover:text-[#8FA6FF] transition-colors">
                {activeProduction.title}
              </span>
              <span className="block font-mono-tech text-[10px] text-white/45 mt-0.5">
                {String(reelIndex + 1).padStart(2, "0")} /{" "}
                {String(SHOWREEL_PRODUCTIONS.length).padStart(2, "0")} · {activeProduction.duration}
              </span>
            </span>
          </button>

          {/* Arrows < > */}
          <div className="flex items-center gap-1.5 pl-3 border-l border-white/10">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Produção anterior"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima produção"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
