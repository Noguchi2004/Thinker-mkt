"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { IA_FAQS, THINKER_CONTACT } from "@/data/thinkerData";

export function IaFaqSection() {
  const [openId, setOpenId] = useState<string>(IA_FAQS[0].id);

  return (
    <section
      id="faq-ia"
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-24 sm:py-32 border-t border-[#0B1221]/8 section-cv-auto"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0B1221]/10 shadow-sm font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#7B95FF] uppercase mb-5">
              PERGUNTAS FREQUENTES
            </div>

            <h2 className="font-display text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[#0B1221] mb-5">
              <span className="font-light text-[#0B1221]/80">Antes de criar seu vídeo </span>
              <span className="font-extrabold text-[#0B1221]">com IA.</span>
            </h2>

            <p className="text-base text-[#525B70] leading-relaxed max-w-sm mb-6">
              Se sua dúvida não estiver aqui, fale diretamente com a equipe.
            </p>

            <a
              href={THINKER_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WHATSAPP"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[#0B1221] hover:text-[#7B95FF] underline underline-offset-4 transition-colors"
            >
              Falar no WhatsApp · {THINKER_CONTACT.whatsappFormatted}
            </a>
          </div>

          {/* Right Numbered Accordion (01 to 05) */}
          <div className="lg:col-span-7 divide-y divide-[#0B1221]/12 border-y border-[#0B1221]/12">
            {IA_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start justify-between gap-4 group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs font-bold text-[#7B95FF] shrink-0">
                        {item.number}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-bold text-[#0B1221] group-hover:text-[#3d56b2] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? "bg-[#080D1A] border-[#080D1A] text-[#38BDF8]"
                          : "bg-white border-[#0B1221]/15 text-[#0B1221] group-hover:border-[#0B1221]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pl-8 sm:pl-9 pr-4 text-sm sm:text-base text-[#525B70] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
