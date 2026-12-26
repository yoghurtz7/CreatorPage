import { creator } from "@/config/creator.config";
import { MailIcon } from "./Icons";

/**
 * Business / sponsorship contact section. Uses a plain mailto: link, so no
 * backend is required.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="overflow-hidden rounded-3xl border border-[var(--cp-border)] bg-[var(--cp-surface)] p-8 sm:p-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Work with me
          </h2>
          <p className="text-[var(--cp-muted)]">
            For sponsorships, collaborations, press or anything else business,
            email is the fastest way to reach me. I usually reply within two
            working days.
          </p>
          <a
            href={`mailto:${creator.businessEmail}`}
            className="cp-gradient mt-2 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--cp-accent-on)] shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cp-accent)]"
          >
            <MailIcon className="h-4 w-4" />
            {creator.businessEmail}
          </a>
          <p className="text-xs text-[var(--cp-muted)]">
            Please include the project type and a rough timeline so I can route
            it correctly.
          </p>
        </div>
      </div>
    </section>
  );
}
