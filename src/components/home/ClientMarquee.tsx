"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLIENT_LOGOS } from "@/data/thinkerData";
import { usePerformanceTier } from "@/lib/performance";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ClientMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const skewWrapRef = useRef<HTMLDivElement>(null);
  const { tier } = usePerformanceTier();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current || !skewWrapRef.current || !sectionRef.current) return;

      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      // Pause marquee animation automatically when scrolled off-screen (0% idle CPU/GPU)
      let observer: IntersectionObserver | null = null;
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries[0]?.isIntersecting ?? true;
            if (visible) {
              tween.play();
            } else {
              tween.pause();
            }
          },
          { rootMargin: "120px" }
        );
        observer.observe(sectionRef.current);
      }

      if (tier === "low") {
        return () => observer?.disconnect();
      }

      const clampSkew = gsap.utils.clamp(-6, 6);
      const setSkew = gsap.quickTo(skewWrapRef.current, "skewX", {
        duration: 0.4,
        ease: "power3.out",
      });

      let resetTimeout: ReturnType<typeof setTimeout> | null = null;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const boost = Math.min(3.4, Math.abs(velocity) / 520);
          const dir = velocity >= 0 ? 1 : -1;

          // Direct timeScale mutation (zero per-frame tween allocations)
          tween.timeScale(dir * (1 + boost));
          setSkew(clampSkew((velocity / 280) * -1));

          if (resetTimeout) clearTimeout(resetTimeout);
          resetTimeout = setTimeout(() => {
            tween.timeScale(1);
            setSkew(0);
          }, 150);
        },
      });

      return () => {
        if (resetTimeout) clearTimeout(resetTimeout);
        observer?.disconnect();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [tier]);

  const items = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F5F6FA] text-[#0B1221] py-12 sm:py-14 border-y border-[#0B1221]/8 overflow-hidden contain-paint"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 mb-6 flex items-center justify-between">
        <p className="font-mono-tech text-[11px] font-semibold tracking-[0.24em] text-[#525B70] uppercase flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#8FA6FF]" />
          QUEM JÁ TRABALHOU COM A THINKER
        </p>
        <span className="hidden sm:inline font-mono-tech text-[10px] tracking-[0.2em] text-[#525B70]/70 uppercase">
          IMOBILIÁRIAS · CONSTRUTORAS · CORRETORES
        </span>
      </div>

      {/* Edge Fade Masks */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#F5F6FA] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#F5F6FA] to-transparent z-10" />

        <div ref={skewWrapRef} className="will-change-transform">
          <div
            ref={trackRef}
            className="flex items-center whitespace-nowrap w-max will-change-transform"
          >
            {items.map((client, idx) => (
              <div key={`${client}-${idx}`} className="inline-flex items-center group">
                <span className="font-display text-lg sm:text-2xl md:text-[1.65rem] font-bold tracking-[-0.02em] text-[#0B1221]/85 group-hover:text-[#0B1221] transition-colors px-6 sm:px-8">
                  {client}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#8FA6FF] shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
