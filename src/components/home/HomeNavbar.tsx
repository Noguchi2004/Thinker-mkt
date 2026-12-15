"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HOME_NAV_LINKS } from "@/data/thinkerData";
import { ThinkerLogo } from "@/components/shared/ThinkerLogo";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";

export function HomeNavbar() {
  const { scrollTo } = useThinkerApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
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
          aria-label="Navegação principal"
          className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "bg-[#080D1A]/85 backdrop-blur-xl border border-[#93A8FF]/20 shadow-[0_18px_50px_rgba(4,7,15,0.55)]"
              : "bg-[#080D1A]/55 backdrop-blur-md border border-[#93A8FF]/12"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(0, 0);
            }}
            className="focus:outline-none"
            data-cursor="INÍCIO"
          >
            <ThinkerLogo variant="dark" size="sm" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {HOME_NAV_LINKS.map((item) => {
              const isAiRoute = item.href === "/videos-com-ia";
              if (isAiRoute) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-cursor="CRIAR COM IA"
                    className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-white/90 hover:text-white bg-[#7B95FF]/12 hover:bg-[#7B95FF]/22 border border-[#7B95FF]/25 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#38BDF8] group-hover:rotate-12 transition-transform" />
                    <span>{item.label}</span>
                  </Link>
                );
              }
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  data-cursor="EXPLORAR"
                  className="px-3.5 py-2 rounded-full text-sm font-medium text-white/75 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href="#diagnostico"
              onClick={(e) => handleNavClick(e, "#diagnostico")}
              cursorLabel="COMEÇAR"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-bold text-xs sm:text-sm tracking-tight shadow-[0_0_25px_rgba(143,166,255,0.32)] transition-colors"
            >
              <span>Solicitar diagnóstico</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[84px] z-50 lg:hidden rounded-2xl bg-[#0B1221]/96 backdrop-blur-xl border border-[#93A8FF]/20 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {HOME_NAV_LINKS.map((item) => {
                const isAi = item.href === "/videos-com-ia";
                return isAi ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#7B95FF]/15 border border-[#7B95FF]/30 text-white font-medium text-base"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="px-4 py-3 rounded-xl text-white/85 hover:text-white hover:bg-white/5 font-medium text-base transition-colors"
                  >
                    {item.label}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={(e) => handleNavClick(e, "#diagnostico")}
                className="mt-3 w-full py-3.5 rounded-xl bg-[#8FA6FF] text-[#080D1A] font-display font-bold text-sm flex items-center justify-center gap-2"
              >
                Solicitar diagnóstico
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
