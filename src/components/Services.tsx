"use client";

import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef, useState } from "react";
import type { ServiceCategory } from "@/types/content";

const serviceCategories: ServiceCategory[] = [
  {
    name: "Brand Strategy",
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
    surface: "lavender",
    image: "/images/strategy.webp",
  },
  {
    name: "Visual Identity",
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
    surface: "white",
    image: "/images/identity.webp",
  },
  {
    name: "Website",
    description:
      "Our website design services blend innovation and creativity to deliver user-centric solutions that elevate your brand and engage your audience.",
    items: ["UX Design", "Website Design", "Responsive Design", "Website Motion", "Animations"],
    surface: "yellow",
    image: "/images/website.webp",
  },
  {
    name: "Product",
    description:
      "Our product design services focus on creating intuitive and aesthetically pleasing products that resonate with your audience and stand out in the market.",
    items: ["Product Strategy", "UX/UI Design", "Design Systems", "Prototyping", "User Testing"],
    surface: "pink",
    image: "/images/product.webp",
  },
];

const OVERLAP = "7rem";

const surfaceBgValue: Record<string, string> = {
  pink: "var(--color-pink, #fbc1d4)",
  lavender: "var(--color-lavender, #c3abff)",
  yellow: "var(--color-yellow, #fed35b)",
  white: "var(--color-white, #ffffff)",
};

function ServiceCard({ category, index }: { category: ServiceCategory; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bg = surfaceBgValue[category.surface];

  return (
    <div
      ref={cardRef}
      className="relative w-full text-ink"
      style={{
        position: "relative",
        zIndex: index,
        marginTop: index === 0 ? 0 : `calc(${OVERLAP} * -1)`,
        backgroundColor: bg,
      }}
    >
      <div className="px-6 pt-12 pb-6">
        <h3
          className="font-semibold"
          style={{
            fontSize: "4rem",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          {category.name}
        </h3>
      </div>

      <div
        className="overflow-hidden"
        style={{
          maxHeight: isRevealed ? "800px" : "0px",
          opacity: isRevealed ? 1 : 0,
          transform: `translateY(${isRevealed ? "0rem" : "1.5rem"})`,
          transition:
            "max-height 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="px-6 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p
                className="text-ink"
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.35,
                  maxWidth: "22rem",
                }}
              >
                {category.description}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <ul
                className="space-y-4"
                style={{ listStyle: "none", padding: 0, margin: 0 }}
              >
                {category.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="text-ink"
                    style={{ fontSize: "1rem", lineHeight: 1.9 }}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div
                className="overflow-hidden"
                style={{
                  borderRadius: "1rem",
                  width: "18rem",
                  aspectRatio: "3 / 2",
                }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const labelRef = useReveal<HTMLDivElement>();

  return (
    <section className="w-full">
      <div
        ref={labelRef}
        className="reveal bg-pink"
        style={{
          backgroundColor: "var(--color-pink, #fbc1d4)",
          padding: "3rem 1.5rem 1rem",
        }}
      >
        <h2
          className="text-ink"
          style={{
            fontSize: "1.25rem",
            fontWeight: 600,
            letterSpacing: "0em",
          }}
        >
          Services
        </h2>
      </div>

      <div className="relative">
        {serviceCategories.map((category, index) => (
          <ServiceCard key={index} category={category} index={index} />
        ))}
      </div>
    </section>
  );
}
