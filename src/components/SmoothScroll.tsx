"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth inertia scrolling — the free equivalent of GSAP ScrollSmoother that
 * serious.business uses. Tuned to a similar "heavy but responsive" feel:
 * expo-style easing, ~1.1s lerp duration. Disabled for reduced-motion users.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      // expo.out-ish easing — matches their snappy-start / soft-stop signature
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
