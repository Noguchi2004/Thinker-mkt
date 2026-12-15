"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Phone,
} from "lucide-react";
import {
  DIAGNOSTIC_BOTTLENECKS,
  DIAGNOSTIC_PROFILES,
  DIAGNOSTIC_VOLUMES,
  THINKER_CONTACT,
  buildWhatsAppLink,
} from "@/data/thinkerData";
import { WhatsAppIcon } from "@/components/shared/Icons";
import { MagneticButton } from "@/components/shared/MagneticButton";

interface DiagnosticoSectionProps {
  preselectedTopic?: string | null;
}

function getRecommendation(profileId: string, bottleneckId: string) {
  if (bottleneckId === "curiosos") {
    return {
      title: "Filtro de Criativos + Alinhamento de Tráfego e Faixa de Valor",
      summary:
        "O primeiro passo é reestruturar os vídeos e carrosséis informando faixa de valor, bairro e perfil do imóvel já nos 3 segundos iniciais, realocando a verba do Meta Ads para anúncios que geram visitas reais.",
      actions: [
        "Regravação ou reedição de ganchos filtrando faixa de preço",
        "Revisão diária de campanhas baseada no feedback dos corretores",
        "Script de primeira resposta para confirmar perfil antes da visita",
      ],
    };
  }
  if (bottleneckId === "producao") {
    return {
      title: "Captação Estratégica Multi-Canal (Reels + Portal + WhatsApp)",
      summary:
        "Recomendamos começar selecionando os 3 a 5 imóveis com maior potencial de giro para uma diária dirigida: fotos de portal, vídeos verticais para anúncio e trechos curtos para os corretores enviarem no atendimento.",
      actions: [
        "Roteiro de percurso destacando conexão entre ambientes",
        "Captação com câmera + drone + organização imediata no Drive",
        "Carrosséis editoriais destacando diferenciais que geram desejo",
      ],
    };
  }
  if (bottleneckId === "atendimento") {
    return {
      title: "Alinhamento Comercial + Kit de Resposta Visual no WhatsApp",
      summary:
        "Quando a conversa para depois do “qual o valor?”, o problema está na transição entre anúncio e abordagem. Unimos revisão real das conversas com vídeos de apoio (trajeto, planta, alternativas) para destravar visitas.",
      actions: [
        "Auditoria das últimas conversas e mapeamento das objeções",
        "Treinamento prático do time para propor visita e retomar leads",
        "Criação de peças curtas de apoio para dúvidas recorrentes",
      ],
    };
  }
  const roleLabel =
    profileId === "construtora"
      ? "lançamentos e unidades da construtora"
      : profileId === "corretor"
        ? "sua operação individual"
        : "sua carteira e equipe de corretores";
  return {
    title: "Operação Integrada Thinker: Conteúdo, Audiovisual, Tráfego e Comercial",
    summary: `Para ${roleLabel}, o maior ganho vem de colocar produção, anúncios e atendimento na mesma cadência mensal — escolhendo juntos quais imóveis priorizar e medindo quantas conversas viram visitas.`,
    actions: [
      "Priorização mensal dos imóveis com maior potencial de venda",
      "Produção recorrente (Reels, fotos, carrosséis e campanhas)",
      "Alinhamento periódico entre performance de anúncio e atendimento",
    ],
  };
}

