"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { usePerformanceTier } from "@/lib/performance";

const PrivacyModal = dynamic(
  () => import("./PrivacyModal").then((mod) => mod.PrivacyModal),
  { ssr: false }
);

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  openPrivacyModal: () => void;
  getLenis: () => Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  openPrivacyModal: () => {},
  getLenis: () => null,
});

export function useThinkerApp() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { tier, reducedMotion } = usePerformanceTier();
  const lenisRef = useRef<Lenis | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [privacyMounted, setPrivacyMounted] = useState(false);

  // Initialize Lenis synced with GSAP ticker on medium/high tiers.
  // On low-tier hardware or reduced motion, use native compositor scrolling for zero jank.
  useEffect(() => {
    if (tier === "low" || reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: tier === "high" ? 1.15 : 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [tier, reducedMotion]);

  // Handle route changes cleanly: reset scroll (or jump to hash) and refresh ScrollTrigger
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    if (hash) {
      const timer = setTimeout(() => {
        const el = document.querySelector<HTMLElement>(hash);
        if (el && lenis) {
          lenis.scrollTo(el, { offset: -72, immediate: false });
        } else if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
        ScrollTrigger.refresh();
      }, 220);
      return () => clearTimeout(timer);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    const refresh1 = setTimeout(() => ScrollTrigger.refresh(), 160);
    const refresh2 = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(refresh1);
      clearTimeout(refresh2);
    };
  }, [pathname, reducedMotion]);

  // Pause Lenis scroll when privacy modal is open
  useEffect(() => {
    if (privacyOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [privacyOpen]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -64) => {
      const lenis = lenisRef.current;
      const smoothBehavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";

      if (typeof target === "string" && target.startsWith("#")) {
        const el = document.querySelector<HTMLElement>(target);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset, duration: 1.1 });
          } else {
            const top = el.getBoundingClientRect().top + window.scrollY + offset;
            window.scrollTo({ top: Math.max(0, top), behavior: smoothBehavior });
          }
        }
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { offset, duration: 1.1 });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: smoothBehavior });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: smoothBehavior });
      }
    },
    [reducedMotion]
  );

  const openPrivacyModal = useCallback(() => {
    setPrivacyMounted(true);
    setPrivacyOpen(true);
  }, []);
  const getLenis = useCallback(() => lenisRef.current, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, openPrivacyModal, getLenis }}>
      <Preloader onComplete={() => ScrollTrigger.refresh()} />
      <CustomCursor />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0.01 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.01 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {privacyMounted && (
        <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      )}
    </SmoothScrollContext.Provider>
  );
}
