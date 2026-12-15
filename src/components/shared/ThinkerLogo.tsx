"use client";

import React, { useId } from "react";

interface ThinkerLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

/**
 * Logo oficial SVG da Thinker Marketing.
 * Para trocar futuramente por arquivo raster/SVG em /public:
 * substitua o bloco <svg> abaixo por <img src="/logo-thinker.png" alt="Thinker Marketing" ... />
 */
export function ThinkerLogo({
  variant = "dark",
  size = "md",
  showWordmark = true,
  className = "",
}: ThinkerLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `thinker-aura-${uid}`;
  const pathId = `thinker-circle-text-${uid}`;

  const iconDim = size === "sm" ? 36 : size === "lg" ? 56 : 44;
  const isLightSurface = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className="relative inline-flex items-center justify-center shrink-0"
        style={{ width: iconDim, height: iconDim }}
      >
        <svg
          width={iconDim}
          height={iconDim}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="8" y1="10" x2="92" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C5CFF" />
              <stop offset="52%" stopColor="#7B95FF" />
              <stop offset="100%" stopColor="#4FD1C5" />
            </linearGradient>
            <path
              id={pathId}
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            />
          </defs>

          {/* Outer Aura Gradient Circle */}
          <circle
            cx="50"
            cy="50"
            r="47"
            fill={isLightSurface ? "#080D1A" : "#0B1221"}
            stroke={`url(#${gradId})`}
            strokeWidth="3.2"
          />

          {/* Subtle Inner Aura Halo */}
          <circle
            cx="50"
            cy="50"
            r="27"
            fill={`url(#${gradId})`}
            fillOpacity="0.16"
          />

          {/* Circular Text: AGÊNCIA DE MARKETING */}
          <text
            fill="#E2E8FF"
            fontSize="6.7"
            fontWeight="600"
            letterSpacing="2.45"
            className="font-mono-tech uppercase"
          >
            <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
              AGÊNCIA DE MARKETING • THINKER •
            </textPath>
          </text>

          {/* Stylized Lightbulb / Brain Neural Core */}
          <g stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            {/* Bulb contour */}
            <path d="M50 28C41.2 28 34.5 34.4 34.5 42.6C34.5 47.9 37.3 51.8 40.7 55C42.3 56.5 43.3 58.6 43.5 60.8H56.5C56.7 58.6 57.7 56.5 59.3 55C62.7 51.8 65.5 47.9 65.5 42.6C65.5 34.4 58.8 28 50 28Z" />
            {/* Neural brain filaments inside */}
            <path d="M50 32.5V54" strokeOpacity="0.8" />
            <path d="M42.5 39.5C45 39.5 46.8 41.2 46.8 43.5C46.8 45.8 45 47.4 42.8 47.4" />
            <path d="M57.5 39.5C55 39.5 53.2 41.2 53.2 43.5C53.2 45.8 55 47.4 57.2 47.4" />
            {/* Spark nodes */}
            <circle cx="44" cy="43.5" r="1.4" fill="#4FD1C5" stroke="none" />
            <circle cx="56" cy="43.5" r="1.4" fill="#8FA6FF" stroke="none" />
            {/* Base threads */}
            <line x1="44.5" y1="65.2" x2="55.5" y2="65.2" />
            <line x1="46.8" y1="69.4" x2="53.2" y2="69.4" />
          </g>
        </svg>
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-[0.14em] uppercase ${
              size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm"
            } ${isLightSurface ? "text-[#0B1221]" : "text-white"}`}
          >
            THINKER
          </span>
          <span
            className={`font-mono-tech uppercase tracking-[0.26em] mt-1 ${
              size === "sm" ? "text-[9px]" : "text-[10px]"
            } ${isLightSurface ? "text-[#525B70]" : "text-[#8FA6FF]"}`}
          >
            MARKETING
          </span>
        </span>
      )}
    </span>
  );
}
