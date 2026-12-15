"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Play,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Check,
  MessageCircle,
  CalendarCheck,
  BarChart3,
} from "lucide-react";
import { SERVICE_PILLARS, SHOWREEL_PRODUCTIONS, ServicePillar } from "@/data/thinkerData";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ============================================================================
// BESPOKE PROCEDURAL VISUALS FOR EACH OF THE 4 PILLARS
// ============================================================================

function ConteudoVisual() {
  const [slide, setSlide] = useState(0); // 0 => 01/02, 1 => 02/02

  return (
    <div className="relative w-full h-full flex flex-col justify-center">
      {/* Perspective Dark Monitor */}
      <div
        className="relative rounded-2xl bg-[#0B1221] border border-[#93A8FF]/22 p-4 sm:p-5 shadow-[0_28px_70px_rgba(8,13,26,0.28)] transition-transform duration-500"
        style={{ transform: "perspective(1100px) rotateY(-6deg) rotateX(2deg)" }}
      >
        {/* Browser/Monitor Top Chrome */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16]" />
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8FA6FF] uppercase">
            ASSERTIVA ENGENHARIA · FEED & CARROSSÉIS
          </span>
          <span className="font-mono-tech text-[10px] text-white/40">1080×1350</span>
        </div>

        {/* Art Grid — Slide 1 vs Slide 2 */}
        {slide === 0 ? (
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {/* Card 1 */}
            <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-[#162340] to-[#090F1E] border border-[#8FA6FF]/25 p-3 flex flex-col justify-between overflow-hidden relative">
              <div className="font-mono-tech text-[8px] text-[#8FA6FF] tracking-widest uppercase">
                ASSERTIVA
              </div>
              <div className="my-auto">
                <div className="w-10 h-[2px] bg-[#84CC16] mb-2" />
                <div className="font-display font-extrabold text-[11px] sm:text-xs text-white leading-tight">
                  VARANDA GOURMET PARA 10 PESSOAS
                </div>
              </div>
              <div className="font-mono-tech text-[8px] text-white/50">SLIDE 01/05 →</div>
            </div>

            {/* Card 2 */}
            <div className="aspect-[4/5] rounded-xl bg-gradient-to-b from-[#1A294B] via-[#0F1930] to-[#080D1A] border border-[#38BDF8]/30 p-3 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="w-5 h-5 rounded-md bg-[#8FA6FF]/20 border border-[#8FA6FF]/40 flex items-center justify-center font-mono-tech text-[8px] text-[#8FA6FF]">
                  A
                </span>
                <span className="font-mono-tech text-[7px] text-[#84CC16]">OBRA ENTREGUE</span>
              </div>
              <div className="rounded-lg bg-[#080D1A]/75 border border-white/10 p-2">
                <div className="h-10 rounded bg-gradient-to-tr from-[#FFB347]/35 via-[#7B95FF]/25 to-[#38BDF8]/30 mb-1.5" />
                <div className="font-display text-[9px] font-bold text-white leading-tight">
                  Integração sala + cozinha
                </div>
              </div>
              <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-2/3 bg-[#8FA6FF]" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="aspect-[4/5] rounded-xl bg-[#111A2E] border border-white/12 p-3 flex flex-col justify-between">
              <span className="font-mono-tech text-[8px] text-white/50">RIO CLARO · SP</span>
              <div>
                <div className="font-display font-light text-[10px] text-white/70">
                  Acabamento
                </div>
                <div className="font-display font-extrabold text-xs text-[#8FA6FF]">
                  PADRÃO ASSERTIVA
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                <span className="font-mono-tech text-[8px] text-white/60">AGENDAR VISITA</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[16/11] rounded-xl bg-gradient-to-br from-[#1B2B50] to-[#080D1A] border border-[#8FA6FF]/35 p-3.5 flex flex-col justify-between">
              <span className="font-mono-tech text-[8px] text-[#38BDF8] uppercase tracking-widest">
                PERFIL GOOGLE EMPRESA
              </span>
              <div>
                <div className="font-display font-bold text-xs text-white mb-1">
                  Assertiva Engenharia
                </div>
                <div className="flex items-center gap-1 text-[#FFB347] text-[10px]">
                  ★★★★★ <span className="text-white/60 font-mono-tech">5.0 · Atualizado</span>
                </div>
              </div>
            </div>
            <div className="aspect-[16/11] rounded-xl bg-[#080D1A] border border-[#93A8FF]/20 p-3.5 flex flex-col justify-between">
              <span className="font-mono-tech text-[8px] text-[#84CC16] uppercase tracking-widest">
                ROTEIRO EDITORIAL
              </span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-4/5 rounded bg-white/20" />
                <div className="h-1.5 w-3/5 rounded bg-[#8FA6FF]/50" />
                <div className="h-1.5 w-2/3 rounded bg-white/15" />
              </div>
              <span className="font-mono-tech text-[8px] text-white/50">
                CALENDÁRIO MENSAL ATIVO
              </span>
            </div>
          </div>
        )}

        {/* Monitor Stand Base */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <span className="text-[11px] sm:text-xs text-white/75 leading-snug">
            Identidade visual desenvolvida para a Assertiva Engenharia
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono-tech text-[11px] text-[#8FA6FF]">
              0{slide + 1} / 02
            </span>
            <button
              type="button"
              onClick={() => setSlide((s) => (s === 0 ? 1 : 0))}
              aria-label="Alternar prévia de identidade visual"
              className="w-7 h-7 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AudiovisualVisual({ onOpenShowreel }: { onOpenShowreel: (index: number) => void }) {
  const [reelIdx, setReelIdx] = useState(0);
  const prod = SHOWREEL_PRODUCTIONS[reelIdx];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* 9:16 Vertical Reels Frame */}
      <div className="relative w-[240px] sm:w-[272px] aspect-[9/16] rounded-[30px] bg-[#080D1A] border-[2px] border-[#93A8FF]/30 p-3 shadow-[0_30px_70px_rgba(8,13,26,0.34)] overflow-hidden flex flex-col justify-between">
        {/* Background Procedural Architectural Sunset Scene */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: `radial-gradient(circle at 55% 28%, ${prod.accent}42 0%, #101B33 48%, #070B14 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-blueprint-grid opacity-30" />

        {/* Subtle Architectural Lines */}
        <svg
          viewBox="0 0 260 460"
          className="absolute inset-0 w-full h-full opacity-80 pointer-events-none"
          aria-hidden="true"
        >
          <rect x="28" y="160" width="204" height="120" fill="#0B1325" fillOpacity="0.7" stroke={prod.accent} strokeOpacity="0.5" />
          <rect x="46" y="192" width="168" height="46" fill="#FFB347" fillOpacity="0.78" />
          <rect x="52" y="114" width="156" height="46" fill="#13203B" stroke="#8FA6FF" strokeOpacity="0.6" />
          <rect x="68" y="126" width="124" height="22" fill="#FFB347" fillOpacity="0.65" />
          <rect x="38" y="294" width="184" height="20" rx="3" fill="#38BDF8" fillOpacity="0.32" />
        </svg>

        {/* Top Reels Header */}
        <div className="relative z-10 flex items-center justify-between px-1 pt-1">
          <span className="px-2.5 py-1 rounded-full bg-[#080D1A]/75 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-white">
            0{reelIdx + 1} / 03
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#84CC16]/20 border border-[#84CC16]/40 font-mono-tech text-[9px] text-[#84CC16] uppercase">
            REELS · 4K
          </span>
        </div>

        {/* Center Interactive Play Trigger */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto">
          <button
            type="button"
            onClick={() => onOpenShowreel(reelIdx)}
            data-cursor="ASSISTIR"
            aria-label={`Assistir prévia ${prod.title}`}
            className="group relative w-16 h-16 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] flex items-center justify-center shadow-[0_0_35px_rgba(143,166,255,0.65)] transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full border-2 border-[#8FA6FF] animate-pulse-ring" />
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </button>
          <span className="mt-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-white/75">
            TOCAR PREVIEW
          </span>
        </div>

        {/* Bottom Caption + Paginator */}
        <div className="relative z-10 rounded-2xl bg-[#080D1A]/85 backdrop-blur-md border border-white/12 p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-display font-bold text-sm text-white leading-tight">
                {prod.title}
              </div>
              <div className="font-mono-tech text-[10px] text-[#8FA6FF]">
                {prod.duration} · {prod.format.split("·")[0]}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setReelIdx((p) => (p === 0 ? SHOWREEL_PRODUCTIONS.length - 1 : p - 1))
                }
                aria-label="Vídeo anterior"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setReelIdx((p) => (p + 1) % SHOWREEL_PRODUCTIONS.length)}
                aria-label="Próximo vídeo"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrafegoVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-full max-w-md">
        {/* Background Meta Ads Control Card */}
        <div className="rounded-2xl bg-[#0B1221] border border-[#93A8FF]/22 p-5 shadow-[0_24px_64px_rgba(8,13,26,0.26)]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8FA6FF]">
              META ADS · GERENCIADOR DE CAMPANHAS
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech text-[#84CC16]">
              <TrendingUp className="w-3.5 h-3.5" />
              +42% qualificados
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3.5 items-stretch mb-4">
            {/* Stylized Mobile Ad Preview */}
            <div className="col-span-5 rounded-xl bg-[#111A2E] border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-4 h-4 rounded-full bg-thinker-aura" />
                <div className="h-1.5 w-14 rounded bg-white/40" />
              </div>
              <div className="aspect-[4/5] rounded-lg bg-gradient-to-br from-[#1A2D54] via-[#111A2E] to-[#070B14] border border-[#8FA6FF]/25 p-2 flex flex-col justify-end relative overflow-hidden">
                <div className="w-full h-1/2 rounded bg-gradient-to-t from-[#FFB347]/35 to-transparent mb-1.5" />
                <div className="font-mono-tech text-[7px] text-[#8FA6FF]">PATROCINADO</div>
                <div className="font-display font-bold text-[9px] text-white leading-tight">
                  3 Suítes · Campos do Conde
                </div>
              </div>
              <div className="mt-2 py-1 rounded bg-[#8FA6FF] text-[#080D1A] text-center font-mono-tech text-[8px] font-bold">
                ENVIAR MENSAGEM
              </div>
            </div>

            {/* Live Ad Set Performance Bars */}
            <div className="col-span-7 flex flex-col justify-between gap-2.5">
              {[
                { name: "Criativo 01 · Abertura com valor", rate: "86%", active: true },
                { name: "Criativo 02 · Tour Varanda Gourmet", rate: "74%", active: true },
                { name: "Criativo 03 · Drone + Bairro", rate: "62%", active: false },
              ].map((ad) => (
                <div
                  key={ad.name}
                  className="rounded-xl bg-[#080D1A] border border-white/8 p-2.5"
                >
                  <div className="flex items-center justify-between text-[10px] mb-1.5">
                    <span className="text-white/85 font-medium truncate pr-2">{ad.name}</span>
                    <span className="font-mono-tech text-[#8FA6FF] shrink-0">{ad.rate}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: ad.rate,
                        background: ad.active
                          ? "linear-gradient(90deg, #7B95FF, #38BDF8)"
                          : "rgba(255,255,255,0.28)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Signature Dark Bottom Bar with Pulsing Lime-Green Badge */}
          <div className="rounded-xl bg-[#070B14] border border-[#84CC16]/30 px-4 py-3 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#84CC16] uppercase">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#84CC16] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#84CC16]" />
              </span>
              CAMPANHA ATIVA
            </span>

            <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-white">
              <MessageCircle className="w-3.5 h-3.5 text-[#8FA6FF]" />
              Conversas no WhatsApp
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComercialVisual() {
  const funnelSteps = [
    { label: "Conversas iniciadas no WhatsApp", value: "128", pct: 100, color: "#7B95FF" },
    { label: "Qualificados dentro da faixa de preço", value: "84", pct: 68, color: "#5CC8FF" },
    { label: "Visitas agendadas com corretor", value: "39", pct: 44, color: "#84CC16" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-[#0B1221] border border-[#93A8FF]/22 p-5 shadow-[0_24px_64px_rgba(8,13,26,0.26)]">
        <div className="flex items-center justify-between pb-3 mb-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#8FA6FF]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/80">
              PAINEL COMERCIAL · CONVERSÃO EM VISITAS
            </span>
          </div>
          <span className="font-mono-tech text-[10px] text-[#84CC16]">+2.8x VISITAS</span>
        </div>

        {/* Funnel Bars */}
        <div className="space-y-4 mb-5">
          {funnelSteps.map((step) => (
            <div key={step.label}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-white/75">{step.label}</span>
                <span className="font-mono-tech font-semibold text-white">{step.value}</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Script Intelligence Preview */}
        <div className="rounded-xl bg-[#111A2E] border border-[#93A8FF]/18 p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#8FA6FF]">
              AJUSTE DE ABORDAGEM APLICADO
            </span>
            <CalendarCheck className="w-4 h-4 text-[#84CC16]" />
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            “Envie o valor junto com o diferencial do condomínio + vídeo de 15s do trajeto e
            ofereça dois horários de visita na mesma semana.”
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN SERVICOS SECTION (PINNED HORIZONTAL ON DESKTOP, FLUID TABS ON MOBILE)
// ============================================================================

interface ServicosSectionProps {
  onOpenShowreel: (index: number) => void;
  onSelectTopic?: (topic: string) => void;
}

export function ServicosSection({
  onOpenShowreel,
  onSelectTopic,
}: ServicosSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollTo } = useThinkerApp();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const pinEl = pinRef.current;
        const viewportEl = viewportRef.current;
        const trackEl = trackRef.current;
        if (!pinEl || !viewportEl || !trackEl) return;

        const getDistance = () =>
          Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

        const tween = gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${Math.max(1800, getDistance() * 1.15)}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(
                  0.04,
                  self.progress
                )})`;
              }
              const idx = Math.min(
                SERVICE_PILLARS.length - 1,
                Math.round(self.progress * (SERVICE_PILLARS.length - 1))
              );
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        stRef.current = tween.scrollTrigger || null;

        return () => {
          stRef.current = null;
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToPillar = (idx: number) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (st && window.innerWidth >= 768) {
      const targetProgress = idx / (SERVICE_PILLARS.length - 1);
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      scrollTo(targetScroll, 0);
    }
  };

  const handlePillarCta = (pillar: ServicePillar) => {
    onSelectTopic?.(pillar.diagnosticTopic);
    scrollTo("#diagnostico", -64);
  };

  const renderVisual = (id: ServicePillar["id"]) => {
    switch (id) {
      case "conteudo":
        return <ConteudoVisual />;
      case "audiovisual":
        return <AudiovisualVisual onOpenShowreel={onOpenShowreel} />;
      case "trafego":
        return <TrafegoVisual />;
      case "comercial":
        return <ComercialVisual />;
    }
  };

  const mobilePillar = SERVICE_PILLARS[activeIndex];

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className="relative w-full bg-[#F5F6FA] text-[#0B1221]"
    >
      {/* DESKTOP PINNED HORIZONTAL EXPERIENCE (>= 768px) */}
      <div
        ref={pinRef}
        className="hidden md:flex flex-col justify-between min-h-screen w-full bg-[#F5F6FA] bg-editorial-grid pt-24 pb-10 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-6 items-end mb-7">
            <div className="col-span-6">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#525B70] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
                SERVIÇOS THINKER
              </div>
              <h2 className="font-display text-3xl lg:text-[2.85rem] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0B1221]">
                Como ajudamos a vender imóveis.
              </h2>
            </div>
            <div className="col-span-6">
              <p className="text-sm lg:text-base text-[#525B70] leading-relaxed max-w-xl ml-auto">
                Imobiliárias, corretores e construtoras podem contratar uma produção pontual ou
                contar com a Thinker todo mês, da escolha dos imóveis ao acompanhamento dos
                contatos.
              </p>
            </div>
          </div>

          {/* Synchronized Pillar Navigation + Counter + Progress Bar */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#0B1221]/10 mb-6">
            <div className="flex items-center gap-2">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => jumpToPillar(idx)}
                    data-cursor="VER PILAR"
                    className={`px-4 py-2 rounded-full font-display text-sm font-semibold transition-all flex items-center gap-2 ${
                      isActive
                        ? "bg-[#0B1221] text-white shadow-md"
                        : "bg-white/80 text-[#525B70] hover:text-[#0B1221] border border-[#0B1221]/10"
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isActive ? "text-[#8FA6FF]" : "text-[#525B70]/60"
                      }`}
                    >
                      {pillar.index}
                    </span>
                    <span>{pillar.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <div className="w-28 lg:w-40 h-1 rounded-full bg-[#0B1221]/10 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[#7B95FF]"
                  style={{ transform: "scaleX(0.04)" }}
                />
              </div>
              <span className="font-mono-tech text-xs font-semibold text-[#0B1221] tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} / 04
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Rail Viewport */}
        <div
          ref={viewportRef}
          className="relative flex-1 w-full overflow-hidden flex items-center"
        >
          <div ref={trackRef} className="flex items-stretch will-change-transform">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="w-screen shrink-0 px-6 sm:px-8 flex items-center justify-center"
              >
                <div className="w-full max-w-7xl rounded-3xl bg-white border border-[#0B1221]/10 shadow-[0_24px_65px_rgba(11,18,33,0.08)] p-7 lg:p-10 grid grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Copy Column */}
                  <div className="col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2.5 mb-4">
                        <span className="px-2.5 py-1 rounded-md bg-[#0B1221] text-[#8FA6FF] font-mono-tech text-[11px] font-semibold tracking-[0.2em]">
                          {pillar.index}
                        </span>
                        <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#525B70] uppercase">
                          {pillar.eyebrow}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl lg:text-4xl font-extrabold tracking-[-0.025em] text-[#0B1221] leading-[1.12] mb-4">
                        {pillar.title}
                      </h3>

                      <p className="text-sm lg:text-base text-[#525B70] leading-relaxed mb-6">
                        {pillar.description}
                      </p>

                      {/* 6 Lime-Green Bullets */}
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-7">
                        {pillar.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-center gap-2.5 text-xs lg:text-sm font-medium text-[#0B1221]"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#84CC16]/18 border border-[#84CC16]/50 flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 text-[#5b8e0d] stroke-[3]" />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <MagneticButton
                        onClick={() => handlePillarCta(pillar)}
                        cursorLabel="COMEÇAR"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0B1221] hover:bg-[#111A2E] text-white font-display font-bold text-sm transition-colors shadow-lg"
                      >
                        <span>{pillar.cta}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#8FA6FF]" />
                      </MagneticButton>
                    </div>
                  </div>

                  {/* Right Bespoke Interactive Visual */}
                  <div className="col-span-6">{renderVisual(pillar.id)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE FLUID TABS EXPERIENCE (< 768px — NO SCROLL PINNING) */}
      <div className="md:hidden py-20 px-5 bg-[#F5F6FA]">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#525B70] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
            SERVIÇOS THINKER
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B1221] mb-3">
            Como ajudamos a vender imóveis.
          </h2>
          <p className="text-sm text-[#525B70] leading-relaxed">
            Imobiliárias, corretores e construtoras podem contratar uma produção pontual ou contar
            com a Thinker todo mês, da escolha dos imóveis ao acompanhamento dos contatos.
          </p>
        </div>

        {/* Scrollable Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-5">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-4 py-2.5 rounded-full font-display text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#0B1221] text-white"
                    : "bg-white text-[#525B70] border border-[#0B1221]/10"
                }`}
              >
                <span className="font-mono-tech text-[11px] mr-1.5 opacity-70">
                  {pillar.index}
                </span>
                {pillar.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Card */}
        <div className="rounded-3xl bg-white border border-[#0B1221]/10 p-6 shadow-lg space-y-6">
          <div>
            <div className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#7B95FF] uppercase mb-2">
              {mobilePillar.eyebrow} · {mobilePillar.index} / 04
            </div>
            <h3 className="font-display text-2xl font-extrabold text-[#0B1221] leading-tight mb-3">
              {mobilePillar.title}
            </h3>
            <p className="text-sm text-[#525B70] leading-relaxed mb-5">
              {mobilePillar.description}
            </p>

            <ul className="grid grid-cols-1 gap-2.5 mb-6">
              {mobilePillar.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-[#0B1221]">
                  <span className="w-2 h-2 rounded-full bg-[#84CC16] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handlePillarCta(mobilePillar)}
              className="w-full py-3.5 px-5 rounded-full bg-[#0B1221] text-white font-display font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>{mobilePillar.cta}</span>
              <ArrowUpRight className="w-4 h-4 text-[#8FA6FF]" />
            </button>
          </div>

          <div className="pt-2">{renderVisual(mobilePillar.id)}</div>
        </div>
      </div>
    </section>
  );
}
