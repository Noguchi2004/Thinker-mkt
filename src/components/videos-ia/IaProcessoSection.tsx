"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IA_PROCESS_STEPS } from "@/data/thinkerData";
import { MagneticButton } from "@/components/shared/MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface IaProcessoSectionProps {
  onOpenBriefing: () => void;
}

export function IaProcessoSection({ onOpenBriefing }: IaProcessoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "center 50%",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        ".ia-step-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="processo-ia"
      ref={sectionRef}
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-20 sm:py-28 border-t border-[#0B1221]/8 contain-paint"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0B1221]/10 shadow-sm font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#7B95FF] uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
            COMO CONTRATAR
          </div>

          <h2 className="font-display text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[#0B1221]">
            <span className="font-light text-[#0B1221]/85">
              Quatro passos separam sua ideia de um vídeo com IA{" "}
            </span>
            <span className="font-extrabold text-[#0B1221]">pronto para publicar.</span>
          </h2>
        </div>

        {/* 4 Connected Cards with Scroll-Animated Progress Line */}
        <div className="relative mb-16 sm:mb-20">
          {/* Desktop Animated Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[8%] right-[8%] h-[2px] bg-[#0B1221]/10 overflow-hidden"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#7B95FF] via-[#38BDF8] to-[#84CC16]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IA_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="ia-step-card relative rounded-3xl bg-white border border-[#0B1221]/10 p-6 sm:p-7 shadow-[0_14px_40px_rgba(11,18,33,0.05)] hover:border-[#7B95FF]/45 transition-all"
              >
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#080D1A] text-[#38BDF8] font-mono-tech text-sm font-bold flex items-center justify-center mb-6 shadow-md">
                  {step.number}
                </div>

                <h3 className="font-display text-xl font-extrabold text-[#0B1221] mb-3 leading-snug">
                  {step.title}
                </h3>

                <p className="text-sm text-[#525B70] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Gradient CTA Banner (#7B95FF -> #38BDF8) with Subtle Shimmer */}
        <div className="relative rounded-[30px] bg-thinker-signature p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_30px_80px_rgba(123,149,255,0.34)]">
          {/* Shimmer sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer-sweep"
          />
          <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-20" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.24em] text-[#080D1A]/75 uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#080D1A]" />
                SEU VÍDEO COMEÇA POR AQUI
              </div>
              <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#080D1A] leading-[1.06]">
                Conte sua ideia para a Thinker.
              </h3>
            </div>

            <MagneticButton
              onClick={onOpenBriefing}
              cursorLabel="CRIAR COM IA"
              className="self-start lg:self-center inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#080D1A] hover:bg-[#111A2E] text-white font-display font-extrabold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-[0_20px_50px_rgba(8,13,26,0.35)] transition-colors"
            >
              <span>MONTAR MEU PROJETO ↗</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
