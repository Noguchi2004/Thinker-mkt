"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Play, Pause, Volume2, VolumeX, ArrowUpRight, Film, MapPin } from "lucide-react";
import {
  SHOWREEL_PRODUCTIONS,
  ShowreelProduction,
  buildWhatsAppLink,
} from "@/data/thinkerData";

interface ShowreelModalProps {
  open: boolean;
  initialIndex: number;
  onClose: () => void;
}

export function ShowreelModal({ open, initialIndex, onClose }: ShowreelModalProps) {
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    setActiveIdx(initialIndex);
    setProgress(8);
    setIsPlaying(true);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.65));
    }, 120);
    return () => clearInterval(interval);
  }, [open, isPlaying]);

  const current: ShowreelProduction =
    SHOWREEL_PRODUCTIONS[activeIdx] || SHOWREEL_PRODUCTIONS[0];

  const activeSceneIdx = Math.min(
    current.scenes.length - 1,
    Math.floor((progress / 100) * current.scenes.length)
  );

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
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl bg-[#0B1221] border border-[#93A8FF]/22 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.75)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/35 font-mono-tech text-[10px] tracking-widest text-[#84CC16] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                  SHOWREEL THINKER
                </span>
                <span className="font-mono-tech text-xs text-white/55 hidden sm:inline">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(SHOWREEL_PRODUCTIONS.length).padStart(2, "0")} · {current.format}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar player"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Simulated Cinematographic Viewport */}
              <div className="lg:col-span-8 relative aspect-video bg-[#060A14] overflow-hidden">
                {/*
                  PLACEHOLDER CINEMATOGRÁFICO INTERATIVO:
                  Para substituir pelo vídeo real da produção, renderize aqui:
                  <video src={current.videoPlaceholderNote} controls autoPlay muted={muted} className="w-full h-full object-cover" />
                */}
                <div
                  className="absolute inset-0 transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at 65% 35%, ${current.accent}35 0%, #0B1221 48%, #050811 100%)`,
                  }}
                />
                <div className="absolute inset-0 bg-blueprint-grid opacity-30" />

                {/* Animated Architectural Camera Pan Visual */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="relative w-full max-w-md aspect-[16/10] rounded-2xl border border-[#8FA6FF]/25 bg-[#0B1221]/75 overflow-hidden shadow-2xl">
                    {/* Architectural dusk facade silhouette */}
                    <svg
                      viewBox="0 0 420 260"
                      className="w-full h-full"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="skyModal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0D1730" />
                          <stop offset="65%" stopColor="#16264A" />
                          <stop offset="100%" stopColor="#080D1A" />
                        </linearGradient>
                        <linearGradient id="warmWin" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#FFD28A" />
                          <stop offset="100%" stopColor="#FF9F2E" />
                        </linearGradient>
                      </defs>
                      <rect width="420" height="260" fill="url(#skyModal)" />
                      {/* Horizon lines */}
                      <line x1="0" y1="205" x2="420" y2="205" stroke="#8FA6FF" strokeOpacity="0.2" />
                      {/* Modern luxury villa volumes */}
                      <rect x="64" y="122" width="292" height="82" fill="#0B1325" stroke="#8FA6FF" strokeOpacity="0.45" />
                      <rect x="112" y="68" width="218" height="58" fill="#121E38" stroke={current.accent} strokeOpacity="0.7" />
                      {/* Illuminated golden hour windows */}
                      <rect x="82" y="142" width="112" height="44" rx="2" fill="url(#warmWin)" fillOpacity="0.88" />
                      <rect x="218" y="142" width="116" height="44" rx="2" fill="url(#warmWin)" fillOpacity="0.72" />
                      <rect x="132" y="82" width="174" height="32" rx="2" fill="url(#warmWin)" fillOpacity="0.92" />
                      {/* Infinity pool reflection */}
                      <rect x="86" y="212" width="248" height="24" rx="3" fill="#1E4B7A" fillOpacity="0.65" stroke="#38BDF8" strokeOpacity="0.45" />
                      {/* Camera reticle framing */}
                      <path d="M24 44 V24 H44 M376 24 H396 V44 M24 216 V236 H44 M376 236 H396 V216" stroke="#8FA6FF" strokeWidth="1.5" fill="none" strokeOpacity="0.65" />
                    </svg>

                    {/* Moving scanline / camera pan indicator */}
                    <motion.div
                      animate={isPlaying ? { x: ["-20%", "120%"] } : {}}
                      transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
                      className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#8FA6FF]/15 to-transparent"
                    />

                    {/* Viewfinder telemetry overlay */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-tech text-[10px] text-white/75">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isPlaying ? "bg-red-500 animate-pulse" : "bg-white/40"
                          }`}
                        />
                        {isPlaying ? "PLAYING PREVIEW" : "PAUSED"}
                      </span>
                      <span>24 FPS · {current.duration}</span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-[#080D1A]/85 border border-white/10 font-mono-tech text-[10px] text-[#8FA6FF]">
                        {current.scenes[activeSceneIdx]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Player Controls */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#050811] via-[#050811]/85 to-transparent">
                  {/* Interactive Progress Bar */}
                  <div
                    role="slider"
                    aria-label="Linha do tempo do vídeo"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    tabIndex={0}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = ((e.clientX - rect.left) / rect.width) * 100;
                      setProgress(Math.max(0, Math.min(100, ratio)));
                    }}
                    className="w-full h-1.5 rounded-full bg-white/15 cursor-pointer mb-3 overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7B95FF] to-[#38BDF8] transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="w-9 h-9 rounded-full bg-[#8FA6FF] text-[#080D1A] flex items-center justify-center hover:bg-[#7B95FF] transition-colors"
                        aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        className="w-8 h-8 rounded-full bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors"
                        aria-label={muted ? "Ativar som" : "Silenciar"}
                      >
                        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <div className="text-left">
                        <div className="font-display font-bold text-sm text-white leading-tight">
                          {current.title}
                        </div>
                        <div className="font-mono-tech text-[10px] text-white/55 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#8FA6FF]" />
                          {current.location}
                        </div>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/30 text-[#84CC16] font-mono-tech text-[11px]">
                      {current.metric}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Production Details & Switcher */}
              <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-[#111A2E] border-t lg:border-t-0 lg:border-l border-white/10">
                <div>
                  <div className="flex items-center gap-2 text-[#8FA6FF] font-mono-tech text-[11px] uppercase tracking-wider mb-2">
                    <Film className="w-3.5 h-3.5" />
                    {current.category}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {current.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-5">
                    {current.summary}
                  </p>

                  {/* Scene Switcher */}
                  <div className="space-y-1.5 mb-6">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                      PRODUÇÕES DO SHOWREEL
                    </div>
                    {SHOWREEL_PRODUCTIONS.map((prod, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            setActiveIdx(idx);
                            setProgress(10);
                            setIsPlaying(true);
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between ${
                            active
                              ? "bg-[#8FA6FF]/15 border-[#8FA6FF]/45 text-white"
                              : "bg-white/[0.02] border-white/8 text-white/65 hover:text-white hover:bg-white/[0.05]"
                          }`}
                        >
                          <span className="font-display text-sm font-semibold">{prod.title}</span>
                          <span className="font-mono-tech text-[11px] opacity-70">
                            {prod.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <a
                  href={buildWhatsAppLink(
                    `Olá, Thinker! Assisti ao preview de "${current.title}" no site e quero planejar uma produção para meus imóveis.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  Planejar uma produção assim
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
