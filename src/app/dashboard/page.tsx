import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import { ArrowRightIcon } from "@/components/icons";

export default async function UserDashboard() {
  const supabase = await createClient();
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("author_id", userId)
    .order("created_at", { ascending: false });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <span className="px-2 py-0.5 bg-[#c3abff] text-ink rounded-full text-xs font-bold uppercase tracking-wider">Published</span>;
      case "pending":
        return <span className="px-2 py-0.5 bg-[#fed35b] text-ink rounded-full text-xs font-bold uppercase tracking-wider">Pending</span>;
      case "draft":
        return <span className="px-2 py-0.5 bg-white border border-ink/20 text-ink rounded-full text-xs font-bold uppercase tracking-wider">Draft</span>;
      case "rejected":
        return <span className="px-2 py-0.5 bg-red-400 text-white rounded-full text-xs font-bold uppercase tracking-wider">Rejected</span>;
      default:
        return null;
    }
  };

  return (
    <main
      className="h-screen flex flex-col overflow-hidden"
      style={{ background: "var(--color-pink, #fbc1d4)", color: "var(--color-ink, #1e1e1e)" }}
    >
      {/* Top Bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-ink/10 bg-white/30 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-bold tracking-tight hover:opacity-70 transition-opacity text-xl"
          style={{ fontFamily: "var(--font-display)" }}>
            BLOPPY
          </Link>
          <span className="text-sm font-semibold opacity-40 uppercase tracking-widest">/ Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <SignOutButton>
            <button className="text-sm font-semibold opacity-50 hover:opacity-100 transition-opacity uppercase tracking-widest">
              Sign Out
            </button>
          </SignOutButton>
          <Link
            href="/write"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-transform hover:scale-105 active:scale-95"
            style={{ backgroundColor: "#1e1e1e", color: "#ffffff" }}
          >
            + New Post
          </Link>
        </div>
      </div>

      {/* Body — fills remaining height */}
      <div className="flex-1 overflow-hidden flex flex-col px-6 py-6 gap-4">
        {/* Stats row */}
        <div className="flex-shrink-0 grid grid-cols-3 gap-4">
          {[
            { label: "Total Posts", value: posts?.length ?? 0 },
            { label: "Published", value: posts?.filter((p) => p.status === "published").length ?? 0 },
            { label: "Drafts", value: posts?.filter((p) => p.status === "draft").length ?? 0 },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/60 rounded-2xl px-5 py-4 backdrop-blur-sm">
              <div className="text-3xl font-bold">{value}</div>
              <div className="text-xs font-semibold uppercase tracking-widest opacity-50 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Posts table — scrollable only inside */}
        <div className="flex-1 bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col min-h-0">
          <div className="flex items-center justify-between px-6 py-4 border-b border-ink/5 flex-shrink-0">
            <span className="text-sm font-semibold uppercase tracking-widest opacity-50">Your Articles</span>
          </div>

          <div className="overflow-y-auto flex-1">
            {!posts || posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 mb-4 rounded-full flex items-center justify-center text-3xl"
                  style={{ backgroundColor: "var(--color-lavender, #c3abff)" }}>
                  ✍️
                </div>
                <h2 className="text-2xl font-semibold mb-2">No posts yet.</h2>
                <p className="font-serif opacity-60 mb-6">Write your first story and share it with the world.</p>
                <Link
                  href="/write"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-ink text-ink rounded-full font-semibold hover:bg-ink hover:text-white transition-colors"
                >
                  Start Writing <ArrowRightIcon size="1em" />
                </Link>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-white z-10">
                  <tr className="border-b border-ink/5">
                    <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest opacity-40">Title</th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest opacity-40">Date</th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest opacity-40">Status</th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest opacity-40 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id} className="border-b border-ink/5 hover:bg-black/[0.03] transition-colors group">
                      <td className="py-4 px-6">
                        <span className="font-semibold text-base group-hover:opacity-70 transition-opacity line-clamp-1">
                          {post.title || "Untitled Draft"}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm font-serif opacity-60">
                        {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="py-4 px-4">{getStatusBadge(post.status)}</td>
                      <td className="py-4 px-4 text-right">
                        <Link
                          href={`/write?id=${post.id}`}
                          className="text-xs font-bold opacity-40 hover:opacity-100 transition-opacity underline uppercase tracking-widest"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
