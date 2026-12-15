"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePerformanceTier } from "@/lib/performance";

export function CustomCursor() {
  const { tier } = usePerformanceTier();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const visible = useRef(false);
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    if (tier === "low") {
      setEnabled(false);
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const step = () => {
      const dx = mouse.current.x - ring.current.x;
      const dy = mouse.current.y - ring.current.y;

      ring.current.x += dx * 0.18;
      ring.current.y += dy * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = visible.current ? "1" : "0";
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible.current ? "1" : "0";
      }

      // Stop RAF automatically once the ring has settled on the mouse (0% idle CPU)
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafIdRef.current = requestAnimationFrame(step);
      } else {
        ring.current.x = mouse.current.x;
        ring.current.y = mouse.current.y;
        rafIdRef.current = 0;
      }
    };

    const scheduleRender = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(step);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      visible.current = true;
      scheduleRender();

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const val = cursorEl.getAttribute("data-cursor");
        setLabel(val || null);
        setHoveringInteractive(true);
      } else {
        setLabel(null);
        const interactive = target.closest(
          "a, button, input, textarea, select, [role='button']"
        );
        setHoveringInteractive(Boolean(interactive));
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visible.current = false;
      setLabel(null);
      setHoveringInteractive(false);
      scheduleRender();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [tier]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[180] rounded-full transition-[width,height,background-color,opacity] duration-200 will-change-transform"
        style={{
          width: hasLabel ? 0 : pressed ? 5 : 7,
          height: hasLabel ? 0 : pressed ? 5 : 7,
          backgroundColor: hoveringInteractive ? "#84CC16" : "#8FA6FF",
          boxShadow: "0 0 12px rgba(143, 166, 255, 0.7)",
        }}
      />

      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[179] flex items-center justify-center rounded-full will-change-transform transition-[width,height,background-color,border-color,padding] duration-300 ease-out"
        style={{
          height: hasLabel ? 36 : hoveringInteractive ? 46 : 32,
          width: hasLabel ? "auto" : hoveringInteractive ? 46 : 32,
          minWidth: hasLabel ? 88 : undefined,
          paddingLeft: hasLabel ? 14 : 0,
          paddingRight: hasLabel ? 14 : 0,
          backgroundColor: hasLabel
            ? "rgba(8, 13, 26, 0.92)"
            : hoveringInteractive
              ? "rgba(143, 166, 255, 0.14)"
              : "transparent",
          border: hasLabel
            ? "1px solid rgba(143, 166, 255, 0.55)"
            : hoveringInteractive
              ? "1px solid rgba(143, 166, 255, 0.8)"
              : "1px solid rgba(143, 166, 255, 0.45)",
          boxShadow: hasLabel
            ? "0 10px 30px rgba(8, 13, 26, 0.45), 0 0 20px rgba(143, 166, 255, 0.25)"
            : undefined,
        }}
      >
        {hasLabel && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
            {label}
          </span>
        )}
      </div>
    </>
  );
}
