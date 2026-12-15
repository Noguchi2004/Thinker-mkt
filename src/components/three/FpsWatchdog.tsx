"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { downgradePerformanceTier, PerformanceTier } from "@/lib/performance";

/**
 * Monitors real-world WebGL frame times after warmup.
 * If an older integrated GPU struggles in practice, steps down automatically:
 * high (< 36fps) -> medium -> low (< 26fps, zero-WebGL SVG fallback).
 */
export function FpsWatchdog({ tier, active }: { tier: PerformanceTier; active: boolean }) {
  const warmupFrames = useRef(0);
  const sampleFrames = useRef(0);
  const sampleTime = useRef(0);
  const triggered = useRef(false);

  useEffect(() => {
    warmupFrames.current = 0;
    sampleFrames.current = 0;
    sampleTime.current = 0;
    triggered.current = false;
  }, [tier]);

  useFrame((_, delta) => {
    if (!active || triggered.current || tier === "low") return;
    // Ignore tab-resume outliers
    if (delta > 0.25 || delta <= 0) return;

    if (warmupFrames.current < 18) {
      warmupFrames.current += 1;
      return;
    }

    sampleFrames.current += 1;
    sampleTime.current += delta;

    const targetSamples = tier === "high" ? 45 : 30;
    if (sampleFrames.current >= targetSamples) {
      const avgFps = sampleFrames.current / sampleTime.current;
      const minFps = tier === "high" ? 36 : 20;

      if (avgFps < minFps) {
        triggered.current = true;
        downgradePerformanceTier();
      } else {
        // Healthy FPS — stop monitoring to avoid overhead
        triggered.current = true;
      }
    }
  });

  return null;
}

/**
 * Drives R3F frameloop="demand" at a capped frame rate (e.g., 30fps) on medium-tier GPUs,
 * genuinely halving WebGL draw calls and GPU fill-rate on integrated Intel/AMD graphics.
 */
export function ThrottledFrameDriver({
  active,
  fps = 30,
}: {
  active: boolean;
  fps?: number;
}) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!active) return;
    const intervalMs = Math.round(1000 / fps);
    const id = window.setInterval(() => {
      invalidate();
    }, intervalMs);

    invalidate();
    return () => window.clearInterval(id);
  }, [active, fps, invalidate]);

  return null;
}
