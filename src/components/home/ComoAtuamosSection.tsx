"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2, MessageSquare, Megaphone, SlidersHorizontal, Sparkles } from "lucide-react";
import { COMO_ATUAMOS_DATA } from "@/data/thinkerData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const NODE_ICONS = [Megaphone, MessageSquare, SlidersHorizontal];

export function ComoAtuamosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState(0);
  const [mode, setMode] = useState<"thinker" | "generico">("thinker");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-scrubbed headline & text entrance
      gsap.fromTo(
        ".atuamos-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            end: "top 38%",
            scrub: 0.6,
          },
        }
      );

      // Portal Expansion effect on scroll (GPU-only transform — zero per-frame border-radius repaint)
      if (portalRef.current) {
        gsap.fromTo(
          portalRef.current,
          {
            scale: 0.9,
            y: 40,
          },
          {
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: portalRef.current,
              start: "top 88%",
              end: "top 24%",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeNode = COMO_ATUAMOS_DATA.nodes[selectedNode];

  return (
    <section
      id="como-atuamos"
      ref={sectionRef}
      className="relative w-full bg-[#080D1A] text-white py-24 sm:py-32 overflow-hidden contain-paint"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        {/* Top Split Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-6 atuamos-reveal">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#8FA6FF] mb-5">
              <span className="w-6 h-[1px] bg-[#8FA6FF]" />
              COMO ATUAMOS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] leading-[1.06]">
              <span className="block text-white">{COMO_ATUAMOS_DATA.headlineWhite}</span>
              <span className="block text-[#7B95FF] mt-1">
                {COMO_ATUAMOS_DATA.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 atuamos-reveal">
            <p className="text-base sm:text-lg text-white/75 leading-relaxed lg:pl-6 border-l border-[#93A8FF]/20">
              {COMO_ATUAMOS_DATA.body}
            </p>
          </div>
        </div>

        {/* Portal Expansion Panel */}
        <div
          ref={portalRef}
          className="relative w-full rounded-3xl bg-[#111A2E] border border-[#93A8FF]/20 overflow-hidden shadow-[0_24px_70px_rgba(4,7,15,0.58)] will-change-transform"
        >
          {/* Ambient Top Accent Line */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#7C5CFF] via-[#8FA6FF] to-[#38BDF8]" />

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Panel Header + Mode Toggle */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#8FA6FF] uppercase mb-1">
                  DIAGNÓSTICO DO FUNIL IMOBILIÁRIO
                </div>
                <p className="font-display text-lg sm:text-xl font-bold text-white">
                  Da promessa no anúncio à primeira resposta no WhatsApp
                </p>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#080D1A] border border-white/10 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setMode("thinker")}
                  className={`px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-all ${
                    mode === "thinker"
                      ? "bg-[#8FA6FF] text-[#080D1A] font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Método Thinker
                </button>
                <button
                  type="button"
                  onClick={() => setMode("generico")}
                  className={`px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-all ${
                    mode === "generico"
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Anúncio comum
                </button>
              </div>
            </div>

            {/* Interactive 3-Node Flow Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 mb-8 relative">
              {COMO_ATUAMOS_DATA.nodes.map((node, idx) => {
                const Icon = NODE_ICONS[idx];
                const isSelected = selectedNode === idx;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(idx)}
                    data-cursor="EXPLORAR"
                    className={`group relative text-left rounded-2xl p-5 sm:p-6 border transition-all duration-300 ${
                      isSelected
                        ? "bg-[#0B1221] border-[#8FA6FF]/55 shadow-[0_0_32px_rgba(143,166,255,0.16)]"
                        : "bg-[#080D1A]/65 border-white/10 hover:border-[#8FA6FF]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-md font-mono-tech text-[10px] tracking-[0.14em] uppercase ${
                          isSelected
                            ? "bg-[#8FA6FF]/20 text-[#8FA6FF] border border-[#8FA6FF]/35"
                            : "bg-white/5 text-white/60 border border-white/10"
                        }`}
                      >
                        [{node.tag}]
                      </span>
                      <span className="font-mono-tech text-xs text-white/35">
                        {node.code}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#8FA6FF] text-[#080D1A]"
                            : "bg-[#111A2E] text-[#8FA6FF] border border-[#93A8FF]/20"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                        {node.title}
                      </h3>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-white/8">
                      {node.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-white/45">{m.label}</span>
                          <span className="text-white/90 font-medium text-right">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Flow connector arrow on desktop */}
                    {idx < 2 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#111A2E] border border-[#8FA6FF]/45 items-center justify-center text-[#8FA6FF]"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live Comparison Telemetry Bar */}
            <div className="rounded-2xl bg-[#080D1A] border border-[#93A8FF]/16 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      mode === "thinker" ? "bg-[#84CC16]" : "bg-amber-400"
                    }`}
                  />
                  <span className={mode === "thinker" ? "text-[#84CC16]" : "text-amber-300"}>
                    {mode === "thinker"
                      ? `ETAPA ${activeNode.code} ATIVA · ${activeNode.tag}`
                      : "CENÁRIO COMUM SEM ALINHAMENTO"}
                  </span>
                </div>

                {mode === "thinker" ? (
                  <p className="font-display text-base sm:text-lg text-white font-medium leading-relaxed">
                    {activeNode.quote}
                  </p>
                ) : (
                  <p className="font-display text-base sm:text-lg text-white/75 font-medium leading-relaxed">
                    “Anúncio sem faixa de valor nem contexto do bairro → Interessado chama no
                    WhatsApp, pergunta ‘qual o preço?’ e desaparece sem agendar visita.”
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#111A2E] border border-white/8 p-3.5">
                  <div className="font-mono-tech text-[10px] text-white/45 uppercase mb-1">
                    QUALIFICAÇÃO DO LEAD
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold flex items-center gap-2">
                    {mode === "thinker" ? (
                      <>
                        <span className="text-[#84CC16]">Alta</span>
                        <CheckCircle2 className="w-4 h-4 text-[#84CC16]" />
                      </>
                    ) : (
                      <span className="text-amber-300/90">Baixa</span>
                    )}
                  </div>
                </div>

                <div className="rounded-xl bg-[#111A2E] border border-white/8 p-3.5">
                  <div className="font-mono-tech text-[10px] text-white/45 uppercase mb-1">
                    PRÓXIMO PASSO
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-white flex items-center gap-1.5">
                    {mode === "thinker" ? (
                      <>
                        <Sparkles className="w-4 h-4 text-[#8FA6FF] shrink-0" />
                        <span>Visita agendada</span>
                      </>
                    ) : (
                      <span className="text-white/50">Conversa esfriada</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
