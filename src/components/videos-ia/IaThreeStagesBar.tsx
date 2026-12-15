"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IA_THREE_STAGES } from "@/data/thinkerData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function IaThreeStagesBar() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ia-stage-pill",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 88%",
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-[#F5F6FA] py-6 sm:py-10">
      <div ref={wrapRef} className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="rounded-3xl sm:rounded-full bg-[#080D1A] border border-[#93A8FF]/22 px-6 py-5 sm:px-10 sm:py-6 shadow-[0_24px_65px_rgba(8,13,26,0.22)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x divide-white/10">
            {IA_THREE_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="ia-stage-pill flex items-center md:justify-center gap-4 md:px-6"
              >
                <span className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#38BDF8] tabular-nums leading-none">
                  {stage.number}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-white tracking-tight">
                  {stage.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
