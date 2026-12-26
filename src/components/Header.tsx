"use client";

import { useEffect, useState } from "react";
import { creator } from "@/config/creator.config";
import { MenuIcon } from "./Icons";

const LINKS = [
  { href: "#latest", label: "Latest" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/**
 * Sticky, accessible navigation. On mobile it collapses into a button
 * that toggles a menu; the button exposes `aria-expanded` and the panel is
 * hidden from the tree when closed.
 */
export default function Header({ handle }: { handle: string }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on large screens in case the user resizes up.
  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 640px)").matches) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cp-border)] bg-[var(--cp-bg)]/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#main"
          className="group flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="cp-gradient flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-[var(--cp-accent-on)]">
            {handle.slice(0, 1).toUpperCase()}
          </span>
          <span className="text-[var(--cp-text)]">{handle}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 text-sm font-medium text-[var(--cp-muted)] sm:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-[var(--cp-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cp-accent)]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={creator.channelUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="cp-gradient inline-flex items-center rounded-full px-4 py-2 text-[var(--cp-accent-on)] shadow-sm transition-transform hover:scale-[1.03]"
            >
              Subscribe
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[var(--cp-text)] sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <MenuIcon open={open} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-[var(--cp-border)] bg-[var(--cp-surface)] px-4 py-3 sm:hidden"
      >
        <ul className="flex flex-col gap-1 text-sm font-medium">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[var(--cp-text)] hover:bg-[var(--cp-surface-alt)]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={creator.channelUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="cp-gradient mt-1 block rounded-lg px-3 py-2.5 text-center text-[var(--cp-accent-on)]"
            >
              Subscribe on YouTube
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
