"use client";

import { useReveal } from "@/hooks/useReveal";
import Link from "next/link";

const clients = [
  "ChatGPT",
  "Claude 3",
  "Midjourney",
  "Notion AI",
  "Canva AI",
  "Gemini",
  "Copilot",
  "Gamma",
];

type Award = {
  name: string;
  achievements: string[];
};

const awards: Award[] = [
  {
    name: "Marketing Teams",
    achievements: ["Content Creation", "SEO Planning", "Social Media Calendars"],
  },
  {
    name: "HR Departments",
    achievements: ["Job Descriptions", "Interview Questions", "Company Policies"],
  },
  {
    name: "Small Businesses",
    achievements: ["Business Plans", "Competitor Research", "Financial Models"],
  },
  {
    name: "Graphic Designers",
    achievements: ["Moodboards", "Asset Generation", "Background Removal"],
  },
  {
    name: "Customer Support",
    achievements: ["Response Templates", "Ticket Summaries", "Tone Adjustment"],
  },
  {
    name: "Sales Reps",
    achievements: ["Cold Emails", "Lead Qualification", "Meeting Summaries"],
  },
];

export function Insights({ posts = [] }: { posts?: any[] }) {
  const block1Ref = useReveal<HTMLDivElement>();
  const block2Ref = useReveal<HTMLDivElement>();
  const block3Ref = useReveal<HTMLDivElement>();

  return (
    <section
      className="bg-pink text-ink"
      style={{
        background: "var(--color-pink, #fbc1d4)",
        color: "var(--color-ink, #1e1e1e)",
        padding: "clamp(3rem, 5vw, 5rem) clamp(1rem, 4vw, 1.5rem)",
      }}
    >
      {/* BLOCK 1: Latest Insights */}
      <div ref={block1Ref} className="reveal">
        {/* Heading */}
        <div className="mb-12" style={{ marginBottom: "clamp(2rem, 5vw, 3rem)" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              marginBottom: "0.5rem",
            }}
          >
            Latest from the Bloppy Blog
          </h2>
          <p
            className="font-serif"
            style={{
              fontSize: "1.25rem",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            Insights for everyday professionals.
          </p>
        </div>

        {/* Articles Grid */}
        <div
          className="grid gap-6 md:gap-6 lg:gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {posts.length > 0 ? posts.map((post, idx) => (
            <Link href={`/blog/${post.slug}`} key={idx} className="flex flex-col group cursor-pointer">
              {/* Image */}
              <div
                className="mb-4 overflow-hidden flex-shrink-0"
                style={{
                  borderRadius: "1rem",
                  aspectRatio: "3 / 2",
                  marginBottom: "1.5rem",
                  backgroundColor: "rgba(0,0,0,0.05)",
                }}
              >
                <img
                  src={post.image_url || "/images/article-messaging.jpg"}
                  alt={post.title}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 300ms ease-out",
                  }}
                  className="group-hover:scale-105"
                />
              </div>

              {/* Category */}
              <div
                style={{
                  fontSize: "1rem",
                  opacity: 0.7,
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                }}
              >
                {post.category || "AI Guide"}
              </div>

              {/* Title */}
              <h3
                className="group-hover:opacity-70 transition-opacity"
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  color: "var(--color-ink, #1e1e1e)",
                }}
              >
                {post.title}
              </h3>
            </Link>
          )) : (
            <div className="col-span-full py-12 text-center font-serif text-xl opacity-60">
              No articles published yet.
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-8 py-4 bg-ink text-white rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 text-lg"
            style={{ backgroundColor: "var(--color-ink, #1e1e1e)", color: "var(--color-white, #ffffff)" }}
          >
            View All Articles
          </Link>
        </div>
      </div>

      {/* BLOCK 2: Clients */}
      <div
        ref={block2Ref}
        className="reveal"
        style={{ marginTop: "clamp(4rem, 8vw, 6rem)" }}
      >
        {/* Label */}
        <div className="mb-8" style={{ marginBottom: "clamp(2rem, 5vw, 3rem)" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 400,
              lineHeight: 1.3,
            }}
          >
            AI{" "}
            <span
              className="font-serif"
              style={{
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              Tools
            </span>{" "}
            we cover:
          </h3>
        </div>

        {/* Clients Grid */}
        <div
          className="grid gap-8"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
          }}
        >
          {clients.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center"
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--color-ink, #1e1e1e)",
                opacity: 0.85,
              }}
            >
              {client}
            </div>
          ))}
        </div>
      </div>

      {/* BLOCK 3: Awards */}
      <div
        ref={block3Ref}
        className="reveal"
        style={{ marginTop: "clamp(4rem, 8vw, 6rem)" }}
      >
        {/* Label */}
        <div className="mb-8" style={{ marginBottom: "clamp(2rem, 5vw, 3rem)" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 400,
              lineHeight: 1.3,
            }}
          >
            Loved by{" "}
            <span
              className="font-serif"
              style={{
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              everyday
            </span>{" "}
            professionals:
          </h3>
        </div>

        {/* Awards Grid */}
        <div
          className="grid gap-8"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
          }}
        >
          {awards.map((award, idx) => (
            <div key={idx}>
              {/* Award Name */}
              <h4
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  marginBottom: "1rem",
                  color: "var(--color-ink, #1e1e1e)",
                }}
              >
                {award.name}
              </h4>

              {/* Achievements List */}
              <ul
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.6,
                  opacity: 0.85,
                  color: "var(--color-ink, #1e1e1e)",
                  listStyleType: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                {award.achievements.map((achievement, aidx) => (
                  <li key={aidx}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
