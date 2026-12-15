"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePerformanceTier } from "@/lib/performance";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  target?: string;
  rel?: string;
  cursorLabel?: string;
  strength?: number;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
  cursorLabel,
  strength = 0.28,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const { tier } = usePerformanceTier();
  const ref = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled || tier === "low" || !ref.current) return;
    const el = ref.current;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const relX = clientX - (rect.left + rect.width / 2);
      const relY = clientY - (rect.top + rect.height / 2);
      const x = Math.max(-14, Math.min(14, relX * strength));
      const y = Math.max(-10, Math.min(10, relY * strength));
      el.style.transition = "transform 0.12s linear";
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  const commonProps = {
    className: `inline-flex items-center justify-center will-change-transform ${className}`,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    "data-cursor": cursorLabel,
    "aria-label": ariaLabel,
  };

  if (href) {
    const isExternal =
      href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    const isHash = href.startsWith("#");

    if (isExternal || isHash) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          {...commonProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        {...commonProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...commonProps}
    >
      {children}
    </button>
  );
}
