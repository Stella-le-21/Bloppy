import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 0; // Luôn fetch dữ liệu mới nhất

export default async function BlogList({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const supabase = await createClient();
  const params = await searchParams;
  const categoryFilter = params.category;
  
  let query = supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (categoryFilter) {
    query = query.ilike("category", categoryFilter);
  }

  const { data: posts, error } = await query;

  return (
    <main className="min-h-screen bg-pink pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-pink, #fbc1d4)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight text-ink mb-6">
            {categoryFilter ? (
              <>Prompt Templates for <span className="font-serif italic font-normal">{categoryFilter}</span></>
            ) : (
              <>The Bloppy <span className="font-serif italic font-normal">Journal</span></>
            )}
          </h1>
          <p className="text-xl font-serif text-ink opacity-80 max-w-2xl">
            {categoryFilter 
              ? `Curated AI guides and workflows specifically designed for ${categoryFilter}.`
              : "Actionable AI guides, prompt templates, and automation workflows for everyday professionals. No coding required."}
          </p>
        </div>

        {!posts || posts.length === 0 ? (
          <div className="py-20 text-center font-serif text-2xl opacity-60">
            No published posts yet. Be the first to write one!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-black/5">
                  <img
                    src={post.image_url || "/images/article-messaging.jpg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-4 text-sm font-semibold text-ink opacity-60 mb-4 uppercase tracking-widest">
                  <span>{post.category || "AI Guide"}</span>
                  <span>•</span>
                  <span>{new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
                <h2 className="text-2xl font-semibold text-ink leading-tight mb-4 group-hover:opacity-70 transition-opacity">
                  {post.title}
                </h2>
                <p className="text-base font-serif text-ink opacity-80 leading-relaxed">
                  {post.excerpt || post.content.substring(0, 120) + "..."}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
