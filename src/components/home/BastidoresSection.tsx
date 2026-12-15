"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BASTIDORES_CARDS, buildWhatsAppLink } from "@/data/thinkerData";
import { usePerformanceTier } from "@/lib/performance";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SpotlightTiltCardProps {
  card: (typeof BASTIDORES_CARDS)[number];
  enableTilt: boolean;
}

function SpotlightTiltCard({ card, enableTilt }: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const el = cardRef.current;
    const bloom = bloomRef.current;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * 100;
      const py = ((clientY - rect.top) / rect.height) * 100;
      const ry = ((px - 50) / 50) * 5.2;
      const rx = ((50 - py) / 50) * 5.2;

      el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      el.style.background = `radial-gradient(320px circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(143,166,255,0.75), rgba(147,168,255,0.14) 55%)`;

      if (bloom) {
        bloom.style.opacity = "1";
        bloom.style.background = `radial-gradient(280px circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(143,166,255,0.12), transparent 65%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      cardRef.current.style.background = "rgba(147, 168, 255, 0.14)";
    }
    if (bloomRef.current) {
      bloomRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="WHATSAPP"
      className="bastidores-card group relative rounded-2xl p-[1px] transition-transform duration-300 ease-out will-change-transform"
      style={{ background: "rgba(147, 168, 255, 0.14)" }}
    >
      <div className="relative h-full rounded-[15px] bg-[#111A2E] p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
        {/* Subtle inner spotlight bloom — mutated directly via ref (0 React re-renders) */}
        <div
          ref={bloomRef}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ opacity: 0 }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1A] border border-[#93A8FF]/22 font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#8FA6FF] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
              {card.tag}
            </span>
            <span className="font-mono-tech text-xs text-white/30">{card.index}</span>
          </div>

          <h3 className="font-display text-2xl font-bold text-white tracking-[-0.02em] mb-4">
            {card.title}
          </h3>

          <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed mb-8">
            {card.description}
          </p>
        </div>

        <div className="relative z-10 pt-5 border-t border-white/10">
          <a
            href={buildWhatsAppLink(card.whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#8FA6FF] group-hover:text-white transition-colors"
          >
            <span>{card.cta}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function BastidoresSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { tier } = usePerformanceTier();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bastidores-card",
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bastidores"
      ref={sectionRef}
      className="relative w-full bg-[#080D1A] text-white py-20 sm:py-28 border-t border-white/5 contain-paint"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#8FA6FF] mb-4">
              <span className="w-6 h-[1px] bg-[#8FA6FF]" />
              BASTIDORES
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
              Por trás de cada anúncio.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl lg:ml-auto">
              Nossa equipe usa ferramentas próprias para preparar as fotos, organizar os arquivos e
              adaptar cada imóvel aos canais de divulgação.
            </p>
          </div>
        </div>

        {/* 3 Tilt + Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BASTIDORES_CARDS.map((card) => (
            <SpotlightTiltCard key={card.id} card={card} enableTilt={tier !== "low"} />
          ))}
        </div>
      </div>
    </section>
  );
}
