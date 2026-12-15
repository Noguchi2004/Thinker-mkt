"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { IA_SOLUTIONS, AiSolutionRow } from "@/data/thinkerData";

interface IaSolucoesSectionProps {
  onSelectSolution?: (solutionIndex: number) => void;
}

export function IaSolucoesSection({ onSelectSolution }: IaSolucoesSectionProps) {
  const previewPosRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const hoveredItem: AiSolutionRow | null =
    hoveredIdx !== null ? IA_SOLUTIONS[hoveredIdx] : null;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = e.clientX + 28;
    const y = e.clientY - 110;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (previewPosRef.current) {
        previewPosRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    });
  };

  return (
    <section
      id="solucoes-ia"
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0B1221]/10 shadow-sm font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#7B95FF] uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
              O QUE CRIAMOS COM IA
            </div>

            <h2 className="font-display text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[#0B1221] mb-6">
              <span className="block font-light text-[#0B1221]/80">
                Menos limites de produção.
              </span>
              <span className="block font-extrabold text-[#0B1221] mt-1">
                Mais liberdade para a ideia.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#525B70] leading-relaxed max-w-md">
              Definimos a mensagem primeiro e usamos a inteligência artificial para construir cenas
              que façam sentido para a marca, a oferta e o canal.
            </p>
          </div>

          {/* Right 4 Interactive Editorial Rows */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredIdx(null)}
            className="lg:col-span-7 divide-y divide-[#0B1221]/12 border-y border-[#0B1221]/12"
          >
            {IA_SOLUTIONS.map((row, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <button
                  key={row.number}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => onSelectSolution?.(idx)}
                  data-cursor="CRIAR COM IA"
                  className={`group relative w-full text-left py-8 sm:py-9 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl transition-all duration-300 ${
                    isHovered
                      ? "bg-white shadow-[0_18px_50px_rgba(11,18,33,0.08)]"
                      : "bg-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span
                        className={`font-mono-tech text-sm font-bold pt-1.5 transition-colors ${
                          isHovered ? "text-[#7B95FF]" : "text-[#525B70]/60"
                        }`}
                      >
                        {row.number}
                      </span>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold tracking-[-0.02em] text-[#0B1221] mb-2.5 group-hover:translate-x-1 transition-transform">
                          {row.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#525B70] leading-relaxed max-w-xl">
                          {row.description}
                        </p>
                        <div className="mt-3.5 inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7B95FF]">
                          <span>{row.previewTag}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isHovered
                          ? "bg-[#080D1A] border-[#080D1A] text-[#38BDF8] rotate-12"
                          : "border-[#0B1221]/15 text-[#0B1221]/50"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Cursor-Following Editorial Preview — positioned via ref (0 React re-renders on mousemove) */}
      <div
        ref={previewPosRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden xl:block will-change-transform"
        style={{ transform: "translate3d(-9999px, -9999px, 0)" }}
      >
        <AnimatePresence mode="wait">
          {hoveredItem && (
            <motion.div
              key={hoveredItem.number}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="w-[260px] rounded-2xl bg-[#080D1A]/95 thinker-glass-dark border border-[#93A8FF]/35 p-4 shadow-[0_24px_60px_rgba(4,7,15,0.5)] text-white overflow-hidden">
                <div
                  className="relative h-32 rounded-xl overflow-hidden mb-3 flex flex-col justify-between p-3"
                  style={{
                    background: `linear-gradient(135deg, ${hoveredItem.accentFrom}48 0%, #0B1221 55%, ${hoveredItem.accentTo}42 100%)`,
                  }}
                >
                  <div className="absolute inset-0 bg-blueprint-grid opacity-40" />
                  <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-white/80">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#38BDF8]" />
                      PREVIEW {hoveredItem.number}
                    </span>
                    <span className="text-[#84CC16]">AI SCENE</span>
                  </div>

                  {/* Procedural Visual Bars */}
                  <div className="relative z-10 flex items-end gap-1 h-10">
                    {[35, 72, 48, 92, 65, 84, 50, 96, 62, 76, 44, 82].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-sm animate-wave-bar"
                        style={{
                          height: `${h}%`,
                          background: `linear-gradient(to top, ${hoveredItem.accentFrom}, ${hoveredItem.accentTo})`,
                          animationDelay: `${i * 0.08}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="font-mono-tech text-[9px] tracking-[0.18em] text-[#38BDF8] uppercase mb-1">
                  {hoveredItem.previewTag}
                </div>
                <div className="font-display text-xs font-bold text-white leading-snug">
                  {hoveredItem.previewMetric}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
