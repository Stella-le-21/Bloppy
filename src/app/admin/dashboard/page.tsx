import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { approvePost, rejectPost } from "./actions";
import { currentUser } from "@clerk/nextjs/server";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const user = await currentUser();

  if (!user || user.emailAddresses[0]?.emailAddress !== 'ltthanhtu2145@gmail.com') {
    redirect("/dashboard");
  }

  // Lấy danh sách các bài viết đang chờ duyệt (Pending)
  const { data: pendingPosts, error } = await supabase
    .from("posts")
    .select("*, auth_users:author_id(email)") // Giả sử bảng auth.users có thể select, nếu lỗi RLS thì sẽ hiển thị Author ID tạm.
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-pink, #fbc1d4)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest opacity-60 mb-2">Admin Panel</div>
            <h1 className="text-5xl md:text-6xl font-semibold leading-tight tracking-tight">Moderation Queue</h1>
            <p className="font-serif opacity-70 text-xl mt-2">Review and approve community submissions.</p>
          </div>
          <Link href="/" className="text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity underline">
            Go to public site
          </Link>
        </div>

        <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-ink/5 p-6 md:p-10">
          {!pendingPosts || pendingPosts.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 mb-6 rounded-full bg-lavender flex items-center justify-center" style={{ backgroundColor: "var(--color-lavender, #c3abff)" }}>
                <span className="text-4xl">🎉</span>
              </div>
              <h2 className="text-3xl font-semibold mb-4">Queue is empty!</h2>
              <p className="font-serif text-lg opacity-70 max-w-md">
                There are no pending posts to review. Grab a coffee and relax.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b-2 border-ink/10">
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Article Title</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Author ID</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50">Submitted</th>
                    <th className="py-4 px-2 font-semibold text-sm uppercase tracking-widest opacity-50 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPosts.map((post) => (
                    <tr key={post.id} className="border-b border-ink/5 hover:bg-black/5 transition-colors">
                      <td className="py-6 px-2">
                        <div className="font-semibold text-xl">{post.title}</div>
                      </td>
                      <td className="py-6 px-2 font-serif opacity-70">
                        {post.author_id.substring(0, 8)}...
                      </td>
                      <td className="py-6 px-2 font-serif opacity-70">
                        {new Date(post.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-6 px-2 text-right">
                        <div className="flex justify-end gap-2">
                          <Link 
                            href={`/blog/${post.slug}`}
                            className="px-4 py-2 border border-ink/20 rounded-full text-sm font-semibold hover:bg-black/5 transition-colors"
                          >
                            Read
                          </Link>
                          
                          <form action={approvePost}>
                            <input type="hidden" name="postId" value={post.id} />
                            <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-semibold hover:bg-green-600 transition-colors">
                              Approve
                            </button>
                          </form>
                          
                          <form action={rejectPost}>
                            <input type="hidden" name="postId" value={post.id} />
                            <button type="submit" className="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-semibold hover:bg-red-600 transition-colors">
                              Reject
                            </button>
                          </form>
                        </div>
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
