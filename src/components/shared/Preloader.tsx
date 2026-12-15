"use client";

import React, { useEffect, useState } from "react";
import { ThinkerLogo } from "./ThinkerLogo";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"counting" | "curtain" | "done">("counting");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("thinker_preloader_seen") === "1") {
        setPhase("done");
        onComplete?.();
        return;
      }
    } catch {
      // Ignore storage errors in private mode
    }

    let rafId = 0;
    const startTime = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out with subtle micro-pause around 75%
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setPhase("curtain");
          try {
            sessionStorage.setItem("thinker_preloader_seen", "1");
          } catch {
            // ignore
          }
          setTimeout(() => {
            setPhase("done");
            onComplete?.();
          }, 820);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase === "curtain"}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#080D1A] px-6 py-8 sm:px-12 sm:py-10 pointer-events-auto select-none overflow-hidden"
      style={{
        clipPath:
          phase === "curtain"
            ? "inset(0% 0% 100% 0%)"
            : "inset(0% 0% 0% 0%)",
        transition: "clip-path 0.82s cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      {/* Subtle architectural telemetry grid */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-35" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <ThinkerLogo size="sm" variant="dark" />
        <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#8FA6FF]/85 uppercase">
          RIO CLARO · SP
        </span>
      </div>

      {/* Center Telemetry & Counter */}
      <div className="relative z-10 my-auto max-w-4xl w-full mx-auto">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse" />
            <span className="font-mono-tech text-xs sm:text-sm tracking-[0.24em] text-white/80 uppercase">
              THINKER // MARKETING IMOBILIÁRIO
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#8FA6FF]/75 hidden sm:inline">
            SYS.READY
          </span>
        </div>

        {/* 1px Signature Progress Bar */}
        <div className="relative w-full h-[1px] bg-white/10 overflow-hidden mb-8">
          <div
            className="absolute inset-y-0 left-0 bg-[#8FA6FF] shadow-[0_0_16px_rgba(143,166,255,0.85)]"
            style={{
              width: `${progress}%`,
              transition: "width 60ms linear",
            }}
          />
        </div>

        <div className="flex items-end justify-between">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45 space-y-1">
            <div>DO ANÚNCIO À VISITA.</div>
            <div className="text-[#8FA6FF]/80">DA VISITA À VENDA.</div>
          </div>

          <div className="font-mono-tech text-5xl sm:text-7xl md:text-8xl font-medium tracking-tight text-white tabular-nums leading-none">
            {String(progress).padStart(2, "0")}
            <span className="text-[#8FA6FF] text-2xl sm:text-4xl align-top ml-1">%</span>
          </div>
        </div>
      </div>

      {/* Bottom Metadata */}
      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.22em] text-white/35 uppercase">
        <span>CONTEÚDO · AUDIOVISUAL · TRÁFEGO · COMERCIAL</span>
        <span>VÍDEOS COM IA</span>
      </div>
    </div>
  );
}
