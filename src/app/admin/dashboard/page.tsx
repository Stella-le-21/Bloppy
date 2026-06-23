import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function AdminDashboard() {
  const mockPendingPosts = [
    {
      id: "p1",
      title: "How I survived Q4 using AI",
      author: "Jane Doe",
      date: "Oct 18, 2026",
    },
    {
      id: "p2",
      title: "Using Midjourney for presentation backgrounds",
      author: "John Smith",
      date: "Oct 17, 2026",
    },
  ];

  return (
    <main className="min-h-screen bg-pink pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-pink, #fbc1d4)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest opacity-60 mb-2">Admin Panel</div>
            <h1 className="text-4xl font-semibold">Moderation Queue</h1>
            <p className="font-serif opacity-70 text-lg mt-2">Review and approve community submissions.</p>
          </div>
          <Link href="/" className="text-sm font-semibold opacity-60 hover:opacity-100 transition-opacity underline">
            Go to public site
          </Link>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-ink/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/10 bg-black/5">
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Article Title</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Author</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Submitted</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPendingPosts.map((post) => (
                <tr key={post.id} className="border-b border-ink/5 hover:bg-black/5 transition-colors">
                  <td className="py-5 px-6">
                    <div className="font-semibold text-lg">{post.title}</div>
                  </td>
                  <td className="py-5 px-6 opacity-80">{post.author}</td>
                  <td className="py-5 px-6 font-serif opacity-80">{post.date}</td>
                  <td className="py-5 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="px-4 py-2 border border-ink/20 rounded-full text-sm font-semibold hover:bg-black/5 transition-colors">
                        Read
                      </button>
                      <button className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-semibold hover:bg-green-600 transition-colors">
                        Approve
                      </button>
                      <button className="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-semibold hover:bg-red-600 transition-colors">
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {mockPendingPosts.length === 0 && (
            <div className="p-12 text-center font-serif opacity-60 text-lg">
              Queue is empty. Great job!
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
