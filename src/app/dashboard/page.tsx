import Link from "next/link";

export default function UserDashboard() {
  const mockUserPosts = [
    {
      id: "1",
      title: "My 3 favorite Claude prompts for HR",
      status: "published",
      date: "Oct 15, 2026",
    },
    {
      id: "2",
      title: "How I survived Q4 using AI",
      status: "pending",
      date: "Oct 18, 2026",
    },
    {
      id: "3",
      title: "A beginner's guide to Notion AI",
      status: "draft",
      date: "Oct 20, 2026",
    },
    {
      id: "4",
      title: "Why AI won't steal your accounting job",
      status: "rejected",
      date: "Oct 05, 2026",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold uppercase tracking-wider">Published</span>;
      case "pending":
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold uppercase tracking-wider">Pending Review</span>;
      case "draft":
        return <span className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-xs font-semibold uppercase tracking-wider">Draft</span>;
      case "rejected":
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold uppercase tracking-wider">Rejected</span>;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-white pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-white, #ffffff)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-semibold mb-2">My Dashboard</h1>
            <p className="font-serif opacity-70 text-lg">Manage your drafts and published articles.</p>
          </div>
          <Link
            href="/write"
            className="inline-flex items-center justify-center px-6 py-3 bg-ink text-white rounded-full font-semibold transition-transform hover:scale-105 active:scale-95"
            style={{ backgroundColor: "var(--color-ink, #1e1e1e)", color: "var(--color-white, #ffffff)" }}
          >
            + Write a new article
          </Link>
        </div>

        <div className="bg-white border border-ink/10 rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/10 bg-black/5">
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Article Title</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Date</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60">Status</th>
                <th className="py-4 px-6 font-semibold text-sm uppercase tracking-widest opacity-60 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockUserPosts.map((post) => (
                <tr key={post.id} className="border-b border-ink/5 hover:bg-black/5 transition-colors">
                  <td className="py-5 px-6">
                    <div className="font-semibold text-lg">{post.title}</div>
                  </td>
                  <td className="py-5 px-6 font-serif opacity-80">{post.date}</td>
                  <td className="py-5 px-6">{getStatusBadge(post.status)}</td>
                  <td className="py-5 px-6 text-right">
                    <button className="text-sm font-semibold opacity-60 hover:opacity-100 transition-opacity underline">
                      {post.status === "published" ? "View" : "Edit"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {mockUserPosts.length === 0 && (
            <div className="p-12 text-center font-serif opacity-60 text-lg">
              You haven't written any articles yet.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
