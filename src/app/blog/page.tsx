import Link from "next/link";

export default function BlogList() {
  const mockPosts = [
    {
      slug: "chatgpt-for-marketers",
      title: "The Ultimate ChatGPT Guide for Marketers",
      excerpt: "Stop staring at a blank screen. Learn how to generate an entire month of social media content in 15 minutes.",
      category: "Marketing",
      date: "Oct 12, 2026",
      image: "/images/article-messaging.jpg",
    },
    {
      slug: "excel-automation-claude",
      title: "How to automate Excel with Claude 3",
      excerpt: "Drowning in spreadsheets? Here is exactly how to ask Claude to write complex VLOOKUPs and macros for you.",
      category: "Productivity",
      date: "Oct 10, 2026",
      image: "/images/article-research.webp",
    },
    {
      slug: "midjourney-for-designers",
      title: "Midjourney 101: From Concept to Moodboard",
      excerpt: "A visual thinker's guide to using AI for rapid ideation. No technical prompt engineering required.",
      category: "Design",
      date: "Oct 08, 2026",
      image: "/images/article-rebranding.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-pink pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-pink, #fbc1d4)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight text-ink mb-6">
            The Bloppy <span className="font-serif italic font-normal">Journal</span>
          </h1>
          <p className="text-xl font-serif text-ink opacity-80 max-w-2xl">
            Actionable AI guides, prompt templates, and automation workflows for everyday professionals. No coding required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {mockPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-black/5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-4 text-sm font-semibold text-ink opacity-60 mb-4 uppercase tracking-widest">
                <span>{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <h2 className="text-2xl font-semibold text-ink leading-tight mb-4 group-hover:opacity-70 transition-opacity">
                {post.title}
              </h2>
              <p className="text-base font-serif text-ink opacity-80 leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
