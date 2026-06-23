"use client";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

type CardData = {
  title: string;
  description: string;
  items: string[];
  bg: string;
  text: string;
  accent: string;
  image: string;
};

const cards: CardData[] = [
  {
    title: "Marketers",
    description:
      "Staring at a blank screen while deadlines loom? Turn your messy thoughts into polished, high-converting copy in seconds. No prompt engineering required.",
    items: [
      "Copywriting",
      "Email Sequences",
      "Social Media Content",
      "Campaign Planning",
      "SEO Outlines",
      "Brainstorming",
    ],
    bg: "var(--color-lavender, #c3abff)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.06)",
    image: "/images/strategy.webp", // Keep placeholder images or change later
  },
  {
    title: "Creators",
    description:
      "Fear of being replaced? Treat AI as your tireless intern. Use it for rapid mood-boarding and generating assets so you can focus on high-level art direction.",
    items: [
      "Ideation & Concepts",
      "Moodboards",
      "Background Removal",
      "Asset Generation",
      "Color Palettes",
    ],
    bg: "var(--color-white, #ffffff)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.04)",
    image: "/images/identity.webp",
  },
  {
    title: "Admins",
    description:
      "Drowning in manual data entry and complex formulas? Automate the boring stuff and get off work on time. You don't need to know how to code.",
    items: [
      "Excel Formulas",
      "Data Extraction",
      "Document Summarization",
      "Drafting Policies",
      "Meeting Minutes",
    ],
    bg: "var(--color-yellow, #fed35b)",
    text: "var(--color-ink, #1e1e1e)",
    accent: "rgba(0,0,0,0.08)",
  },
  {
    title: "Founders",
    description:
      "Wearing too many hats with zero budget? Get enterprise-level marketing strategies, competitor analysis, and business plans without paying expensive consultants.",
    items: [
      "Business Strategy",
      "Market Research",
      "Competitor Analysis",
      "Pitch Decks",
      "Financial Modeling",
    ],
    bg: "var(--color-ink, #1e1e1e)",
    text: "var(--color-white, #ffffff)",
    accent: "rgba(255,255,255,0.08)",
  },
];

function CardImage({ src, alt, accent }: { src?: string; alt: string; accent: string }) {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ backgroundColor: accent }}
    >
      {src && src.startsWith("/images/") ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center" style={{ color: "inherit", opacity: 0.3 }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        </div>
      )}
    </div>
  );
}

function Card({ card, index }: { card: CardData; index: number }) {
  return (
    <div
      className="sticky w-full overflow-hidden shadow-2xl" // Added shadow so cards pop a bit when stacked
      style={{
        top: index === 0 ? "0px" : `calc(var(--nav-offset) + ${index} * var(--strip-h))`,
        zIndex: index + 1,
        height: "var(--card-h)",
        minHeight: "var(--card-h)",
        backgroundColor: card.bg,
        color: card.text,
      }}
    >
      <div 
        className="flex flex-col md:flex-row h-full w-full px-6 md:px-10 lg:px-16 pb-12 md:pb-16 lg:pb-20 gap-8 md:gap-10 lg:gap-16"
        style={{
          paddingTop: index === 0 ? "var(--nav-offset)" : "1.5rem"
        }}
      >
        
        {/* LEFT — title (top), description & list (bottom) */}
        <div className="flex-[1.2] flex flex-col justify-start min-w-0">
          <h3
            className="font-semibold leading-[0.9] tracking-tight whitespace-nowrap"
            style={{
              fontSize: "var(--title-h)",
              marginLeft: "-0.05em", // Optical alignment for large text
            }}
          >
            {card.title}
          </h3>

          <div className="flex flex-col xl:flex-row gap-6 lg:gap-12 opacity-90 items-start mt-8 md:mt-12 lg:mt-20">
            <p className="max-w-[28rem] text-base md:text-lg lg:text-xl leading-snug font-serif">
              {card.description}
            </p>
            <ul className="space-y-1 mt-2 xl:mt-0 flex-shrink-0">
              {card.items.map((item, i) => (
                <li
                  key={i}
                  className="text-xs md:text-sm tracking-wide whitespace-nowrap opacity-80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Button */}
          <div className="mt-8 md:mt-auto pt-8">
            <Link 
              href={`/blog?category=${card.title}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: card.text,
                color: card.bg,
              }}
            >
              Browse {card.title} Prompts
              <ArrowRightIcon size="1em" />
            </Link>
          </div>
        </div>

        {/* RIGHT — image mockup */}
        <div className="flex-1 flex items-center justify-end min-w-0 h-full">
          <div className="w-full lg:w-[90%] aspect-[4/3] rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden bg-black/5">
            <CardImage src={card.image} alt={card.title} accent={card.accent} />
          </div>
        </div>

      </div>
    </div>
  );
}

export function StackedCardsCSS() {
  return (
    <section 
      className="w-full relative"
      style={{
        // CSS Variables to ensure perfect math sync between cards and containers
        "--card-h": "85vh", // Reduced height of the cards
        "--nav-offset": "7rem", // Clears the fixed navigation header
        "--title-h": "clamp(3rem, 7vw, 8rem)",
        "--strip-h": "calc(var(--title-h) * 0.9 + 3rem)", 
        // Parent height exactly fits the full scroll + the staggered bottom offsets
        height: `calc(${(cards.length + 1)} * var(--card-h) + var(--nav-offset) + ${(cards.length - 1)} * var(--strip-h))`,
      } as React.CSSProperties}
    >
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="absolute top-0 left-0 w-full"
          style={{
            // Staggered top offset to create the normal scroll flow before sticking
            top: `calc(${index} * var(--card-h))`,
            // Each container extends just far enough so ALL cards hit the bottom at the EXACT same scroll position
            height: index === 0 
              ? `calc(${(cards.length + 1)} * var(--card-h))`
              : `calc(${(cards.length + 1 - index)} * var(--card-h) + var(--nav-offset) + ${index} * var(--strip-h))`,
          }}
        >
          <Card card={card} index={index} />
        </div>
      ))}
    </section>
  );
}
