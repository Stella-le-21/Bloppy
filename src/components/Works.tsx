"use client";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { useReveal } from "@/hooks/useReveal";
import Link from "next/link";

export function Works({ posts = [] }: { posts?: any[] }) {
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
          {posts.length > 0 ? posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-5xl mb-6 md:mb-8 bg-black/5">
                <div className="aspect-video">
                  <img
                    src={post.image_url || "/images/article-messaging.jpg"}
                    alt={post.title}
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
                      <span className="font-semibold">{post.category || "Guide"}</span>
                      <span className="font-normal text-ink">
                        {" "}
                        —{" "}
                      </span>
                      <span className="font-serif italic font-normal">
                        {post.title}
                      </span>
                    </p>
                  </div>
                  {/* Arrow Button */}
                  <button
                    className="flex-shrink-0 w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:border-ink/50 transition-colors"
                    aria-label={`View ${post.title}`}
                  >
                    <ArrowUpRightIcon size="1em" />
                  </button>
                </div>

                {/* Disciplines Meta */}
                <p className="text-base text-ink opacity-80 line-clamp-1">
                  {post.content ? post.content.substring(0, 100).replace(/<[^>]+>/g, '') + '...' : "Read more about this guide."}
                </p>
              </div>
            </Link>
          )) : (
            <div className="col-span-full py-12 text-center font-serif text-xl opacity-60">
              No top posts available yet.
            </div>
          )}
        </div>

        {/* Call-to-Action */}
        <div
          ref={ctaRef}
          className="flex justify-center reveal"
        >
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 text-4xl md:text-5xl font-semibold text-ink hover:opacity-70 transition-opacity"
          >
            <span className="border-b-2 border-transparent pb-1 group-hover:border-ink transition-all duration-300">
              Explore all guides
            </span>
            <ArrowRightIcon size="1.2em" />
          </Link>
        </div>
      </div>
    </section>
  );
}
