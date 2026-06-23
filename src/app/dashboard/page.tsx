import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";

export default async function UserDashboard() {
  const supabase = await createClient();
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  // Fetch posts for this user
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .eq("author_id", userId)
    .order("created_at", { ascending: false });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <span className="px-3 py-1 bg-[#c3abff] text-ink rounded-full text-xs font-bold uppercase tracking-wider">Published</span>;
      case "pending":
        return <span className="px-3 py-1 bg-[#fed35b] text-ink rounded-full text-xs font-bold uppercase tracking-wider">Pending Review</span>;
      case "draft":
        return <span className="px-3 py-1 bg-white border border-ink/20 text-ink rounded-full text-xs font-bold uppercase tracking-wider">Draft</span>;
      case "rejected":
        return <span className="px-3 py-1 bg-red-400 text-white rounded-full text-xs font-bold uppercase tracking-wider">Rejected</span>;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-pink, #fbc1d4)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest opacity-60 mb-2">Welcome Back</div>
            <h1 className="text-5xl md:text-7xl font-semibold leading-none tracking-tight">Your Dashboard</h1>
            <p className="font-serif opacity-80 text-xl mt-4">Manage your stories, drafts, and ideas.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <SignOutButton>
              <button className="text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity underline">
                Sign Out
              </button>
            </SignOutButton>
            <Link
              href="/write"
              className="inline-flex items-center justify-center px-8 py-4 bg-ink text-white rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 text-lg"
              style={{ backgroundColor: "var(--color-ink, #1e1e1e)", color: "var(--color-white, #ffffff)" }}
            >
              + Create New Post
            </Link>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl p-6 md:p-10">
          {!posts || posts.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 mb-6 rounded-full bg-lavender flex items-center justify-center" style={{ backgroundColor: "var(--color-lavender, #c3abff)" }}>
                <span className="text-4xl">✍️</span>
              </div>
              <h2 className="text-3xl font-semibold mb-4">It's pretty quiet here.</h2>
              <p className="font-serif text-lg opacity-70 max-w-md mb-8">
                You haven't written anything yet. Start your first draft and share your AI workflows with the world!
              </p>
              <Link
                href="/write"
                className="inline-flex px-6 py-3 border-2 border-ink text-ink rounded-full font-semibold transition-colors hover:bg-ink hover:text-white"
              >
                Start Writing
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b-2 border-ink/10">
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Article Title</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Date</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Status</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id} className="border-b border-ink/5 group transition-colors hover:bg-black/5">
                      <td className="py-6 px-2">
                        <div className="font-semibold text-2xl group-hover:text-ink/80 transition-colors">{post.title || "Untitled Draft"}</div>
                      </td>
                      <td className="py-6 px-2 font-serif opacity-70 text-lg">
                        {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="py-6 px-2">{getStatusBadge(post.status)}</td>
                      <td className="py-6 px-2 text-right">
                        <Link href={`/write?id=${post.id}`} className="text-sm font-semibold opacity-60 hover:opacity-100 transition-opacity underline uppercase tracking-widest">
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
