"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { RichEditor } from "@/components/editor/RichEditor";
import { saveDraft, submitForReview } from "./actions";

const CATEGORIES = ["Marketing", "Founders", "Admin", "Creators", "Productivity", "AI Guide"];

export default function WriteArticle() {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleSaveDraft = async () => {
    const form = document.getElementById("write-form") as HTMLFormElement;
    const contentInput = form?.querySelector<HTMLInputElement>("[name=content]");
    const categoryInput = form?.querySelector<HTMLInputElement>("[name=category]");
    if (contentInput) contentInput.value = content;
    if (categoryInput) categoryInput.value = category;
    form?.requestSubmit(form.querySelector<HTMLButtonElement>("[data-action=draft]") ?? undefined);
  };

  const handleSubmit = async () => {
    const form = document.getElementById("write-form") as HTMLFormElement;
    const contentInput = form?.querySelector<HTMLInputElement>("[name=content]");
    const categoryInput = form?.querySelector<HTMLInputElement>("[name=category]");
    if (contentInput) contentInput.value = content;
    if (categoryInput) categoryInput.value = category;
    form?.requestSubmit(form.querySelector<HTMLButtonElement>("[data-action=submit]") ?? undefined);
  };

  return (
    <main
      className="h-screen flex flex-col overflow-hidden"
      style={{ background: "var(--color-yellow, #fed35b)", color: "var(--color-ink, #1e1e1e)}" }}
    >
      {/* Top Bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-ink/10 bg-black/5">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
        >
          <ArrowRightIcon className="rotate-180" size="1em" />
          Dashboard
        </Link>

        <Link href="/" className="font-bold tracking-tight hover:opacity-70 transition-opacity text-xl"
          style={{ fontFamily: "var(--font-display)" }}>
          BLOPPY
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-5 py-2.5 text-sm font-semibold border-2 border-ink/30 rounded-full hover:border-ink/60 transition-colors"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2.5 text-sm font-semibold rounded-full transition-transform hover:scale-105 active:scale-95"
            style={{ backgroundColor: "#1e1e1e", color: "#ffffff" }}
          >
            Submit for Review
          </button>
        </div>
      </div>

      {/* Editor Area — scrollable inside */}
      <div className="flex-1 overflow-y-auto">
        <form
          id="write-form"
          className="flex flex-col px-6 md:px-12 lg:px-24 py-6 gap-4 max-w-5xl w-full mx-auto min-h-full"
        >
          {/* Title */}
          <input
            type="text"
            name="title"
            required
            placeholder="Article title..."
            className="flex-shrink-0 w-full text-3xl md:text-5xl font-semibold bg-transparent border-b-2 border-ink/10 pb-4 outline-none placeholder-ink/20 focus:border-ink transition-colors"
          />

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest opacity-40 mr-1">Category:</span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(category === cat ? "" : cat)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full border-2 transition-all duration-200 ${
                  category === cat
                    ? "border-ink bg-ink text-white"
                    : "border-ink/20 bg-white/40 hover:border-ink/50 hover:bg-white/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Hidden fields */}
          <input type="hidden" name="content" />
          <input type="hidden" name="category" value={category} />

          {/* Hidden submit buttons */}
          <button type="submit" formAction={saveDraft} data-action="draft" className="hidden" />
          <button type="submit" formAction={submitForReview} data-action="submit" className="hidden" />

          {/* Rich Editor */}
          <div className="bg-white/60 rounded-3xl p-6 md:p-8 flex-1 min-h-[calc(100vh-320px)]">
            <RichEditor onChange={setContent} />
          </div>
        </form>
      </div>
    </main>
  );
}
