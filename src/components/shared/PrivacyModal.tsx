"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";
import { THINKER_CONTACT } from "@/data/thinkerData";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#04070F]/80 backdrop-blur-md"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-2xl bg-[#111A2E] border border-[#93A8FF]/20 p-6 sm:p-8 text-[#F5F6FA] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Fechar Política de Privacidade"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8FA6FF]/10 border border-[#8FA6FF]/25 text-[#8FA6FF] font-mono-tech text-[11px] uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              LGPD · Lei nº 13.709/2018
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              Política de Privacidade
            </h3>
            <p className="text-xs font-mono-tech text-white/50 mb-6">
              {THINKER_CONTACT.legalName} · CNPJ {THINKER_CONTACT.cnpj} · {THINKER_CONTACT.city}
            </p>

            <div className="space-y-4 text-sm leading-relaxed text-white/75">
              <p>
                A <strong className="text-white">{THINKER_CONTACT.legalName}</strong> valoriza a
                privacidade dos visitantes e clientes. Esta Política descreve como coletamos,
                utilizamos e protegemos as informações fornecidas através do site{" "}
                <span className="text-[#8FA6FF]">thinkermkt.com.br</span>.
              </p>

              <div>
                <h4 className="font-display font-semibold text-white mb-1">
                  1. Dados coletados
                </h4>
                <p>
                  Coletamos apenas os dados informados voluntariamente por você nos formulários de
                  diagnóstico imobiliário, briefing de Vídeos com IA ou contato direto via WhatsApp,
                  como nome, cidade, empresa/perfil, telefone e informações sobre o projeto.
                </p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-white mb-1">
                  2. Finalidade do uso
                </h4>
                <p>
                  Seus dados são utilizados exclusivamente para gerar a recomendação do diagnóstico,
                  elaborar propostas comerciais solicitadas e realizar o atendimento pela equipe da
                  Thinker. Não vendemos, alugamos ou compartilhamos seus dados com terceiros para
                  fins de spam.
                </p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-white mb-1">
                  3. Direitos do titular e contato
                </h4>
                <p>
                  Você pode solicitar a confirmação, correção ou exclusão de seus dados a qualquer
                  momento entrando em contato pelo e-mail{" "}
                  <a
                    href={`mailto:${THINKER_CONTACT.email}`}
                    className="text-[#8FA6FF] underline underline-offset-2"
                  >
                    {THINKER_CONTACT.email}
                  </a>{" "}
                  ou pelo WhatsApp {THINKER_CONTACT.whatsappFormatted}.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-semibold text-sm transition-colors"
              >
                Entendi
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
