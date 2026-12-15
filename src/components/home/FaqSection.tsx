"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { HOME_FAQS } from "@/data/thinkerData";
import { ThinkerLogo } from "@/components/shared/ThinkerLogo";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(HOME_FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-24 sm:py-32 border-t border-[#0B1221]/8 section-cv-auto"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#525B70] mb-4">
              <span className="w-6 h-[1px] bg-[#7B95FF]" />
              DÚVIDAS FREQUENTES
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0B1221] mb-8">
              Perguntas frequentes.
            </h2>

            <div className="pt-6 border-t border-[#0B1221]/10 inline-flex flex-col gap-4">
              <ThinkerLogo variant="light" size="md" />
              <p className="text-sm text-[#525B70] max-w-xs leading-relaxed">
                Transparência do planejamento à entrega: fale com nossa equipe se quiser avaliar um
                imóvel específico.
              </p>
            </div>
          </div>

          {/* Right Animated Accordion (6 exact questions) */}
          <div className="lg:col-span-7 divide-y divide-[#0B1221]/12 border-y border-[#0B1221]/12">
            {HOME_FAQS.map((item) => {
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
                      <span className="font-mono-tech text-xs font-semibold text-[#7B95FF] shrink-0">
                        {item.number}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-bold text-[#0B1221] group-hover:text-[#3d56b2] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? "bg-[#0B1221] border-[#0B1221] text-white"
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
