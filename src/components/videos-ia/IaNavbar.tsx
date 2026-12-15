"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { IA_NAV_LINKS } from "@/data/thinkerData";
import { ThinkerLogo } from "@/components/shared/ThinkerLogo";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";

interface IaNavbarProps {
  onOpenBriefing: () => void;
}

export function IaNavbar({ onOpenBriefing }: IaNavbarProps) {
  const { scrollTo } = useThinkerApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      scrollTo(href, -76);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
        <nav
          aria-label="Navegação Vídeos com IA"
          className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "bg-white/88 backdrop-blur-xl border border-[#0B1221]/10 shadow-[0_14px_40px_rgba(11,18,33,0.1)]"
              : "bg-white/70 backdrop-blur-md border border-[#0B1221]/8"
          }`}
        >
          {/* Logo returns to Home / */}
          <Link href="/" className="focus:outline-none" data-cursor="HOME">
            <ThinkerLogo variant="light" size="sm" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {IA_NAV_LINKS.map((item) => {
              const isHash = item.href.startsWith("#");
              if (isHash) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    data-cursor="EXPLORAR"
                    className="px-3.5 py-2 rounded-full text-sm font-medium text-[#525B70] hover:text-[#0B1221] hover:bg-[#0B1221]/5 transition-colors"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="EXPLORAR"
                  className="px-3.5 py-2 rounded-full text-sm font-medium text-[#525B70] hover:text-[#0B1221] hover:bg-[#0B1221]/5 transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <MagneticButton
              onClick={onOpenBriefing}
              cursorLabel="CRIAR COM IA"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-thinker-signature text-[#080D1A] font-display font-extrabold text-xs tracking-[0.06em] uppercase shadow-[0_10px_28px_rgba(123,149,255,0.34)] hover:brightness-105 transition-all"
            >
              <span>SOLICITAR ORÇAMENTO</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="lg:hidden w-10 h-10 rounded-xl bg-[#0B1221]/5 border border-[#0B1221]/10 flex items-center justify-center text-[#0B1221]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[84px] z-50 lg:hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-[#0B1221]/12 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {IA_NAV_LINKS.map((item) =>
                item.href.startsWith("#") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="px-4 py-3 rounded-xl text-[#0B1221] hover:bg-[#0B1221]/5 font-medium text-base"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl text-[#0B1221] hover:bg-[#0B1221]/5 font-medium text-base"
                  >
                    {item.label}
                  </Link>
                )
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBriefing();
                }}
                className="mt-3 w-full py-3.5 rounded-xl bg-thinker-signature text-[#080D1A] font-display font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                SOLICITAR ORÇAMENTO
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
