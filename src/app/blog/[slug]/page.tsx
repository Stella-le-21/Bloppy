import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function BlogPostDetail({ params }: { params: { slug: string } }) {
  // In a real app, we would fetch post data using params.slug from Supabase
  
  return (
    <main className="min-h-screen bg-white pt-32 pb-24 px-6 md:px-10 lg:px-16" style={{ background: "var(--color-white, #ffffff)", color: "var(--color-ink, #1e1e1e)" }}>
      <article className="max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity mb-12">
          <ArrowRightIcon className="rotate-180" size="1em" />
          Back to Journal
        </Link>

        <div className="flex items-center gap-4 text-sm font-semibold opacity-60 mb-6 uppercase tracking-widest">
          <span>Marketing</span>
          <span>•</span>
          <span>Oct 12, 2026</span>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-8">
          The Ultimate ChatGPT Guide for Marketers
        </h1>

        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-full bg-pink flex items-center justify-center font-bold text-lg">
            H
          </div>
          <div>
            <div className="font-semibold text-lg">Hanne</div>
            <div className="text-sm font-serif opacity-70">Editor at Bloppy</div>
          </div>
        </div>

        <div className="w-full aspect-video rounded-3xl overflow-hidden mb-16 bg-black/5">
          <img
            src="/images/article-messaging.jpg"
            alt="Article hero"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mock Rich Text Content */}
        <div className="prose prose-lg md:prose-xl font-serif text-ink opacity-90 max-w-none">
          <p className="lead text-2xl mb-8">
            Stop staring at a blank screen. Learn how to generate an entire month of social media content in 15 minutes without sounding like a robot.
          </p>
          
          <h2 className="font-sans text-3xl font-semibold mt-12 mb-6">The Blank Canvas Paralysis</h2>
          <p className="mb-6">
            We've all been there. It's 4 PM on a Friday, your boss needs the LinkedIn content calendar for next week, and your brain is completely empty. You open ChatGPT, stare at the blinking cursor, and type: "Write a LinkedIn post about our new product."
          </p>
          <p className="mb-6">
            The result? A cringe-worthy, emoji-filled block of text that starts with "🚀 Exciting News!" and sounds exactly like an AI wrote it.
          </p>

          <div className="bg-lavender/30 p-8 rounded-2xl my-10 font-sans border border-ink/10">
            <h3 className="text-xl font-semibold mb-4">The Magic Formula</h3>
            <p className="mb-4">Instead of a vague command, use this exact prompt template:</p>
            <code className="block bg-white p-6 rounded-xl text-sm leading-relaxed whitespace-pre-wrap font-mono">
              "Act as a senior B2B copywriter. I am going to give you some raw, messy bullet points about our new product launch.\n\nYour task is to turn these bullet points into 3 different LinkedIn posts. \n\nTone: Professional but conversational, no corporate jargon, maximum 1 emoji per post.\n\nHere are the bullet points: [INSERT YOUR MESSY THOUGHTS]"
            </code>
          </div>

          <h2 className="font-sans text-3xl font-semibold mt-12 mb-6">Why this works</h2>
          <ul className="list-disc pl-6 mb-6 space-y-3">
            <li><strong>You gave it a role:</strong> "Senior B2B copywriter" tells the AI to stop sounding like a generic chatbot.</li>
            <li><strong>You set boundaries:</strong> Banning corporate jargon and limiting emojis prevents the classic "AI voice."</li>
            <li><strong>You provided the raw materials:</strong> AI is terrible at inventing facts, but it's incredible at formatting your messy human thoughts.</li>
          </ul>

          <p className="mb-6">
            Try it today. Just dump your unedited thoughts into the bracketed section and watch the magic happen.
          </p>
        </div>
      </article>
    </main>
  );
}
