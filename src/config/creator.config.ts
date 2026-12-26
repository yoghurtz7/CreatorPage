/**
 * creator.config.ts
 * -----------------
 * This is the ONLY file most creators need to edit.
 *
 * Everything about the site — who you are, your links, your videos,
 * your colors and your SEO metadata — lives in the `creator` object
 * below. Change the values and the whole site updates. You do not
 * need to touch any component.
 *
 * See the README for full details on each field.
 */

/** A social network the site knows how to draw an icon for. */
export type SocialNetwork =
  | "youtube"
  | "tiktok"
  | "instagram"
  | "x"
  | "facebook"
  | "twitch"
  | "linkedin"
  | "discord"
  | "website";

export interface SocialLink {
  /** The label shown to screen readers, e.g. "YouTube". */
  label: string;
  /** Full URL, e.g. "https://youtube.com/@yourchannel". */
  url: string;
  /** Which icon to draw. One of `SocialNetwork`. */
  icon: SocialNetwork;
}

export interface Video {
  /** The YouTube video ID — the part after `watch?v=`. */
  id: string;
  /** Shown under the thumbnail. */
  title: string;
  /** Human-readable date, e.g. "Dec 12, 2026". */
  publishedAt: string;
  /** Optional, e.g. "12:45". Hidden if left out. */
  duration?: string;
  /**
   * Optional custom thumbnail URL. When omitted, the card falls back to
   * the YouTube thumbnail for `id`, and to a styled placeholder if that
   * cannot load.
   */
  thumbnail?: string;
}

/** The colors the site uses. Plain hex (or `rgba(...)`) strings. */
export interface ThemeColors {
  /** Page background. */
  background: string;
  /** Card / panel background. */
  surface: string;
  /** Slightly lighter panel background (hover states, nested cards). */
  surfaceAlt: string;
  /** Primary text. */
  text: string;
  /** Secondary / muted text. */
  muted: string;
  /** Brand accent — buttons, highlights. */
  accent: string;
  /** Secondary accent used with `accent` for gradients. */
  accent2: string;
  /** Text color that sits ON the accent. */
  accentOn: string;
  /** Hairline border color. */
  border: string;
}

export interface CreatorMeta {
  /** <title> and the default social share title. */
  title: string;
  /** Meta description and default social share description. */
  description: string;
  /** Shown in the Open Graph `site_name`. */
  siteName: string;
  /** BCP-47 locale, e.g. "en". */
  locale: string;
  /** Canonical site URL, e.g. "https://yourname.com". No trailing slash. */
  url: string;
}

export interface CreatorConfig {
  /** Display name, e.g. "Jordan Reyes". */
  name: string;
  /** Handle or wordmark shown in the header, e.g. "jordanbuilds". */
  handle: string;
  /** The year shown in the footer's copyright line. */
  copyrightYear: number;
  /** Profile image URL (remote URL or a `/public` path). */
  avatar: string;
  /** One-line hook under the name in the hero. */
  tagline: string;
  /** Short paragraph about what you make. */
  description: string;
  /** Longer bio. Each array item becomes its own paragraph. */
  about: string[];
  /** Business / sponsorship email. */
  businessEmail: string;
  /** Your channel URL, used for the primary "Watch" button. */
  channelUrl: string;
  /** Social icons + links shown in the hero and footer. */
  socials: SocialLink[];
  /** A few of your most recent videos. */
  videos: Video[];
  /** Website colors. */
  colors: ThemeColors;
  /** SEO + social share metadata. */
  meta: CreatorMeta;
}

export const creator: CreatorConfig = {
  name: "Jordan Reyes",
  handle: "jordanbuilds",
  copyrightYear: 2026,
  avatar: "https://picsum.photos/seed/creatorpage-avatar/512/512",
  tagline: "Building calmer, more focused tech setups for busy people.",
  description:
    "Weekly videos on workspaces, gear and the habits that make them actually get used. No hype, no 40-minute intros — just the parts of a setup that earn their desk space.",
  about: [
    "I started making videos about my desk the same week I finally paid off a student loan and needed something to do with the free hours. Two hundred uploads later, the channel is about one thing: setups that help you focus instead of just looking good on camera.",
    "Every project starts with a question I genuinely have — how do I keep a workspace fast, quiet and out of the way of real work? I test things for a few weeks before I talk about them, so if it ends up in a video, it's because I'd still be using it.",
  ],
  businessEmail: "hello@jordanbuilds.example",
  channelUrl: "https://youtube.com/@jordanbuilds",
  socials: [
    { label: "YouTube", url: "https://youtube.com/@jordanbuilds", icon: "youtube" },
    { label: "TikTok", url: "https://tiktok.com/@jordanbuilds", icon: "tiktok" },
    { label: "Instagram", url: "https://instagram.com/jordanbuilds", icon: "instagram" },
    { label: "X", url: "https://x.com/jordanbuilds", icon: "x" },
  ],
  // Example videos — replace `id` with your real YouTube video IDs (the part
  // after `watch?v=`) and `thumbnail` with your own thumbnail URL if you
  // like. The IDs below are placeholders and the thumbnails are free
  // picsum.photos images, so nothing here is real content.
  videos: [
    {
      id: "abcdefghijklmnop",
      title: "My complete desk setup in 2026 — what I kept and what I cut",
      publishedAt: "Dec 14, 2026",
      duration: "14:32",
      thumbnail: "https://picsum.photos/seed/creatorpage-v1/1280/720",
    },
    {
      id: "abcdefghijklmnop",
      title: "The 5 accessories that actually improve focus",
      publishedAt: "Dec 07, 2026",
      duration: "11:08",
      thumbnail: "https://picsum.photos/seed/creatorpage-v2/1280/720",
    },
    {
      id: "abcdefghijklmnop",
      title: "Rebuilding my audio corner so it fits in 40cm",
      publishedAt: "Nov 30, 2026",
      duration: "16:41",
      thumbnail: "https://picsum.photos/seed/creatorpage-v3/1280/720",
    },
  ],
  colors: {
    background: "#0a0a0f",
    surface: "#14141d",
    surfaceAlt: "#1d1d2a",
    text: "#f4f4f7",
    muted: "#9aa2b4",
    accent: "#a855f7",
    accent2: "#4f46e5",
    accentOn: "#ffffff",
    border: "rgba(255, 255, 255, 0.08)",
  },
  meta: {
    title: "Jordan Reyes — Setups, gear and the habits that use them",
    description:
      "Official site for Jordan Reyes. Latest videos on calm, focused workspaces, plus the quickest way to reach me for business.",
    siteName: "jordanbuilds",
    locale: "en",
    url: "https://jordanbuilds.example",
  },
};
