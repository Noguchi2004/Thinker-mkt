"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowUpRight, Film, Wand2, Layers } from "lucide-react";
import { MagneticButton } from "@/components/shared/MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function VideosIaTeaser() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ia-teaser-card",
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080D1A] text-white py-20 sm:py-28 overflow-hidden contain-paint"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="ia-teaser-card relative rounded-[32px] bg-[#111A2E] border border-[#93A8FF]/22 overflow-hidden p-8 sm:p-12 lg:p-16 shadow-[0_35px_95px_rgba(4,7,15,0.75)]">
          {/* Futuristic Ambient Glows (pure radial-gradient, GPU friendly) */}
          <div
            className="pointer-events-none absolute -top-44 -right-36 w-[660px] h-[660px] opacity-40"
            style={{
              background:
                "radial-gradient(circle at center, rgba(56,189,248,0.42) 0%, rgba(123,149,255,0.2) 38%, rgba(17,26,46,0) 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-44 -left-36 w-[560px] h-[560px] opacity-30"
            style={{
              background:
                "radial-gradient(circle at center, rgba(124,92,255,0.38) 0%, rgba(124,92,255,0.1) 42%, rgba(17,26,46,0) 70%)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-30" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080D1A]/80 border border-[#38BDF8]/35 font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#38BDF8] uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                NOVO // VÍDEOS COM IA
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white mb-5">
                Ideias que pareciam impossíveis,{" "}
                <span className="text-thinker-gradient">agora ganham movimento.</span>
              </h2>

              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mb-8">
                Transformamos empreendimentos, produtos e campanhas em cenas marcantes com
                Inteligência Artificial — sem depender dos limites de uma produção convencional.
              </p>

              <MagneticButton
                href="/videos-com-ia"
                cursorLabel="CRIAR COM IA"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-thinker-signature text-[#080D1A] font-display font-extrabold text-sm sm:text-base shadow-[0_0_40px_rgba(56,189,248,0.35)] hover:brightness-110 transition-all"
              >
                <span>Explorar Vídeos com IA ↗</span>
              </MagneticButton>
            </div>

            {/* Right Procedural AI Pipeline Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#080D1A]/88 thinker-glass-dark border border-[#93A8FF]/22 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
                  <span>ENGINE CRIATIVA THINKER</span>
                  <span className="text-[#84CC16] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                    5 DIAS ÚTEIS
                  </span>
                </div>

                {/* Animated Generative Timeline */}
                <div className="space-y-2.5">
                  {[
                    {
                      icon: Wand2,
                      label: "01 · Conceito, roteiro e direção visual",
                      bar: "100%",
                      color: "#7B95FF",
                    },
                    {
                      icon: Layers,
                      label: "02 · Cenas geradas ou renders em movimento",
                      bar: "88%",
                      color: "#38BDF8",
                    },
                    {
                      icon: Film,
                      label: "03 · Edição, som e versões 9:16 & 16:9",
                      bar: "94%",
                      color: "#4FD1C5",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl bg-[#111A2E]/90 border border-white/8 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="flex items-center gap-2 text-xs font-medium text-white/90">
                            <Icon className="w-3.5 h-3.5 text-[#8FA6FF]" />
                            {item.label}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />
                        </div>
                        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: item.bar, backgroundColor: item.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Audio Waveform Strip */}
                <div className="pt-2 flex items-end justify-between gap-1 h-8 px-1">
                  {[35, 70, 52, 95, 60, 82, 40, 88, 65, 92, 48, 76, 58, 86, 44, 72].map(
                    (h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-full bg-gradient-to-t from-[#7B95FF] to-[#38BDF8] opacity-75 animate-wave-bar"
                        style={{
                          height: `${h}%`,
                          animationDelay: `${i * 0.09}s`,
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
