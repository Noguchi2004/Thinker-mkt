"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { Play, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { AI_SHOWCASE_SCENES } from "@/data/thinkerData";
import { MagneticButton } from "@/components/shared/MagneticButton";

const AiShaderCanvas = dynamic(
  () => import("@/components/three/AiShaderCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-44 h-44 rounded-full bg-[#7B95FF]/30 blur-3xl animate-pulse" />
      </div>
    ),
  }
);

interface IaHeroProps {
  onOpenBriefing: () => void;
  onOpenPortfolio: (sceneIndex: number) => void;
}

export function IaHero({ onOpenBriefing, onOpenPortfolio }: IaHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [sceneIdx, setSceneIdx] = useState(0);

  const activeScene = AI_SHOWCASE_SCENES[sceneIdx];

  // Auto-cycle softly every 7 seconds while allowing manual clicking
  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % AI_SHOWCASE_SCENES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.1 });

      tl.fromTo(
        ".ia-hero-badge",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 }
      )
        .fromTo(
          ".ia-hero-line",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.12 },
          "-=0.35"
        )
        .fromTo(
          ".ia-hero-sub",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ".ia-hero-ctas",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ".ia-hero-card",
          { y: 36, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.95 },
          "-=0.7"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () =>
    setSceneIdx((p) => (p === 0 ? AI_SHOWCASE_SCENES.length - 1 : p - 1));
  const handleNext = () =>
    setSceneIdx((p) => (p + 1) % AI_SHOWCASE_SCENES.length);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#F5F6FA] bg-editorial-grid text-[#0B1221] pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Ambient Aura Accent (pure radial-gradient, GPU friendly) */}
      <div
        className="pointer-events-none absolute -top-32 right-[4%] w-[720px] h-[720px] opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, rgba(123,149,255,0.34) 0%, rgba(56,189,248,0.14) 40%, rgba(245,246,250,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="ia-hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0B1221]/10 shadow-sm mb-7">
              <Sparkles className="w-3.5 h-3.5 text-[#7B95FF]" />
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#0B1221] uppercase">
                THINKER STUDIO · VÍDEOS COM IA
              </span>
            </div>

            {/* Contrast Weight Headline (Light + Extra-Bold) */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.1rem] tracking-[-0.03em] leading-[1.06] text-[#0B1221] mb-7">
              <span className="block overflow-hidden pb-1">
                <span className="ia-hero-line block font-light text-[#0B1221]/85">
                  Ideias que pareciam impossíveis,
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="ia-hero-line block font-extrabold text-[#0B1221]">
                  agora ganham movimento.
                </span>
              </span>
            </h1>

            {/* Exact Subtitle */}
            <p className="ia-hero-sub text-base sm:text-lg lg:text-[1.15rem] text-[#525B70] leading-relaxed max-w-xl mb-10">
              Criamos vídeos com IA para transformar produtos, empreendimentos e campanhas em
              cenas marcantes, sem depender dos limites de uma produção convencional.
            </p>

            {/* CTAs */}
            <div className="ia-hero-ctas flex flex-wrap items-center gap-4 sm:gap-6">
              <MagneticButton
                onClick={onOpenBriefing}
                cursorLabel="CRIAR COM IA"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#7B95FF] hover:bg-[#6a86f8] text-white font-display font-extrabold text-xs sm:text-sm tracking-[0.06em] uppercase shadow-[0_16px_40px_rgba(123,149,255,0.4)] transition-all"
              >
                <span>CRIAR MEU VÍDEO COM IA ↗</span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => onOpenPortfolio(sceneIdx)}
                data-cursor="ASSISTIR"
                className="group inline-flex items-center gap-3.5 text-left"
              >
                <span className="relative w-12 h-12 rounded-full bg-[#080D1A] text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg">
                  <span className="absolute inset-0 rounded-full border border-[#7B95FF]/50 animate-pulse-ring" />
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <span className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#0B1221] group-hover:text-[#7B95FF] uppercase transition-colors">
                  ASSISTIR AO PORTFÓLIO
                </span>
              </button>
            </div>
          </div>

          {/* Right Interactive 9:16 Dark Cinematic Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="ia-hero-card relative w-full max-w-[360px] aspect-[9/14.2] sm:aspect-[9/15] rounded-[34px] bg-[#080D1A] border border-[#93A8FF]/25 overflow-hidden shadow-[0_36px_95px_rgba(8,13,26,0.34)] flex flex-col justify-between p-5 sm:p-6 text-white">
              {/* Procedural WebGL AI Shader Canvas */}
              <div className="absolute inset-0 z-0 opacity-95">
                <AiShaderCanvas
                  primaryColor={activeScene.palette[0]}
                  secondaryColor={activeScene.palette[1]}
                />
              </div>

              {/* Subtle Cinematic Vignette & Grid */}
              <div className="pointer-events-none absolute inset-0 z-[1] bg-blueprint-grid opacity-25" />
              <div
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,13,26,0.72) 0%, rgba(8,13,26,0.12) 45%, rgba(8,13,26,0.92) 100%)",
                }}
              />

              {/* Top Bar: Index 01 / 04 + Scene Switcher */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleNext}
                  data-cursor="EXPLORAR"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1221]/84 thinker-glass-dark border border-white/15 font-mono-tech text-xs font-semibold text-white hover:border-[#8FA6FF] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                  {activeScene.index} / 04
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Cena anterior"
                    className="w-8 h-8 rounded-full bg-[#0B1221]/75 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima cena"
                    className="w-8 h-8 rounded-full bg-[#0B1221]/75 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Center Prompt Tag + Subtle Editing HUD */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center px-2">
                <span className="px-3 py-1 rounded-full bg-[#080D1A]/82 thinker-glass-dark border border-[#38BDF8]/35 font-mono-tech text-[10px] tracking-[0.18em] text-[#38BDF8] uppercase mb-3">
                  {activeScene.promptTag}
                </span>
                <div className="font-display font-bold text-lg text-white leading-snug drop-shadow">
                  {activeScene.title}
                </div>
                <div className="font-mono-tech text-[10px] text-white/60 mt-1">
                  {activeScene.category} · {activeScene.duration}
                </div>
              </div>

              {/* Bottom Editing Timeline + Waveform + Caption + Circular Play */}
              <div className="relative z-10 space-y-4">
                {/* Simulated NLE Video + Audio Timeline */}
                <div className="rounded-2xl bg-[#0B1221]/86 thinker-glass-dark border border-white/12 p-3 space-y-2">
                  <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/55">
                    <span>TIMELINE · AI RENDER</span>
                    <span className="text-[#8FA6FF]">24 FPS</span>
                  </div>
                  {/* Track bars */}
                  <div className="grid grid-cols-12 gap-1 h-2">
                    <span className="col-span-4 rounded-sm bg-[#7B95FF]" />
                    <span className="col-span-5 rounded-sm bg-[#38BDF8]" />
                    <span className="col-span-3 rounded-sm bg-[#7C5CFF]" />
                  </div>
                  {/* Audio waveform */}
                  <div className="flex items-end gap-[3px] h-5 pt-0.5">
                    {[40, 75, 55, 92, 62, 85, 38, 95, 60, 78, 45, 88, 52, 70, 42, 80, 58, 90].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          className="flex-1 rounded-full bg-[#8FA6FF]/75 animate-wave-bar"
                          style={{ height: `${h}%`, animationDelay: `${idx * 0.08}s` }}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Exact Bottom Label + Circular Play Button */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <div className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#8FA6FF] uppercase leading-snug">
                      DA IDEIA À CENA CRIADA COM IA
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      {AI_SHOWCASE_SCENES.map((s, i) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSceneIdx(i)}
                          aria-label={`Ver cena ${s.index}`}
                          className={`h-1 rounded-full transition-all ${
                            i === sceneIdx ? "w-7 bg-[#38BDF8]" : "w-2 bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPortfolio(sceneIdx)}
                    data-cursor="ASSISTIR"
                    aria-label="Reproduzir cena criada com IA"
                    className="relative w-12 h-12 rounded-full bg-thinker-signature text-[#080D1A] flex items-center justify-center shrink-0 shadow-[0_0_28px_rgba(56,189,248,0.55)] hover:scale-105 transition-transform"
                  >
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
