"use client";

import { useState } from "react";

/**
 * Cookie consent banner matching the original's bottom-right card.
 * Privacy-preserving default: "Decline" and "Accept all" both simply dismiss.
 */
export function CookieConsent() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-[1.5rem] right-[1.5rem] z-[60] w-[min(24rem,calc(100vw-3rem))] rounded-[1.25rem] bg-white p-[1.75rem] shadow-[0_1.5rem_3rem_rgba(0,0,0,0.18)]"
    >
      <h2 className="font-serif text-[1.4rem] leading-tight text-ink">We value your privacy</h2>
      <p className="mt-[0.75rem] text-[0.95rem] leading-snug text-ink/80">
        We and our partners use cookies and other technologies to improve your experience, measure
        performance, and tailor marketing.
      </p>
      <div className="mt-[1.25rem] flex gap-[0.75rem]">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="flex-1 rounded-full bg-hotpink px-[1rem] py-[0.7rem] text-[0.95rem] text-ink transition-transform hover:scale-[1.03]"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="flex-1 rounded-full border border-ink/30 px-[1rem] py-[0.7rem] text-[0.95rem] text-ink transition-colors hover:bg-ink/5"
        >
          Decline
        </button>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="mt-[0.75rem] w-full rounded-full border border-ink/30 px-[1rem] py-[0.7rem] text-[0.95rem] text-ink transition-colors hover:bg-ink/5"
      >
        Manage preferences
      </button>
    </div>
  );
}
