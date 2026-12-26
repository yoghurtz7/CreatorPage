import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { creator } from "@/config/creator.config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(creator.meta.url),
  title: {
    default: creator.meta.title,
    template: `%s | ${creator.meta.siteName}`,
  },
  description: creator.meta.description,
  alternates: {
    canonical: creator.meta.url,
  },
  openGraph: {
    type: "website",
    locale: creator.meta.locale,
    url: creator.meta.url,
    siteName: creator.meta.siteName,
    title: creator.meta.title,
    description: creator.meta.description,
    images: [
      {
        url: creator.avatar,
        width: 512,
        height: 512,
        alt: creator.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: creator.meta.title,
    description: creator.meta.description,
    images: [creator.avatar],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: creator.colors.background,
};

/**
 * Brand colors are exposed as CSS variables so every component can use them
 * (via Tailwind's arbitrary `bg-[var(--cp-bg)]` syntax) while still being
 * overridable from the single source in `creator.config.ts`.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  const c = creator.colors;
  const cssVars = {
    "--cp-bg": c.background,
    "--cp-surface": c.surface,
    "--cp-surface-alt": c.surfaceAlt,
    "--cp-text": c.text,
    "--cp-muted": c.muted,
    "--cp-accent": c.accent,
    "--cp-accent-2": c.accent2,
    "--cp-accent-on": c.accentOn,
    "--cp-border": c.border,
  };

  return (
    <html
      lang={creator.meta.locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={cssVars as React.CSSProperties}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
