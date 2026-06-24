"use client";

import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef } from "react";


export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Continuous stagger index across both lines.

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end items-center text-center overflow-hidden bg-pink pb-16"
      style={{
        background: "var(--color-pink, #fbc1d4)",
      }}
    >
      {/* Background video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <source src="/images/final_banner.mp4" type="video/mp4" />
      </video>

      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "40rem",
          height: "40rem",
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.45) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />

    </section>
  );
}
