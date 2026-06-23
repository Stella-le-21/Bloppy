import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function WriteArticle() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-white, #ffffff)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
            <ArrowRightIcon className="rotate-180" size="1em" />
            Back to Dashboard
          </Link>
          <div className="flex gap-3">
            <button className="px-5 py-2 border border-ink/20 rounded-full font-semibold hover:bg-black/5 transition-colors">
              Save Draft
            </button>
            <button className="px-5 py-2 bg-ink text-white rounded-full font-semibold hover:opacity-90 transition-opacity" style={{ backgroundColor: "var(--color-ink, #1e1e1e)", color: "var(--color-white, #ffffff)" }}>
              Submit for Review
            </button>
          </div>
        </div>

        <div className="w-full">
          {/* Mock Title Input */}
          <input
            type="text"
            placeholder="Title"
            className="w-full text-5xl md:text-6xl font-semibold bg-transparent border-none outline-none placeholder-ink/20 mb-8"
          />

          {/* Mock Formatting Toolbar */}
          <div className="flex flex-wrap items-center gap-2 p-2 border border-ink/10 rounded-xl mb-6 bg-black/5">
            {['B', 'I', 'U', 'H1', 'H2', 'Quote', 'List', 'Link', 'Image'].map((tool) => (
              <button key={tool} className="px-3 py-1 text-sm font-semibold hover:bg-white rounded-md transition-colors opacity-70 hover:opacity-100">
                {tool}
              </button>
            ))}
          </div>

          {/* Mock Rich Text Editor Area */}
          <textarea
            placeholder="Tell your story... (Tip: You can use TipTap or another rich text editor here in the future)"
            className="w-full min-h-[50vh] text-xl font-serif leading-relaxed bg-transparent border-none outline-none resize-none placeholder-ink/30"
          />
        </div>
      </div>
    </main>
  );
}
