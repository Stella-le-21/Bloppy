import { SmileyIcon, DotsIcon } from "@/components/icons";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export async function Header() {
  const { userId } = await auth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-5 flex items-center justify-between backdrop-blur-md bg-white/30 border-b border-white/20 transition-all">
      {/* LEFT GROUP */}
      <div className="flex items-center gap-2">
        {/* Blog Link */}
        <Link
          href="/blog"
          className="hidden md:inline-flex px-4 py-2 bg-white text-ink rounded-full font-sans text-base font-semibold cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
        >
          Read Blog
        </Link>

        {/* Smiley icon button */}
        <button
          type="button"
          className="flex items-center justify-center w-9 h-9 bg-white rounded-full cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95 flex-shrink-0"
          aria-label="Smiley"
        >
          <SmileyIcon size="1.1em" className="text-ink" />
        </button>
      </div>

      {/* CENTER - Wordmark (absolute centered) */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <Link href="/">
          <h1
            className="text-lg md:text-2xl font-bold tracking-tight text-ink whitespace-nowrap hover:opacity-70 transition-opacity"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}
          >
            BLOPPY
          </h1>
        </Link>
      </div>

      {/* RIGHT GROUP */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Auth Link */}
        {userId ? (
          <>
            <Link
              href="/dashboard"
              className="hidden md:inline-flex px-4 py-2 bg-white text-ink rounded-full font-sans text-base font-semibold cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
            >
              Dashboard
            </Link>
            <div className="flex items-center justify-center bg-white rounded-full flex-shrink-0" style={{ padding: '0.2rem' }}>
              <UserButton afterSignOutUrl="/" />
            </div>
          </>
        ) : (
          <Link
            href="/login"
            className="hidden md:inline-flex px-4 py-2 bg-white text-ink rounded-full font-sans text-base font-semibold cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
          >
            Sign In
          </Link>
        )}

        {/* Dots icon button */}
        <button
          type="button"
          className="flex items-center justify-center w-9 h-9 bg-white rounded-full cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95 flex-shrink-0"
          aria-label="Menu"
        >
          <DotsIcon size="1.1em" className="text-ink" />
        </button>
      </div>
    </header>
  );
}
