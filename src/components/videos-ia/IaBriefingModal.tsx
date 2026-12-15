"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  CalendarClock,
  RotateCcw,
} from "lucide-react";
import {
  AI_BRIEFING_BASE,
  AI_BRIEFING_FORMATS,
  AI_BRIEFING_TYPES,
  buildWhatsAppLink,
} from "@/data/thinkerData";
import { WhatsAppIcon } from "@/components/shared/Icons";

interface IaBriefingModalProps {
  open: boolean;
  initialTypeIndex?: number | null;
  onClose: () => void;
}

export function IaBriefingModal({
  open,
  initialTypeIndex = null,
  onClose,
}: IaBriefingModalProps) {
  const [step, setStep] = useState(1); // 1..4, 5 = confirmation screen
  const [videoType, setVideoType] = useState<string>("");
  const [format, setFormat] = useState<string>("");
  const [baseMaterial, setBaseMaterial] = useState<string>("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [idea, setIdea] = useState("");

  useEffect(() => {
    if (open) {
      if (initialTypeIndex !== null && AI_BRIEFING_TYPES[initialTypeIndex]) {
        setVideoType(AI_BRIEFING_TYPES[initialTypeIndex].label);
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [open, initialTypeIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const canComplete = name.trim().length >= 2 && idea.trim().length >= 4;

  const briefingMessage = [
    "Olá, Thinker! Montei meu briefing de Vídeo com IA pelo site:",
    `• Tipo de vídeo: ${videoType || "A definir"}`,
    `• Formato: ${format || "A definir"}`,
    `• Material de base: ${baseMaterial || "A definir"}`,
    `• Nome: ${name}`,
    company ? `• Empresa / Projeto: ${company}` : "",
    `• Ideia / Objetivo: ${idea}`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleReset = () => {
    setStep(1);
    setVideoType("");
    setFormat("");
    setBaseMaterial("");
    setName("");
    setCompany("");
    setIdea("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[135] flex items-center justify-center p-4 sm:p-6 bg-[#04070F]/84 backdrop-blur-xl"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0B1221] border border-[#93A8FF]/25 p-6 sm:p-9 text-white shadow-[0_32px_100px_rgba(0,0,0,0.75)]"
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar briefing"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header + Progress */}
            <div className="mb-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7B95FF]/15 border border-[#7B95FF]/35 font-mono-tech text-[10px] tracking-[0.2em] text-[#38BDF8] uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                MONTAR MEU VÍDEO COM IA
              </div>

              {step <= 4 && (
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-white/50 mb-2">
                    <span>PASSO 0{step} / 04</span>
                    <span className="text-[#8FA6FF]">
                      {step === 1 && "TIPO DE VÍDEO"}
                      {step === 2 && "FORMATO"}
                      {step === 3 && "MATERIAL DE BASE"}
                      {step === 4 && "SUA IDEIA"}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-thinker-signature transition-all duration-400"
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {/* STEP 1: TIPO DE VÍDEO */}
              {step === 1 && (
                <motion.div
                  key="ia-step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.28 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Qual tipo de vídeo você quer criar?
                  </h3>
                  <p className="text-sm text-white/60 mb-6">
                    Escolha o objetivo principal para direcionarmos roteiro e estética.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {AI_BRIEFING_TYPES.map((item) => {
                      const active = videoType === item.label;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setVideoType(item.label);
                            setStep(2);
                          }}
                          className={`text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                            active
                              ? "bg-[#7B95FF]/18 border-[#7B95FF]"
                              : "bg-[#111A2E] border-white/10 hover:border-[#8FA6FF]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-display font-bold text-sm sm:text-base text-white">
                              {item.label}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                          </div>
                          <p className="text-xs text-white/60 leading-relaxed">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: FORMATO */}
              {step === 2 && (
                <motion.div
                  key="ia-step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.28 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Em qual formato o vídeo será publicado?
                  </h3>
                  <p className="text-sm text-white/60 mb-6">
                    Adaptamos enquadramento, ritmo e textos ao canal escolhido.
                  </p>

                  <div className="space-y-3 mb-7">
                    {AI_BRIEFING_FORMATS.map((item) => {
                      const active = format === item.label;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setFormat(item.label);
                            setStep(3);
                          }}
                          className={`w-full text-left rounded-2xl p-4 sm:p-5 border flex items-center justify-between gap-4 transition-all ${
                            active
                              ? "bg-[#7B95FF]/18 border-[#7B95FF]"
                              : "bg-[#111A2E] border-white/10 hover:border-[#8FA6FF]/50"
                          }`}
                        >
                          <div>
                            <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#38BDF8] uppercase mb-1">
                              {item.tag}
                            </span>
                            <span className="font-display font-bold text-base text-white">
                              {item.label}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#8FA6FF]" />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-white/50 hover:text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Voltar
                  </button>
                </motion.div>
              )}

              {/* STEP 3: MATERIAL DE BASE */}
              {step === 3 && (
                <motion.div
                  key="ia-step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.28 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Você já possui material de base?
                  </h3>
                  <p className="text-sm text-white/60 mb-6">
                    Podemos animar renders e fotos existentes ou criar tudo do zero com IA.
                  </p>

                  <div className="space-y-3 mb-7">
                    {AI_BRIEFING_BASE.map((item) => {
                      const active = baseMaterial === item.label;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setBaseMaterial(item.label);
                            setStep(4);
                          }}
                          className={`w-full text-left rounded-2xl p-5 border transition-all ${
                            active
                              ? "bg-[#7B95FF]/18 border-[#7B95FF]"
                              : "bg-[#111A2E] border-white/10 hover:border-[#8FA6FF]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-display font-bold text-base text-white">
                              {item.label}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                          </div>
                          <p className="text-xs sm:text-sm text-white/60">{item.description}</p>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-white/50 hover:text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Voltar
                  </button>
                </motion.div>
              )}

              {/* STEP 4: NOME, EMPRESA & IDEIA */}
              {step === 4 && (
                <motion.div
                  key="ia-step-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.28 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Conte sua ideia em poucas linhas
                  </h3>
                  <p className="text-sm text-white/60 mb-6">
                    Nossa equipe revisa seu briefing e retorna com a confirmação do escopo.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label
                        htmlFor="ia-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                      >
                        Seu nome *
                      </label>
                      <input
                        id="ia-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Mariana Silva"
                        className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#7B95FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ia-company"
                        className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                      >
                        Empresa / Projeto
                      </label>
                      <input
                        id="ia-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Ex.: Construtora / Empreendimento"
                        className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#7B95FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div className="mb-7">
                    <label
                      htmlFor="ia-idea"
                      className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                    >
                      Resumo da ideia *
                    </label>
                    <textarea
                      id="ia-idea"
                      rows={3}
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      placeholder="Ex.: Quero transformar os renders da fachada do nosso lançamento em um vídeo vertical impactante para anúncio no Meta Ads..."
                      className="w-full rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#7B95FF] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30 resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-white/50 hover:text-white"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Voltar
                    </button>

                    <button
                      type="button"
                      disabled={!canComplete}
                      onClick={() => setStep(5)}
                      className="px-7 py-3.5 rounded-full bg-thinker-signature text-[#080D1A] disabled:opacity-40 disabled:pointer-events-none font-display font-extrabold text-sm inline-flex items-center gap-2 transition-all"
                    >
                      Finalizar briefing
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: CONFIRMATION SCREEN + 5 BUSINESS DAYS + WHATSAPP */}
              {step === 5 && (
                <motion.div
                  key="ia-step-5"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/40 text-[#84CC16] font-mono-tech text-[10px] uppercase tracking-widest mb-4">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    BRIEFING PRONTO PARA ENVIO
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                    Seu projeto com IA está estruturado, {name}!
                  </h3>

                  {/* 5 dias úteis highlight */}
                  <div className="rounded-2xl bg-[#111A2E] border border-[#38BDF8]/30 p-4 sm:p-5 mb-5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] flex items-center justify-center shrink-0">
                      <CalendarClock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm sm:text-base text-white">
                        Entrega em 5 dias úteis após aprovação
                      </div>
                      <p className="text-xs sm:text-sm text-white/65 mt-0.5 leading-relaxed">
                        Após confirmarmos o escopo, referências e pagamento, entregamos o vídeo
                        pronto no WhatsApp e em link organizado no Google Drive.
                      </p>
                    </div>
                  </div>

                  {/* Summary Recap */}
                  <div className="rounded-2xl bg-[#080D1A] border border-white/10 p-4 space-y-2 text-xs sm:text-sm text-white/75 mb-6">
                    <div>
                      <span className="text-white/45">Tipo:</span>{" "}
                      <strong className="text-white">{videoType}</strong>
                    </div>
                    <div>
                      <span className="text-white/45">Formato:</span>{" "}
                      <strong className="text-white">{format}</strong>
                    </div>
                    <div>
                      <span className="text-white/45">Base:</span>{" "}
                      <strong className="text-white">{baseMaterial}</strong>
                    </div>
                    {company && (
                      <div>
                        <span className="text-white/45">Empresa / Projeto:</span>{" "}
                        <strong className="text-white">{company}</strong>
                      </div>
                    )}
                    <div>
                      <span className="text-white/45">Ideia:</span>{" "}
                      <span className="text-white/90">{idea}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={buildWhatsAppLink(briefingMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-4 px-6 rounded-full bg-[#84CC16] hover:bg-[#75b812] text-[#080D1A] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(132,204,22,0.3)] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Enviar briefing no WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="py-3.5 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white font-mono-tech text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Editar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
