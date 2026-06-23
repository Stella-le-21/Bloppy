import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { saveDraft, submitForReview } from "./actions";

export default function WriteArticle() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-yellow, #fed35b)", color: "var(--color-ink, #1e1e1e)" }}>
      <div className="max-w-5xl mx-auto">
        <form className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
              <ArrowRightIcon className="rotate-180" size="1em" />
              Back to Dashboard
            </Link>
            <div className="flex gap-3">
              <button 
                formAction={saveDraft}
                className="px-6 py-3 border-2 border-ink rounded-full font-semibold hover:bg-ink/5 transition-colors"
              >
                Save Draft
              </button>
              <button 
                formAction={submitForReview}
                className="px-6 py-3 bg-ink text-white rounded-full font-semibold transition-transform hover:scale-105 active:scale-95" 
                style={{ backgroundColor: "var(--color-ink, #1e1e1e)", color: "var(--color-white, #ffffff)" }}
              >
                Submit for Review
              </button>
            </div>
          </div>

          <div className="w-full">
            {/* Title Input */}
            <input
              type="text"
              name="title"
              required
              placeholder="Give your article a catchy title..."
              className="w-full text-4xl md:text-6xl font-semibold bg-transparent border-b-2 border-ink/10 pb-6 outline-none placeholder-ink/20 focus:border-ink transition-colors mb-8"
            />

            {/* Mock Formatting Toolbar */}
            <div className="flex flex-wrap items-center gap-2 p-2 border-2 border-ink/10 rounded-xl mb-6 bg-black/5">
              {['B', 'I', 'U', 'H1', 'H2', 'Quote', 'List', 'Link', 'Image'].map((tool) => (
                <button type="button" key={tool} className="px-3 py-1 text-sm font-semibold hover:bg-white rounded-md transition-colors opacity-70 hover:opacity-100">
                  {tool}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <textarea
              name="content"
              required
              placeholder="Tell your story here... (Tip: Just write naturally, don't worry about formatting yet)"
              className="w-full min-h-[50vh] text-xl font-serif leading-relaxed bg-transparent border-none outline-none resize-none placeholder-ink/30"
            />
          </div>
        </form>
      </div>
    </main>
  );
}
