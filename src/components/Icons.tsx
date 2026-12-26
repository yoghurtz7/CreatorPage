import type { ReactNode } from "react";
import type { SocialNetwork } from "@/config/creator.config";

/**
 * Minimal, dependency-free social icons.
 * Each icon is drawn on a 24x24 grid and inherits `currentColor`, so it
 * takes the color of whatever text color you set on the parent. Icons are
 * decorative (aria-hidden) — the surrounding link provides the accessible
 * label.
 */
const ICONS: Record<SocialNetwork, ReactNode> = {
  youtube: (
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
  ),
  tiktok: (
    <path d="M12.53 0c.7 0 1.38.06 2.05.18v6.42h-3.2c-.13 1.75-.7 3.36-1.64 4.82-.93 1.46-2.15 2.7-3.63 3.73a8.35 8.35 0 0 1-4.1 1.27v-3.3c1.4.03 2.63-.42 3.67-1.34.95-.83 1.42-1.86 1.42-3.1V.94C6.16.32 9.32 0 12.53 0zM18.45 6.42v3.3c-1.32-.03-2.5.54-3.53 1.6a3.9 3.9 0 0 0-1.1 2.79v3.3c1.4.03 2.63-.42 3.67-1.34.95-.83 1.42-1.86 1.42-3.1V6.42z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.3" cy="6.7" r="1.2" />
    </>
  ),
  x: (
    <path d="M18.9 2H22l-7 8.1L23.5 22H16l-5-6.7L4.5 22H1.4l7.5-8.9L.5 2H8l4.5 6.2L18.9 2zm-1.2 18h1.7L6.6 3.8H4.8L17.7 20z" />
  ),
  facebook: (
    <path d="M24 12.1C24 5.5 18.6 0 12 0S0 5.5 0 12.1c0 6 3.9 11 9 12v-8.4H6.3V12H9V9.4c0-2.7 1.6-4.2 4-4.2 1.2 0 2.5.2 2.5.2v2.8h-1.4c-1.4 0-1.9.9-1.9 1.8V12h3l-.5 3.7H14v8.4c5.1-1 9-6 9-12z" />
  ),
  twitch: (
    <path d="M3.8 0 0 3.8v16.4h6.1v4.1L10.2 20h4.1l8-8V0H3.8zm18 11.3-3.8 3.8h-5.3l-2.7 2.7v-2.7H6.5V3.8H20v7.5zM14.5 5.5v5.3h2.6V5.5h-2.6zm-5.3 0v5.3h2.6V5.5H9.2z" />
  ),
  linkedin: (
    <path d="M20.4 3H3.6C2.7 3 2 3.7 2 4.6v15.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V4.6C22 3.7 21.3 3 20.4 3zM8.1 18.2H5.4V9.5h2.7v8.7zM6.8 8.4c-.9 0-1.6-.7-1.6-1.6s.7-1.6 1.6-1.6S8.4 5.9 8.4 6.8 7.7 8.4 6.8 8.4zM18.6 18.2h-2.7v-4.2c0-1-.4-2-1.4-2-.8 0-1.3.5-1.5 1-.1.2-.1.4-.1.7v4.5h-2.7V9.5h2.7v1.2c.4-.6 1.1-1.4 2.6-1.4 1.9 0 3.3 1.2 3.3 3.7v4.9h-.1z" />
  ),
  discord: (
    <path d="M20.3 4.5A19.8 19.8 0 0 0 15.4 2.9c-.2.4-.5.9-.6 1.3a18.4 18.4 0 0 0-5.5 0c-.2-.4-.4-.9-.6-1.3-1.7.4-3.3 1.2-4.7 2.3C.8 9.2-.4 13.9.2 18.4a19.9 19.9 0 0 0 6 3c.5-.6.9-1.3 1.2-2a16.4 16.4 0 0 1-2.5-1.2c.2-.2.4-.3.6-.5 4.8 2.2 10.1 2.2 14.9 0 .2.2.4.3.6.5-.8.5-1.6.9-2.5 1.2.3.7.8 1.4 1.2 2a19.9 19.9 0 0 0 6-3c.8-5.3-.7-9.9-4.4-14zm-11.1 9.7c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2.1 1 2.1 2.2-.9 2.2-2.1 2.2zm7.1 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2.1 1 2.1 2.2-.9 2.2-2.1 2.2z" />
  ),
  website: (
    <path d="M12 1a11 11 0 0 0-4 21c.6.1 1.2.1 1.8.1l-.5-2.4c-.4-.1-.8-.2-1.2-.4A9 9 0 1 1 21 12a9 9 0 0 1-5 8.1c-.4.2-.8.3-1.2.4l-.5 2.4c.6 0 1.2 0 1.8-.1A11 11 0 0 0 12 1zm0 2a9 9 0 0 1 5.2 16.2A9 9 0 0 1 12 13zm-4 0a9 9 0 0 1 4-1.8V4a9 9 0 1 1-8 8c0-.5.1-1 .1-1.5A9 9 0 0 1 8 3zM12 5.5V8l2.2 2.2L13 11.6a4.4 4.4 0 0 0-2-1.1L10.8 8V5.5z" />
  ),
};

export function SocialIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: SocialNetwork;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {ICONS[icon] ?? ICONS.website}
    </svg>
  );
}

export function PlayIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
