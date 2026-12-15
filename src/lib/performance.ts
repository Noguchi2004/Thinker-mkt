"use client";

import { useEffect, useState, RefObject } from "react";

export type PerformanceTier = "high" | "medium" | "low";

interface PerformanceProfile {
  tier: PerformanceTier;
  reducedMotion: boolean;
}

let cachedProfile: PerformanceProfile | null = null;

function detectHardwareProfile(): PerformanceProfile {
  if (typeof window === "undefined") {
    return { tier: "medium", reducedMotion: false };
  }
  if (cachedProfile) return cachedProfile;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    cachedProfile = { tier: "low", reducedMotion: true };
    return cachedProfile;
  }

  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;

  // Probe WebGL renderer to catch software renderers (SwiftShader, Basic Render Driver, llvmpipe)
  let webglSupported = false;
  let rendererStr = "";
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });

    if (gl) {
      webglSupported = true;
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "");
      }
      const loseExt = gl.getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
  } catch {
    webglSupported = false;
  }

  const isSoftwareRenderer =
    /swiftshader|llvmpipe|microsoft basic render|software|mesa offscreen|angle.*warp/i.test(
      rendererStr
    );

  const isWeakIntegratedGpu =
    /intel.*(hd graphics [2345]\d{2}|uhd graphics 60[05]|celeron|pentium|gma)|amd.*radeon\(tm\) r[234]\b|mali-4|adreno [34]\d\d/i.test(
      rendererStr
    );

  if (!webglSupported || isSoftwareRenderer || cores <= 2 || memory <= 2) {
    cachedProfile = { tier: "low", reducedMotion: false };
  } else if (isWeakIntegratedGpu || cores <= 4 || memory <= 4) {
    cachedProfile = { tier: "medium", reducedMotion: false };
  } else {
    cachedProfile = { tier: "high", reducedMotion: false };
  }

  return cachedProfile;
}

export function usePerformanceTier(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>({
    tier: "medium",
    reducedMotion: false,
  });

  useEffect(() => {
    setProfile(detectHardwareProfile());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      cachedProfile = null;
      setProfile(detectHardwareProfile());
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return profile;
}

/**
 * Tracks whether an element is near/inside the viewport AND the browser tab is active.
 * Used to pause WebGL frameloops to 0% GPU usage when off-screen or minimized.
 */
export function useCanvasActive(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "160px"
): boolean {
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(el);

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref, rootMargin]);

  return inView && tabVisible;
}
