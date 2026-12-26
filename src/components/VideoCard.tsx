"use client";

import { useState } from "react";
import Image from "next/image";
import type { Video } from "@/config/creator.config";
import { PlayIcon } from "./Icons";

/**
 * A single video tile. Uses the YouTube thumbnail by default and falls back
 * to a styled placeholder if the image fails to load.
 */
export default function VideoCard({ video }: { video: Video }) {
  const [failed, setFailed] = useState(false);
  const thumb =
    video.thumbnail ??
    `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <li>
      <a
        href={watchUrl}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Watch: ${video.title} (opens in a new tab)`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--cp-border)] bg-[var(--cp-surface)] transition-colors hover:border-[var(--cp-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-accent)]"
      >
        <div className="relative aspect-video overflow-hidden bg-[var(--cp-surface-alt)]">
          {failed ? (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--cp-accent), var(--cp-accent-2))",
              }}
            >
              <PlayIcon className="h-12 w-12 text-[var(--cp-accent-on)]/90" />
            </div>
          ) : (
            <Image
              src={thumb}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setFailed(true)}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          {video.duration ? (
            <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-0.5 text-xs font-medium tabular-nums text-white">
              {video.duration}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-1 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--cp-muted)]">
            {video.publishedAt}
          </p>
          <h3 className="line-clamp-2 font-semibold leading-snug text-[var(--cp-text)]">
            {video.title}
          </h3>
        </div>
      </a>
    </li>
  );
}
