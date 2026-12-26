import { creator } from "@/config/creator.config";
import VideoCard from "./VideoCard";

/**
 * "Latest videos" grid. Renders whatever is in `creator.videos`.
 */
export default function Videos() {
  if (creator.videos.length === 0) return null;

  return (
    <section
      id="latest"
      aria-labelledby="latest-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2
          id="latest-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Latest videos
        </h2>
        <a
          href={creator.channelUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sm font-medium text-[var(--cp-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cp-accent)]"
        >
          View all on YouTube
        </a>
      </div>

      <ul
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        role="list"
      >
        {creator.videos.map((v, i) => (
          <VideoCard key={`${v.id}-${i}`} video={v} />
        ))}
      </ul>
    </section>
  );
}
