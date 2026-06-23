'use client';

import { ArrowRightIcon } from '@/components/icons';
import { useReveal } from '@/hooks/useReveal';

export function Footer() {
  const ref = useReveal();

  return (
    <footer
      ref={ref}
      className="bg-pink px-6 py-16 sm:px-6 sm:py-20 lg:px-24 lg:py-32"
    >
      {/* CTA Cards Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6">
        {/* Card A: Dark Ink */}
        <div className="flex flex-col justify-between rounded-[1.5rem] bg-ink p-10 sm:min-h-[22rem] lg:p-10">
          <div>
            <h3 className="text-2xl font-semibold leading-tight text-white sm:text-2xl">
              You feel it too?
            </h3>
            <p className="mt-3 font-serif text-2xl italic leading-tight text-white sm:text-2xl">
              Let's talk, no strings attached
            </p>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 border-b-2 border-white pb-1 text-2.5xl font-semibold text-white transition-all duration-300 hover:gap-3 sm:text-2.5xl"
          >
            Send Request
            <ArrowRightIcon className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Card B: Lavender */}
        <div className="flex flex-col justify-between rounded-[1.5rem] bg-lavender p-10 sm:min-h-[22rem] lg:p-10">
          <div>
            <h3 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-2xl">
              Free 5-day AI Email Course
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink">
              Learn the absolute basics of ChatGPT, Claude, and Midjourney to save 5 hours this week.
            </p>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-2.5xl font-semibold text-ink transition-all duration-300 hover:gap-3 sm:text-2.5xl"
          >
            Start Learning
            <ArrowRightIcon className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Footer Navigation */}
      <nav className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        {/* Explore */}
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink opacity-55">
            Explore
          </div>
          <ul className="space-y-2">
            {['Work', 'About', 'Services', 'Blog'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-2xl font-normal text-ink transition-opacity hover:opacity-60 lg:text-2xl"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Stalk Us */}
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink opacity-55">
            Stalk Us
          </div>
          <ul className="space-y-2">
            {['LinkedIn', 'Instagram'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-2xl font-normal text-ink transition-opacity hover:opacity-60 lg:text-2xl"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Say Hello */}
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink opacity-55">
            Say Hello
          </div>
          <a
            href="mailto:hello@bloppy.com"
            className="inline-block border-b-2 border-ink text-2xl font-normal text-ink transition-opacity hover:opacity-60 lg:text-2xl"
          >
            hello@bloppy.com
          </a>
        </div>

        {/* Write for Us */}
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink opacity-55">
            Write for Us?
          </div>
          <a
            href="mailto:write@bloppy.com"
            className="inline-block border-b-2 border-ink text-2xl font-normal text-ink transition-opacity hover:opacity-60 lg:text-2xl"
          >
            write@bloppy.com
          </a>
        </div>
      </nav>

      {/* Giant Wordmark */}
      <div className="mt-20 overflow-x-hidden lg:mt-20">
        <h2 className="font-serif text-6xl font-bold leading-tight tracking-tighter text-ink sm:text-8xl lg:text-[12rem]">
          BLOPPY
        </h2>
      </div>

      {/* Legal Row */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-base opacity-70 sm:mt-12 lg:gap-8">
        <span className="text-ink">© Bloppy Inc.</span>
        <span className="text-ink">San Francisco, CA / Remote</span>
        <div className="flex gap-4 text-ink">
          <a href="#" className="transition-opacity hover:opacity-50">
            IMPRINT
          </a>
          <span>|</span>
          <a href="#" className="transition-opacity hover:opacity-50">
            PRIVACY
          </a>
          <span>|</span>
          <a href="#" className="transition-opacity hover:opacity-50">
            PRESS
          </a>
        </div>
      </div>
    </footer>
  );
}
