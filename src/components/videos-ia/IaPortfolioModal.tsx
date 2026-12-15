"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { X, Play, Pause, Sparkles, Check, ArrowUpRight } from "lucide-react";
import { AI_SHOWCASE_SCENES } from "@/data/thinkerData";

const AiShaderCanvas = dynamic(
  () => import("@/components/three/AiShaderCanvas"),
  { ssr: false }
);

interface IaPortfolioModalProps {
  open: boolean;
  initialIndex: number;
  onClose: () => void;
  onStartBriefing: (typeIndex: number) => void;
}

export function IaPortfolioModal({
  open,
  initialIndex,
  onClose,
  onStartBriefing,
}: IaPortfolioModalProps) {
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    setActiveIdx(initialIndex);
    setProgress(12);
    setIsPlaying(true);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const id = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.8));
    }, 100);
    return () => clearInterval(id);
  }, [open, isPlaying]);

  const scene = AI_SHOWCASE_SCENES[activeIdx] || AI_SHOWCASE_SCENES[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 bg-[#04070F]/88 backdrop-blur-xl"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-[#0B1221] border border-[#93A8FF]/25 overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.75)] text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/35 font-mono-tech text-[10px] tracking-[0.2em] text-[#38BDF8] uppercase">
                  <Sparkles className="w-3 h-3" />
                  PORTFÓLIO · VÍDEOS COM IA
                </span>
                <span className="font-mono-tech text-xs text-white/50">
                  {scene.index} / 04
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar portfólio"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white/80 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 9:16-style Viewport */}
              <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] bg-[#060A14] overflow-hidden flex flex-col justify-between p-5">
                {/*
                  PLACEHOLDER DE PORTFÓLIO IA:
                  Para exibir o vídeo MP4 real quando disponível, substitua <AiShaderCanvas /> por:
                  <video src={scene.videoPlaceholderNote} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                */}
                <div className="absolute inset-0">
                  <AiShaderCanvas
                    primaryColor={scene.palette[0]}
                    secondaryColor={scene.palette[1]}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-25" />

                <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px]">
                  <span className="px-2.5 py-1 rounded-full bg-[#080D1A]/80 border border-white/15 text-[#38BDF8]">
                    {scene.promptTag}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#080D1A]/80 border border-white/15 text-white/80">
                    {scene.aspect}
                  </span>
                </div>

                {/* Bottom Player Bar */}
                <div className="relative z-10 rounded-2xl bg-[#080D1A]/85 backdrop-blur-md border border-white/12 p-4">
                  <div
                    role="slider"
                    aria-label="Progresso da prévia"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    tabIndex={0}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setProgress(((e.clientX - rect.left) / rect.width) * 100);
                    }}
                    className="h-1.5 rounded-full bg-white/15 mb-3 cursor-pointer overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-thinker-signature transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="w-9 h-9 rounded-full bg-thinker-signature text-[#080D1A] flex items-center justify-center"
                      aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                    <div className="text-right font-mono-tech text-[10px] text-white/65">
                      {scene.duration} · DA IDEIA À CENA CRIADA COM IA
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Details & Scene List */}
              <div className="lg:col-span-6 p-6 sm:p-7 bg-[#111A2E] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA6FF] mb-2">
                    {scene.category}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white mb-3">
                    {scene.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-5">
                    {scene.caption}
                  </p>

                  <div className="space-y-2 mb-6">
                    {scene.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-xs text-white/85">
                        <Check className="w-3.5 h-3.5 text-[#84CC16]" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>

                  {/* Scene Selector */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {AI_SHOWCASE_SCENES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setActiveIdx(idx);
                          setProgress(10);
                          setIsPlaying(true);
                        }}
                        className={`text-left px-3 py-2.5 rounded-xl border transition-all ${
                          idx === activeIdx
                            ? "bg-[#7B95FF]/18 border-[#7B95FF] text-white"
                            : "bg-[#080D1A]/60 border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        <div className="font-mono-tech text-[10px] text-[#38BDF8]">
                          {s.index} / 04
                        </div>
                        <div className="font-display text-xs font-bold truncate">
                          {s.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartBriefing(activeIdx);
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-thinker-signature text-[#080D1A] font-display font-extrabold text-sm flex items-center justify-center gap-2 hover:brightness-105 transition-all"
                >
                  <span>Criar um vídeo neste estilo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
