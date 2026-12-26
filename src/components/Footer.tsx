import { creator } from "@/config/creator.config";
import { SocialIcon } from "./Icons";

/**
 * Site footer: brand, social links and a small print.
 */
export default function Footer() {
  const year = creator.copyrightYear;

  return (
    <footer className="border-t border-[var(--cp-border)] bg-[var(--cp-surface)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a href="#main" className="font-semibold text-[var(--cp-text)]">
            {creator.name}
          </a>
          <p className="text-xs text-[var(--cp-muted)]">
            © {year} {creator.meta.siteName}. Built with CreatorPage.
          </p>
        </div>

        <ul className="flex items-center gap-3" aria-label="Social media">
          {creator.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${s.label} (opens in a new tab)`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--cp-muted)] transition-colors hover:text-[var(--cp-text)] hover:bg-[var(--cp-surface-alt)]"
              >
                <SocialIcon icon={s.icon} className="h-4.5 w-4.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
