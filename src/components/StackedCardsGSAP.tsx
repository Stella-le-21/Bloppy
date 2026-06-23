"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CardData = {
  title: string;
  description: string;
  items: string[];
  bg: string;
  text: string;
  accent: string;
};

const cards: CardData[] = [
  {
    title: "Brand Strategy",
    description:
      "It's the core of your company's identity. It guides all business decisions, ensuring a consistent and impactful presence in the market.",
    items: [
      "Research & Insights",
      "Brand Model",
      "Positioning",
      "Value proposition",
      "Messaging",
      "Verbal Identity",
      "Naming",
    ],
    bg: "var(--color-lavender, #c3abff)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.06)",
  },
  {
    title: "Visual Identity",
    description:
      "Visual identity is the unique visual language of your brand, creating memorable impressions and emotional connections with your audience.",
    items: [
      "Logotype, Typography & Colour",
      "Visual Language",
      "Illustrations & 3D",
      "Art Direction",
      "Brandbook & Guidelines",
      "Motion Design",
      "Brand Applications",
    ],
    bg: "var(--color-white, #ffffff)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.04)",
  },
  {
    title: "Website",
    description:
      "Our website design services blend innovation and creativity to deliver user-centric solutions that elevate your brand and engage your audience.",
    items: ["UX Design", "Website Design", "Responsive Design", "Website Motion", "Animations"],
    bg: "var(--color-yellow, #fed35b)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.08)",
  },
  {
    title: "Product",
    description:
      "Our product design services focus on creating intuitive and aesthetically pleasing products that resonate with your audience and stand out in the market.",
    items: ["Product Strategy", "UX/UI Design", "Design Systems", "Prototyping", "User Testing"],
    bg: "var(--color-ink, #1e1e1e)",
    text: "var(--color-white, #ffffff)",
    accent: "rgba(255, 255, 255, 0.08)",
  },
];

function CardImage({ accent }: { accent: string }) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        borderRadius: "1rem",
        aspectRatio: "4 / 3",
        backgroundColor: accent,
      }}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ color: "inherit", opacity: 0.25 }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>
    </div>
  );
}

export function StackedCardsGSAP({
  snap = false,
}: {
  snap?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const [titleStrip, setTitleStrip] = useState(8);

  const setCardRef = useCallback((el: HTMLDivElement | null, i: number) => {
    cardWrappersRef.current[i] = el;
  }, []);

  useEffect(() => {
    function update() {
      const vw = window.innerWidth;
      if (vw < 768) setTitleStrip(5);
      else if (vw < 1024) setTitleStrip(6.5);
      else setTitleStrip(8);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const wrappers = cardWrappersRef.current;
    if (!section || wrappers.some((w) => !w)) return;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;
      const stripPx = titleStrip * 16;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: "top top",
          end: `+=${vh * 3}`,
          scrub: 1.2,
          invalidateOnRefresh: true,
          snap: snap
            ? {
                snapTo: [0, 1 / 3, 2 / 3, 1],
                duration: 0.4,
                delay: 0.1,
                ease: "power2.inOut",
              }
            : undefined,
        },
      });

      tl.to(
        wrappers[1],
        { y: () => -(vh - stripPx), ease: "power2.inOut" },
        0,
      )
        .to(
          wrappers[2],
          { y: () => -(vh - stripPx * 2), ease: "power2.inOut" },
          0,
        )
        .to(
          wrappers[3],
          { y: () => -(vh - stripPx * 3), ease: "power2.inOut" },
          0,
        );

      wrappers.forEach((wrapper, i) => {
        if (!wrapper || i === 0) return;
        const body = wrapper.querySelector<HTMLDivElement>("[data-body]");
        if (!body) return;
        gsap.set(body, { opacity: 0, y: 24 });
        tl.to(
          body,
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
          i > 0 ? (i - 1) / 3 + 0.1 : undefined,
        );
      });
    }, section);

    return () => ctx.revert();
  }, [titleStrip, snap]);

  return (
    <section
      ref={sectionRef}
      className="w-full"
      style={{ backgroundColor: "var(--color-pink, #fbc1d4)" }}
    >
      {/* Section label header */}
      <div className="px-6 md:px-10 lg:px-16 pt-12 md:pt-16 lg:pt-20 pb-4 md:pb-6">
        <h2
          className="text-ink font-semibold tracking-tight"
          style={{
            fontSize: "clamp(1rem, 1.3vw, 1.25rem)",
            letterSpacing: "0em",
          }}
        >
          Services
        </h2>
      </div>

      {/* Pinned viewport — cards stack inside here */}
      <div
        className="relative"
        style={{ height: "100vh", overflow: "hidden" }}
      >
        {/* Card 1 — always visible, no transform */}
        <div
          ref={(el) => setCardRef(el, 0)}
          className="absolute inset-0"
          style={{
            backgroundColor: cards[0].bg,
            color: cards[0].text,
          }}
        >
          <CardContent card={cards[0]} />
        </div>

        {/* Cards 2–4 — start at bottom, animate up */}
        {cards.slice(1).map((card, i) => (
          <div
            key={card.title}
            ref={(el) => setCardRef(el, i + 1)}
            className="absolute left-0 right-0 h-full"
            style={{
              top: "100%",
              backgroundColor: card.bg,
              color: card.text,
            }}
          >
            <CardContent card={card} />
          </div>
        ))}
      </div>
    </section>
  );
}

function CardContent({ card }: { card: CardData }) {
  return (
    <div className="flex flex-col md:flex-row h-full w-full px-6 md:px-10 lg:px-16 py-8 md:py-12 lg:py-16 gap-8 md:gap-10 lg:gap-16">
      {/* LEFT — title, description, list */}
      <div className="flex-1 flex flex-col justify-center min-w-0">
        <h3
          className="font-semibold leading-none tracking-tighter"
          style={{
            fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {card.title}
        </h3>

        <div data-body className="flex flex-col gap-6 md:gap-8">
          <div className="mt-6 md:mt-8 lg:mt-10 max-w-md" style={{ opacity: 0.85 }}>
            <p
              style={{
                fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
                lineHeight: 1.4,
                maxWidth: "24rem",
              }}
            >
              {card.description}
            </p>
          </div>

          <ul
            className="space-y-2 md:space-y-3 max-w-md"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {card.items.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3"
                style={{
                  fontSize: "clamp(0.8rem, 1.1vw, 0.95rem)",
                  lineHeight: 1.6,
                  opacity: 0.8,
                }}
              >
                <span
                  style={{
                    width: "0.35rem",
                    height: "0.35rem",
                    borderRadius: "50%",
                    backgroundColor: "currentColor",
                    opacity: 0.4,
                    flexShrink: 0,
                  }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* RIGHT — image mockup */}
      <div className="flex-1 flex items-center justify-center min-w-0">
        <div className="w-full max-w-lg">
          <CardImage accent={card.accent} />
        </div>
      </div>
    </div>
  );
}
