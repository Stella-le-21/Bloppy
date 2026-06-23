"use client";

import { useEffect, useRef } from "react";

/**
 * Adds the `is-visible` class (pairs with the `.reveal` utility in globals.css)
 * when the element scrolls into view. Reveal-once.
 *
 * Robustness: reveals immediately if the element is already at/above the viewport
 * (covers fast scrolls and anchor jumps that skip past it), and respects
 * prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => el.classList.add("is-visible");

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    // Already in or above the viewport at mount → reveal right away.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // isIntersecting catches normal scroll; the boundingClientRect check
          // catches fast scrolls / jumps where the element is now above the fold.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(el);

    // Safety net: if the user blasts past with a fast scroll, sweep on scroll.
    const onScroll = () => {
      if (!ref.current) return;
      if (ref.current.getBoundingClientRect().top < window.innerHeight) {
        reveal();
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [rootMargin]);

  return ref;
}