export function DiagnosticoSection({ preselectedTopic }: DiagnosticoSectionProps) {
  // 0 = intro screen, 1 = profile, 2 = bottleneck, 3 = volume + contact, 4 = instant recommendation
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<string>("");
  const [bottleneck, setBottleneck] = useState<string>("");
  const [volume, setVolume] = useState<string>(DIAGNOSTIC_VOLUMES[1]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const profileLabel =
    DIAGNOSTIC_PROFILES.find((p) => p.id === profile)?.label || "Não informado";
  const bottleneckLabel =
    DIAGNOSTIC_BOTTLENECKS.find((b) => b.id === bottleneck)?.label || "Não informado";

  const recommendation = getRecommendation(profile, bottleneck);

  const canFinishStep3 = name.trim().length >= 2 && whatsapp.trim().length >= 8;

  const whatsappSummaryMessage = [
    "Olá, Thinker! Fiz o diagnóstico no site e quero aprofundar a análise:",
    `• Nome: ${name || "Não informado"}`,
    `• Cidade: ${city || "Não informada"}`,
    `• WhatsApp: ${whatsapp || "Não informado"}`,
    `• Perfil: ${profileLabel}`,
    `• Principal desafio: ${bottleneckLabel}`,
    `• Volume de imóveis: ${volume}`,
    preselectedTopic ? `• Interesse inicial: ${preselectedTopic}` : "",
    `• Recomendação exibida: ${recommendation.title}`,
  ]
    .filter(Boolean)
    .join("\n");

  const resetForm = () => {
    setStep(0);
    setProfile("");
    setBottleneck("");
    setVolume(DIAGNOSTIC_VOLUMES[1]);
    setName("");
    setCity("");
    setWhatsapp("");
  };

  return (
    <section
      id="diagnostico"
      className="relative w-full bg-[#070B16] text-white py-24 sm:py-32 border-t border-white/5 overflow-hidden section-cv-auto"
    >
      {/* Ambient Radial Aura (pure radial-gradient, GPU friendly) */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[740px] h-[740px] opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, rgba(123,149,255,0.35) 0%, rgba(123,149,255,0.08) 42%, rgba(7,11,22,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Exact Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#8FA6FF] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
              DIAGNÓSTICO INTERATIVO
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white mb-5">
              Onde você perde mais oportunidades?
            </h2>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-10">
              Conte o que acontece entre o anúncio e o atendimento. Você recebe uma primeira
              recomendação na tela e pode aprofundar a análise com a equipe pelo WhatsApp.
            </p>

            {/* Direct Contact Block */}
            <div className="rounded-2xl bg-[#111A2E]/80 border border-[#93A8FF]/18 p-5 inline-flex flex-col gap-1.5">
              <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8FA6FF] uppercase">
                CONTATO DIRETO
              </span>
              <a
                href={THINKER_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold text-white hover:text-[#8FA6FF] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#84CC16]" />
                {THINKER_CONTACT.whatsappFormatted}
              </a>
            </div>
          </div>

          {/* Right Functional Multi-Step Card (#111A2E) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111A2E] border border-[#93A8FF]/20 p-6 sm:p-9 shadow-[0_32px_90px_rgba(3,6,14,0.75)] relative overflow-hidden">
              {/* Top Step Progress Strip */}
              {step > 0 && (
                <div className="mb-7">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-white/55 mb-2.5">
                    <span>ETAPA 0{step} / 04</span>
                    <span className="text-[#8FA6FF]">
                      {step === 1 && "PERFIL"}
                      {step === 2 && "PRINCIPAL GARGALO"}
                      {step === 3 && "VOLUME & CONTATO"}
                      {step === 4 && "RECOMENDAÇÃO PRONTA"}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7B95FF] to-[#38BDF8] transition-all duration-500"
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {/* STEP 0: EXACT INTRO SCREEN */}
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    {preselectedTopic && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8FA6FF]/15 border border-[#8FA6FF]/35 text-[#8FA6FF] font-mono-tech text-[10px] uppercase tracking-wider mb-5">
                        FOCO SELECIONADO: {preselectedTopic}
                      </div>
                    )}

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.02em] mb-3">
                      Qual é a sua prioridade?
                    </h3>

                    <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-7">
                      Escolha seu perfil, indique o principal desafio e informe seu contato para
                      ver por onde começar.
                    </p>

                    {/* 3 Exact Intro Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                      {[
                        { icon: Clock, text: "Cerca de 2 minutos" },
                        { icon: CheckCircle2, text: "Perguntas objetivas" },
                        { icon: Sparkles, text: "Recomendação na tela" },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.text}
                            className="rounded-xl bg-[#080D1A]/80 border border-[#93A8FF]/16 px-4 py-3.5 flex items-center gap-2.5"
                          >
                            <Icon className="w-4 h-4 text-[#84CC16] shrink-0" />
                            <span className="text-xs sm:text-sm font-medium text-white/90">
                              {item.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <MagneticButton
                      onClick={() => setStep(1)}
                      cursorLabel="COMEÇAR"
                      className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_0_32px_rgba(143,166,255,0.32)] transition-colors"
                    >
                      <span>Começar</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>

                    <p className="mt-6 text-xs text-white/45 leading-relaxed">
                      Seus dados são usados somente para este diagnóstico e para o contato da
                      Thinker.
                    </p>
                  </motion.div>
                )}

                {/* STEP 1: PERFIL */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32 }}
                  >
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Qual é o seu perfil hoje?
                    </h3>
                    <p className="text-sm text-white/60 mb-6">
                      Selecione a opção que melhor descreve sua operação.
                    </p>

                    <div className="space-y-3 mb-7">
                      {DIAGNOSTIC_PROFILES.map((item) => {
                        const selected = profile === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setProfile(item.id);
                              setStep(2);
                            }}
                            className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                              selected
                                ? "bg-[#8FA6FF]/15 border-[#8FA6FF] text-white"
                                : "bg-[#080D1A]/75 border-white/10 hover:border-[#8FA6FF]/45 text-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-display font-bold text-base">
                                {item.label}
                              </span>
                              <ArrowRight className="w-4 h-4 text-[#8FA6FF]" />
                            </div>
                            <p className="text-xs sm:text-sm text-white/60 mt-1">
                              {item.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-white/50 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Voltar
                    </button>
                  </motion.div>
                )}

                {/* STEP 2: PRINCIPAL GARGALO */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32 }}
                  >
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Qual é o maior gargalo entre o anúncio e a visita?
                    </h3>
                    <p className="text-sm text-white/60 mb-6">
                      Escolha o cenário que mais trava suas oportunidades hoje.
                    </p>

                    <div className="space-y-3 mb-7">
                      {DIAGNOSTIC_BOTTLENECKS.map((item) => {
                        const selected = bottleneck === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setBottleneck(item.id);
                              setStep(3);
                            }}
                            className={`w-full text-left rounded-2xl p-4 border transition-all ${
                              selected
                                ? "bg-[#8FA6FF]/15 border-[#8FA6FF] text-white"
                                : "bg-[#080D1A]/75 border-white/10 hover:border-[#8FA6FF]/45 text-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-display font-semibold text-sm sm:text-base leading-snug">
                                {item.label}
                              </span>
                              <ArrowRight className="w-4 h-4 text-[#8FA6FF] shrink-0" />
                            </div>
                            <p className="text-xs text-white/55 mt-1">{item.description}</p>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-white/50 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Voltar
                    </button>
                  </motion.div>
                )}

                {/* STEP 3: VOLUME + CONTATO */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32 }}
                  >
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Volume de imóveis e seu contato
                    </h3>
                    <p className="text-sm text-white/60 mb-6">
                      Assim montamos uma recomendação inicial alinhada ao seu momento.
                    </p>

                    <div className="mb-5">
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8FA6FF] mb-2.5">
                        Quantos imóveis quer divulgar agora?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DIAGNOSTIC_VOLUMES.map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setVolume(v)}
                            className={`px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all ${
                              volume === v
                                ? "bg-[#8FA6FF]/18 border-[#8FA6FF] text-white"
                                : "bg-[#080D1A]/75 border-white/10 text-white/70 hover:border-white/25"
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label
                          htmlFor="diag-name"
                          className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                        >
                          Seu nome *
                        </label>
                        <input
                          id="diag-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex.: Carlos Eduardo"
                          className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#8FA6FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-city"
                          className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                        >
                          Cidade / Região
                        </label>
                        <input
                          id="diag-city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Ex.: Rio Claro, SP"
                          className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#8FA6FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
                        />
                      </div>
                    </div>

                    <div className="mb-7">
                      <label
                        htmlFor="diag-whatsapp"
                        className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                      >
                        WhatsApp com DDD *
                      </label>
                      <input
                        id="diag-whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="(19) 99999-9999"
                        className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#8FA6FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-white/50 hover:text-white transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Voltar
                      </button>

                      <button
                        type="button"
                        disabled={!canFinishStep3}
                        onClick={() => setStep(4)}
                        className="px-7 py-3.5 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] disabled:opacity-40 disabled:pointer-events-none text-[#080D1A] font-display font-bold text-sm inline-flex items-center gap-2 transition-colors"
                      >
                        Ver minha recomendação
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: INSTANT RECOMMENDATION ON SCREEN */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/40 text-[#84CC16] font-mono-tech text-[10px] uppercase tracking-widest mb-4">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      PRIMEIRA RECOMENDAÇÃO PARA {name.toUpperCase()}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                      {recommendation.title}
                    </h3>

                    <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                      {recommendation.summary}
                    </p>

                    <div className="rounded-2xl bg-[#080D1A] border border-[#93A8FF]/18 p-5 mb-6">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8FA6FF] mb-3">
                        POR ONDE COMEÇAR NOS PRÓXIMOS 15 DIAS
                      </div>
                      <ul className="space-y-2.5">
                        {recommendation.actions.map((act) => (
                          <li key={act} className="flex items-start gap-2.5 text-sm text-white/85">
                            <span className="w-2 h-2 rounded-full bg-[#84CC16] mt-1.5 shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <MagneticButton
                        href={buildWhatsAppLink(whatsappSummaryMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        cursorLabel="WHATSAPP"
                        className="flex-1 py-4 px-6 rounded-full bg-[#84CC16] hover:bg-[#75b812] text-[#080D1A] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(132,204,22,0.28)] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Aprofundar no WhatsApp</span>
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="py-3.5 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-xs font-mono-tech uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Refazer
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
