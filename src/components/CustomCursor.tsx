"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor with smooth lerp-follow — the free equivalent of the GSAP
 * `quickTo` cursor serious.business uses. Grows over interactive elements.
 * Hidden on touch devices and for reduced-motion users.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.body.style.cursor = "none";

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let rafId = 0;
    let hovering = false;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      hovering = !!el?.closest("a, button, [role='button']");
    };

    const render = () => {
      // lerp ≈ quickTo's smooth follow
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      const scale = hovering ? 2.6 : 1;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) scale(${scale})`;
      dot.style.opacity = hovering ? "0.4" : "1";
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-[0.85rem] w-[0.85rem] rounded-full bg-ink mix-blend-difference will-change-transform md:block"
      style={{ transition: "opacity 0.3s ease" }}
    />
  );
}
