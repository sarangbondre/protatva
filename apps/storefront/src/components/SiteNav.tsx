"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "/our-story", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

/**
 * The header. On a wide screen the two pages sit inline; on a phone they move
 * into a panel behind a menu button, because the bar has to hold the mark, the
 * one call to action and still leave a thumb somewhere to land.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // A tapped link navigates without unmounting the header, so the panel would
  // otherwise stay open over the page it just took you to.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-bark/[0.07] bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <Link href="/" aria-label="Protatva, home">
          <Logo className="h-11 w-auto sm:h-14" />
        </Link>

        <div className="flex items-center gap-5 text-sm sm:gap-6">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden text-stone transition hover:text-bark sm:inline"
            >
              {l.label}
            </Link>
          ))}

          <a
            href="/#waitlist"
            className="whitespace-nowrap rounded-full bg-bark px-3.5 py-2 text-[0.7rem] font-semibold tracking-wide text-paper transition hover:bg-moss sm:px-4 sm:text-xs"
          >
            Join the waitlist
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-1.5 grid h-10 w-10 shrink-0 place-items-center rounded-full text-bark transition hover:bg-bark/5 sm:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              {open ? (
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Panel rather than a full-screen overlay: two links do not need to take
          the whole page, and the mark stays visible above it. */}
      <div
        id="site-menu"
        hidden={!open}
        className="border-t border-bark/[0.07] bg-paper sm:hidden"
      >
        <div className="mx-auto max-w-6xl px-5 py-2">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block border-b border-bark/[0.07] py-3.5 font-display text-lg text-bark last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
