import Image from "next/image";
import { creator } from "@/config/creator.config";

/**
 * The "About" section. Paragraphs come from `creator.about`.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[var(--cp-border)] bg-[var(--cp-surface)]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[auto_1fr] md:gap-12 md:py-20">
        <Image
          src={creator.avatar}
          alt={`Portrait of ${creator.name}`}
          width={120}
          height={120}
          loading="lazy"
          className="h-28 w-28 rounded-2xl object-cover ring-1 ring-[var(--cp-border)] md:h-36 md:w-36"
        />
        <div>
          <h2
            id="about-heading"
            className="mb-5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            About
          </h2>
          <div className="space-y-4 text-[var(--cp-muted)] leading-relaxed">
            {creator.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
