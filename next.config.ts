import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow the two remote image hosts the template ships with:
   *   - picsum.photos → free placeholder photos (the default avatar)
   *   - i.ytimg.com   → YouTube video thumbnails
   * If you point `creator.avatar` or a `video.thumbnail` at another host,
   * add it here. */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos", pathname: "/seed/**" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
