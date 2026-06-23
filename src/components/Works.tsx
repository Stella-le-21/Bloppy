"use client";

import { useReveal } from "@/hooks/useReveal";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { WorkProject } from "@/types/content";

const projects: WorkProject[] = [
  {
    client: "Email Marketing",
    tagline: "Automate your newsletter",
    disciplines: "Marketers - ChatGPT - Copywriting",
    image: "/images/work-iventions.jpg",
  },
  {
    client: "Data Entry",
    tagline: "Summarize 100-page PDFs",
    disciplines: "Admins - Claude - Automation",
    image: "/images/work-zellerfeld.webp",
  },
  {
    client: "Business Plan",
    tagline: "Generate a 12-month strategy",
    disciplines: "Founders - Gemini - Strategy",
    image: "/images/work-rudy.webp",
  },
  {
    client: "Social Media",
    tagline: "Create 30 days of content",
    disciplines: "Creators - Midjourney - Content",
    image: "/images/work-missionzero.jpg",
  },
  {
    client: "Presentations",
    tagline: "Build pitch decks instantly",
    disciplines: "Founders - Gamma - Design",
    image: "/images/work-yuri.webp",
  },
  {
    client: "Customer Support",
    tagline: "Draft empathetic replies",
    disciplines: "Admins - ChatGPT - Communication",
    image: "/images/work-ascon.png",
  },
];

export function Works() {
  const sectionRef = useReveal();
  const gridRef = useReveal();
  const ctaRef = useReveal();

  return (
    <section
      ref={sectionRef}
      className="bg-pink py-20 px-6 md:py-28 md:px-8 reveal"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-20 md:mb-28">
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-ink">
            <span>Featured Guides</span>
            <br />
            <span className="font-serif font-normal italic">& Prompt Templates</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-28 reveal-stagger"
        >
          {projects.map((project) => (
            <article
              key={project.client}
              className="group flex flex-col"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-5xl mb-6 md:mb-8">
                <div className="aspect-video">
                  <img
                    src={project.image}
                    alt={project.client}
                    className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-104"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Project Info */}
              <div className="flex flex-col">
                {/* Client & Tagline Row */}
                <div className="flex justify-between items-start gap-4 mb-3 md:mb-4">
                  <div className="flex-1">
                    <p className="text-2xl md:text-3xl leading-tight text-ink">
                      <span className="font-semibold">{project.client}</span>
                      <span className="font-normal text-ink">
                        {" "}
                        —{" "}
                      </span>
                      <span className="font-serif italic font-normal">
                        {project.tagline}
                      </span>
                    </p>
                  </div>
                  {/* Arrow Button */}
                  <button
                    className="flex-shrink-0 w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:border-ink/50 transition-colors"
                    aria-label={`View ${project.client} project`}
                  >
                    <ArrowUpRightIcon size="1em" />
                  </button>
                </div>

                {/* Disciplines Meta */}
                <p className="text-base text-ink opacity-80">
                  {project.disciplines}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Call-to-Action */}
        <div
          ref={ctaRef}
          className="flex justify-center reveal"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-3 text-4xl md:text-5xl font-semibold text-ink hover:opacity-70 transition-opacity"
          >
            <span className="border-b-2 border-transparent pb-1 group-hover:border-ink transition-all duration-300">
              See all guides
            </span>
            <ArrowRightIcon size="1.2em" />
          </a>
        </div>
      </div>
    </section>
  );
}
