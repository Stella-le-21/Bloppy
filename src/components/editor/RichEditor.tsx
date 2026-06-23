"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { useRef, useCallback } from "react";

// ---- Icons ----
const Icon = ({ path, label }: { path: string; label: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-label={label} className="text-inherit">
    <path d={path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---- Toolbar Button ----
function ToolbarBtn({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold transition-all ${
        active
          ? "bg-ink text-white"
          : "text-ink/60 hover:bg-ink/10 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

// ---- Main Editor ----
interface RichEditorProps {
  onChange?: (html: string) => void;
  initialContent?: string;
}

export function RichEditor({ onChange, initialContent = "" }: RichEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false, allowBase64: true }),
      Youtube.configure({ controls: true, nocookie: true, modestBranding: true }),
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder: "Tell your story... Paste a YouTube link, upload images or import a file above." }),
    ],
    content: initialContent,
    onUpdate({ editor }) {
      onChange?.(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose prose-lg max-w-none min-h-[50vh] outline-none font-serif text-ink leading-relaxed focus:outline-none",
      },
    },
  });

  // ---- File Import ----
  const handleFileImport = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !editor) return;

      const ext = file.name.split(".").pop()?.toLowerCase();

      if (ext === "txt") {
        const text = await file.text();
        editor.commands.insertContent(text.replace(/\n/g, "<br />"));
      } else if (ext === "md") {
        const text = await file.text();
        // Basic markdown to HTML
        const html = text
          .replace(/^### (.+)$/gm, "<h3>$1</h3>")
          .replace(/^## (.+)$/gm, "<h2>$1</h2>")
          .replace(/^# (.+)$/gm, "<h1>$1</h1>")
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.+?)\*/g, "<em>$1</em>")
          .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
          .replace(/\n\n/g, "</p><p>")
          .replace(/\n/g, "<br />");
        editor.commands.setContent(`<p>${html}</p>`);
      } else if (ext === "docx" || ext === "doc") {
        const arrayBuffer = await file.arrayBuffer();
        const mammoth = await import("mammoth");
        const result = await mammoth.convertToHtml({ arrayBuffer });
        editor.commands.setContent(result.value);
      }

      // Reset file input
      e.target.value = "";
    },
    [editor]
  );

  // ---- Image Upload ----
  const handleImageUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !editor) return;

      // Upload via API route
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const { url, error } = await res.json();
        if (url) {
          editor.chain().focus().setImage({ src: url, alt: file.name }).run();
        } else {
          alert("Upload failed: " + (error || "Unknown error"));
        }
      } catch {
        alert("Upload failed. Please try again.");
      }

      e.target.value = "";
    },
    [editor]
  );

  // ---- YouTube Embed ----
  const handleYouTube = useCallback(() => {
    const url = prompt("Paste YouTube URL:");
    if (!url || !editor) return;
    editor.chain().focus().setYoutubeVideo({ src: url }).run();
  }, [editor]);

  // ---- Link Insert ----
  const handleLink = useCallback(() => {
    const url = prompt("Paste URL:");
    if (!url || !editor) return;
    if (editor.isActive("link")) {
      editor.chain().focus().unsetLink().run();
    } else {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="w-full">
      {/* ---- Toolbar ---- */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-2 border-ink/10 rounded-2xl mb-6 bg-black/5">
        {/* Text Formatting */}
        <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold">
          <strong>B</strong>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic">
          <em>I</em>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive("heading", { level: 1 })} title="Heading 1">
          H1
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Heading 2">
          H2
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Bullet List">
          <Icon label="List" path="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Numbered List">
          <Icon label="Numbered" path="M4 6h1v4M4 6l-1 1M5 10H3M9 6h10M9 12h10M9 18h10M4 18h1M4 18v-2M5 18l-1-1" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Blockquote">
          <Icon label="Quote" path="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive("code")} title="Inline Code">
          <Icon label="Code" path="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive("codeBlock")} title="Code Block">
          {"</>"}
        </ToolbarBtn>

        <div className="w-px h-6 bg-ink/20 mx-1" />

        {/* Link */}
        <ToolbarBtn onClick={handleLink} active={editor.isActive("link")} title="Insert Link">
          <Icon label="Link" path="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </ToolbarBtn>

        {/* Image Upload */}
        <ToolbarBtn onClick={() => imageInputRef.current?.click()} title="Upload Image">
          <Icon label="Image" path="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2z" />
        </ToolbarBtn>

        {/* YouTube Embed */}
        <ToolbarBtn onClick={handleYouTube} title="Embed YouTube Video">
          <Icon label="YouTube" path="22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
        </ToolbarBtn>

        <div className="w-px h-6 bg-ink/20 mx-1" />

        {/* Horizontal Rule */}
        <ToolbarBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Divider">
          <Icon label="Divider" path="M5 12h14" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().undo().run()} title="Undo">
          <Icon label="Undo" path="M3 7v6h6M3 13C5.41 7.93 11.28 5 17 5c2.85 0 5.52.84 7.77 2.3" />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().redo().run()} title="Redo">
          <Icon label="Redo" path="M21 7v6h-6M21 13c-2.41-5.07-8.28-8-14-8-2.85 0-5.52.84-7.77 2.3" />
        </ToolbarBtn>

        <div className="flex-1" />

        {/* File Import */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-1.5 text-sm font-semibold border-2 border-ink/20 rounded-full hover:border-ink/50 transition-colors"
        >
          <Icon label="Import" path="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          Import File
        </button>
      </div>

      {/* Hidden inputs */}
      <input ref={fileInputRef} type="file" accept=".txt,.md,.doc,.docx" className="hidden" onChange={handleFileImport} />
      <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

      {/* Editor Content */}
      <EditorContent editor={editor} className="w-full" />
    </div>
  );
}
