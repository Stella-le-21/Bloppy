import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function BlogPostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const supabase = await createClient();
  const resolvedParams = await params;
  
  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", resolvedParams.slug)
    .single();

  if (!post || error) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-white, #ffffff)", color: "var(--color-ink, #1e1e1e)" }}>
      <article className="max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity mb-12">
          <ArrowRightIcon className="rotate-180" size="1em" />
          Back to Journal
        </Link>

        <div className="flex items-center gap-4 text-sm font-semibold opacity-60 mb-6 uppercase tracking-widest">
          <span>{post.category || "AI Guide"}</span>
          <span>•</span>
          <span>{new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-8">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-full bg-pink flex items-center justify-center font-bold text-lg" style={{ backgroundColor: "var(--color-pink, #fbc1d4)" }}>
            B
          </div>
          <div>
            <div className="font-semibold text-lg">Author ID: {post.author_id.substring(0, 8)}</div>
            <div className="text-sm font-serif opacity-70">Contributor at Bloppy</div>
          </div>
        </div>

        <div className="w-full aspect-video rounded-3xl overflow-hidden mb-16 bg-black/5">
          <img
            src={post.image_url || "/images/article-messaging.jpg"}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="prose prose-lg md:prose-xl font-serif text-ink max-w-none
            prose-headings:font-sans prose-headings:font-semibold prose-headings:tracking-tight
            prose-a:text-ink prose-a:underline prose-a:decoration-ink/30 hover:prose-a:decoration-ink
            prose-blockquote:border-l-4 prose-blockquote:border-ink/20 prose-blockquote:font-serif prose-blockquote:italic
            prose-code:bg-black/5 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm
            prose-img:rounded-2xl prose-img:shadow-lg
            [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-2xl [&_iframe]:shadow-lg [&_iframe]:my-6"
          dangerouslySetInnerHTML={{ __html: post.content || "" }}
        />
      </article>
    </main>
  );
}
