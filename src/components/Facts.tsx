"use client";

import { useReveal } from "@/hooks/useReveal";
import { ArrowRightIcon, PlayIcon } from "./icons";

type Stat = {
  number: string;
  description: string;
};

const stats: Stat[] = [
  {
    number: "10x",
    description: "Faster output for everyday tasks like writing emails, reports, and planning",
  },
  {
    number: "5 mins",
    description: "Average time it takes our readers to learn and apply a new AI workflow",
  },
  {
    number: "0",
    description: "Lines of code required to automate your daily boring tasks",
  },
  {
    number: "100+",
    description: "Ready-to-use prompt templates for Marketers, Admins, and Founders",
  },
  {
    number: "24/7",
    description: "Availability of your new AI assistant, never asking for a raise",
  },
];

export function Facts() {
  const statsRef = useReveal<HTMLDivElement>();
  const aboutRef = useReveal<HTMLDivElement>();

  return (
    <section
      className="bg-pink text-ink"
      style={{
        background: "var(--color-pink, #fbc1d4)",
        color: "var(--color-ink, #1e1e1e)",
        padding: "clamp(3rem, 5vw, 5rem) clamp(1rem, 4vw, 1.5rem)",
      }}
    >
      {/* Part A: Serious Facts - Stats Row */}
      <div ref={statsRef} className="reveal">
        {/* Header */}
        <div
          className="mb-12"
          style={{
            marginBottom: "clamp(3rem, 5vw, 5rem)",
          }}
        >
          <h2
            className="inline-flex items-baseline gap-2"
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              lineHeight: 1.2,
              color: "var(--color-ink, #1e1e1e)",
            }}
          >
            <span>Bloppy Facts</span>
            <span
              className="font-serif text-opacity-50"
              style={{
                opacity: 0.5,
                fontStyle: "italic",
              }}
            >
              /
            </span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div
          className="flex flex-wrap gap-8 lg:gap-12"
          style={{
            gap: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex-1 min-w-fit"
              style={{
                minWidth: "clamp(10rem, 20vw, 16rem)",
              }}
            >
              {/* Number */}
              <div
                className="font-semibold leading-none mb-4"
                style={{
                  fontSize: "clamp(2rem, 8vw, 4rem)",
                  fontWeight: 600,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  marginBottom: "1rem",
                  color: "var(--color-ink, #1e1e1e)",
                }}
              >
                {stat.number}
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.3,
                  maxWidth: "14rem",
                  color: "var(--color-ink, #1e1e1e)",
                }}
              >
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: About Block */}
      <div
        ref={aboutRef}
        className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        style={{
          marginTop: "clamp(3rem, 10vw, 5rem)",
          gap: "clamp(2rem, 5vw, 5rem)",
        }}
      >
        {/* Left: Statement + CTA */}
        <div>
          {/* Title Statement */}
          <h3
            className="mb-8 leading-tight tracking-tighter"
            style={{
              fontSize: "clamp(1.75rem, 6vw, 2.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "2rem",
              color: "var(--color-ink, #1e1e1e)",
            }}
          >
            <span className="font-semibold" style={{ fontWeight: 600 }}>
              Demystifying AI for everyday professionals to make work{" "}
            </span>
            <span
              className="font-serif italic"
              style={{
                fontStyle: "italic",
              }}
            >
              breezy.
            </span>
          </h3>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2">
            {/* "About us" pill button */}
            <button
              type="button"
              className="px-[1.1rem] py-[0.55rem] bg-white text-ink rounded-full font-semibold transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "var(--color-white, #ffffff)",
                color: "var(--color-ink, #1e1e1e)",
                padding: "0.55rem 1.1rem",
                borderRadius: "9999px",
                fontSize: "1rem",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              About us
            </button>

            {/* Arrow circle button */}
            <button
              type="button"
              className="p-[0.55rem] bg-white text-ink rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "var(--color-white, #ffffff)",
                color: "var(--color-ink, #1e1e1e)",
                width: "2.2rem",
                height: "2.2rem",
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowRightIcon size="1.1em" />
            </button>
          </div>
        </div>

        {/* Right: Showreel Video Card */}
        <div
          className="group cursor-pointer"
          style={{
            borderRadius: "1rem",
            overflow: "hidden",
          }}
        >
          <div
            className="relative w-full overflow-hidden"
            style={{
              borderRadius: "1rem",
              aspectRatio: "16 / 9",
              overflow: "hidden",
            }}
          >
            {/* Image */}
            <img
              src="/images/showreel-preview.webp"
              alt="Showreel preview"
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
              style={{
                objectFit: "cover",
                transition: "transform 300ms ease-out",
              }}
            />

            {/* Play Button Overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                className="flex items-center justify-center bg-white rounded-full transition-transform hover:scale-110"
                style={{
                  width: "3.5rem",
                  height: "3.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "var(--color-white, #ffffff)",
                  borderRadius: "50%",
                  transition: "transform 300ms ease-out",
                }}
              >
                <PlayIcon className="text-ink" size="1.2em" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
