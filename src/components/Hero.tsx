"use client";

import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef } from "react";

const LINE_ONE = "Your Everyday".split(" ");
const LINE_TWO = "AI Sidekick".split(" ");

export function Hero() {
  const headlineRef = useReveal<HTMLHeadingElement>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Continuous stagger index across both lines (≈ GSAP SplitText stagger).
  let wordIndex = 0;
  const wordStyle = () => ({ transitionDelay: `${0.15 + wordIndex++ * 0.07}s` });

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

      {/* Headline */}
      <h1
        ref={headlineRef}
        className="reveal relative z-10 text-2xl leading-tight tracking-tighter text-ink max-w-4xl px-4"
        style={{
          fontSize: "2rem",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          color: "var(--color-ink, #1e1e1e)",
        }}
      >
        <span className="block font-semibold" style={{ fontWeight: 600 }}>
          {LINE_ONE.map((word) => (
            <span key={word} className="split-word" style={wordStyle()}>
              {word}&nbsp;
            </span>
          ))}
        </span>
        <span className="block font-serif font-normal" style={{ fontWeight: 400 }}>
          {LINE_TWO.map((word) => (
            <span key={word} className="split-word" style={wordStyle()}>
              {word}&nbsp;
            </span>
          ))}
        </span>
      </h1>
    </section>
  );
}
