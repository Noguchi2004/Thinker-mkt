"use client";

import { useEffect, useState, RefObject } from "react";

export type PerformanceTier = "high" | "medium" | "low";

export interface PerformanceProfile {
  tier: PerformanceTier;
  reducedMotion: boolean;
}

const STORAGE_KEY = "thinker_perf_tier_v1";

let currentProfile: PerformanceProfile | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

function applyDomPerfAttribute(tier: PerformanceTier) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.perf = tier;
  }
}

function detectHardwareProfile(): PerformanceProfile {
  if (typeof window === "undefined") {
    return { tier: "medium", reducedMotion: false };
  }
  if (currentProfile) return currentProfile;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    currentProfile = { tier: "low", reducedMotion: true };
    applyDomPerfAttribute("low");
    return currentProfile;
  }

  // Respect any runtime FPS downgrade cached during this session
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY) as PerformanceTier | null;
    if (saved === "low" || saved === "medium" || saved === "high") {
      currentProfile = { tier: saved, reducedMotion: false };
      applyDomPerfAttribute(saved);
      return currentProfile;
    }
  } catch {
    // ignore storage errors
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
    /intel.*(hd graphics|uhd graphics 6[012]\d|uhd graphics|iris|celeron|pentium|gma)|amd.*radeon\(tm\) (r[2345]|vega [368])|mali-4|mali-g5|adreno [345]\d\d/i.test(
      rendererStr
    );

  let tier: PerformanceTier = "high";
  if (!webglSupported || isSoftwareRenderer || cores <= 2 || memory <= 2) {
    tier = "low";
  } else if (isWeakIntegratedGpu || cores <= 4 || memory <= 4) {
    tier = "medium";
  }

  currentProfile = { tier, reducedMotion: false };
  applyDomPerfAttribute(tier);
  return currentProfile;
}

/**
 * Automatically steps down one graphics tier when live FPS drops on weak real-world hardware.
 * high -> medium -> low
 */
export function downgradePerformanceTier(): void {
  const profile = detectHardwareProfile();
  if (profile.tier === "low") return;

  const nextTier: PerformanceTier = profile.tier === "high" ? "medium" : "low";
  currentProfile = { ...profile, tier: nextTier };
  applyDomPerfAttribute(nextTier);

  try {
    sessionStorage.setItem(STORAGE_KEY, nextTier);
  } catch {
    // ignore
  }

  notifyListeners();
}

export function usePerformanceTier(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>({
    tier: "medium",
    reducedMotion: false,
  });

  useEffect(() => {
    const sync = () => setProfile({ ...detectHardwareProfile() });
    sync();
    listeners.add(sync);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      currentProfile = null;
      sync();
    };
    mq.addEventListener?.("change", onChange);

    return () => {
      listeners.delete(sync);
      mq.removeEventListener?.("change", onChange);
    };
  }, []);

  return profile;
}

/**
 * Tracks whether an element is near/inside the viewport AND the browser tab is active.
 * Used to pause WebGL frameloops and marquee animations to 0% GPU/CPU usage when off-screen.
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
