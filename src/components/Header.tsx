import { SmileyIcon, DotsIcon } from "@/components/icons";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-5 flex items-center justify-between backdrop-blur-md bg-white/30 border-b border-white/20 transition-all">
      {/* LEFT GROUP */}
      <div className="flex items-center gap-2">
        {/* Let's work button */}
        <button
          type="button"
          className="hidden md:inline-flex px-4 py-2 bg-white text-ink rounded-full font-sans text-base font-400 cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
        >
          Let's work
        </button>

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
        <h1
          className="font-serif text-lg md:text-2xl font-bold tracking-tight text-ink whitespace-nowrap"
          style={{ letterSpacing: "-0.01em" }}
        >
          BLOPPY
        </h1>
      </div>

      {/* RIGHT GROUP */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Menu button */}
        <button
          type="button"
          className="hidden md:inline-flex px-4 py-2 bg-white text-ink rounded-full font-sans text-base font-400 cursor-pointer transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
        >
          Menu
        </button>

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
