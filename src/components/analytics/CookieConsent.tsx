"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_OPEN_EVENT, getConsent, setConsent } from "@/lib/analytics";

export default function CookieConsent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (getConsent() === null) setOpen(true);
    }, 0);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
    };
  }, []);

  if (!open || pathname?.startsWith("/admin")) return null;

  function choose(value: "granted" | "denied") {
    setConsent(value);
    setOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Nastavení cookies"
      className="fixed inset-x-3 bottom-3 z-[60] max-w-md border border-stone-200 bg-surface p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] max-lg:bottom-[4.75rem] lg:left-4 lg:right-auto lg:bottom-4"
    >
      <p className="font-sans text-[13px] leading-relaxed text-graphite-soft">
        Používáme cookies pro měření návštěvnosti.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-graphite px-7 py-2.5 font-sans text-xs uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent"
        >
          Přijmout
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border border-stone-300 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.08em] text-graphite transition-colors hover:border-graphite"
        >
          Odmítnout
        </button>
      </div>
    </div>
  );
}
