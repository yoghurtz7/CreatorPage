import Image from "next/image";
import { creator } from "@/config/creator.config";
import { ArrowRightIcon, PlayIcon, SocialIcon } from "./Icons";

/**
 * Top-of-page intro: avatar, name, hook, CTA buttons and social icons.
 */
export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--cp-border)]"
    >
      {/* Soft accent glow, purely decorative */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, var(--cp-accent), transparent)",
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-16 text-center sm:px-6 md:py-24">
        <Image
          src={creator.avatar}
          alt={`Portrait of ${creator.name}`}
          width={160}
          height={160}
          priority
          className="rounded-full ring-4 ring-[var(--cp-border)]"
        />

        <div className="flex flex-col items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {creator.name}
          </h1>
          <p className="max-w-xl text-lg text-[var(--cp-muted)]">
            {creator.tagline}
          </p>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-[var(--cp-muted)]">
          {creator.description}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={creator.channelUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="cp-gradient inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--cp-accent-on)] shadow-lg transition-transform hover:scale-[1.03]"
          >
            <PlayIcon className="h-4 w-4" />
            Watch on YouTube
          </a>
          <a
            href="#latest"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cp-border)] bg-[var(--cp-surface)] px-6 py-3 text-sm font-semibold text-[var(--cp-text)] transition-colors hover:bg-[var(--cp-surface-alt)]"
          >
            See the latest
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <ul className="flex items-center gap-4" aria-label="Social media">
          {creator.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${s.label} (opens in a new tab)`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cp-border)] bg-[var(--cp-surface)] text-[var(--cp-muted)] transition-colors hover:text-[var(--cp-text)] hover:border-[var(--cp-accent)]"
              >
                <SocialIcon icon={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
