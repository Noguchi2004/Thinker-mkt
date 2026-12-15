"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ArrowUpRight, Quote } from "lucide-react";
import { TESTIMONIALS, THINKER_CONTACT } from "@/data/thinkerData";
import { MagneticButton } from "@/components/shared/MagneticButton";

export function DepoimentosSection() {
  const pageSize = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / pageSize);
  const [page, setPage] = useState(0);

  const startIdx = page * pageSize;
  const visibleItems = TESTIMONIALS.slice(startIdx, startIdx + pageSize);

  const rangeStart = String(startIdx + 1).padStart(2, "0");
  const rangeEnd = String(Math.min(TESTIMONIALS.length, startIdx + pageSize)).padStart(2, "0");
  const totalStr = String(TESTIMONIALS.length).padStart(2, "0");

  const handlePrev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const handleNext = () => setPage((p) => (p + 1) % totalPages);

  return (
    <section
      id="depoimentos"
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-24 sm:py-32 border-t border-[#0B1221]/8 section-cv-auto"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#525B70] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
              DEPOIMENTOS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B1221]">
              O que dizem nossos clientes.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6">
            {/* 5 Animated Golden Stars Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-[#0B1221]/10 shadow-sm">
              <div className="flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <motion.span
                    key={starIdx}
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: starIdx * 0.08, duration: 0.35 }}
                  >
                    <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  </motion.span>
                ))}
              </div>
              <span className="font-display font-bold text-xs sm:text-sm text-[#0B1221]">
                Agência 5 estrelas no Google
              </span>
            </div>

            {/* Carousel Pagination Controls */}
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#525B70] tabular-nums">
                {rangeStart}—{rangeEnd} / {totalStr}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Depoimentos anteriores"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#0B1221] text-[#0B1221] hover:text-white border border-[#0B1221]/15 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximos depoimentos"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#0B1221] text-[#0B1221] hover:text-white border border-[#0B1221]/15 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Card Editorial Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group relative rounded-3xl bg-white border border-[#0B1221]/10 p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_40px_rgba(11,18,33,0.05)] hover:shadow-[0_24px_60px_rgba(11,18,33,0.1)] hover:border-[#7B95FF]/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#84CC16]/14 border border-[#84CC16]/35 font-mono-tech text-[10px] font-semibold tracking-wider text-[#4d7c0f] uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                      {item.rating}
                    </span>
                    <Quote className="w-5 h-5 text-[#8FA6FF]/55" />
                  </div>

                  <p className="text-[15px] sm:text-base text-[#0B1221]/85 leading-relaxed mb-8">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-5 border-t border-[#0B1221]/8 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-display font-bold text-base text-[#0B1221]">
                      {item.name}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#525B70]">
                      {item.source}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Dark Google CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-2">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Ir para página ${idx + 1} de depoimentos`}
                className={`h-1.5 rounded-full transition-all ${
                  page === idx ? "w-10 bg-[#0B1221]" : "w-3 bg-[#0B1221]/20 hover:bg-[#0B1221]/40"
                }`}
              />
            ))}
          </div>

          <MagneticButton
            href={THINKER_CONTACT.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="EXPLORAR"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B1221] hover:bg-[#111A2E] text-white font-display font-bold text-sm transition-colors shadow-lg"
          >
            <span>Ver todas no Google</span>
            <ArrowUpRight className="w-4 h-4 text-[#8FA6FF]" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
