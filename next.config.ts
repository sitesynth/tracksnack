import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image on Fly.io.
  output: "standalone",
  async headers() {
    return [
      {
        // Static assets: images, fonts, icons — cache 1 year in browser + CDN
        source: "/:path*\\.(png|jpg|jpeg|webp|svg|ico|woff|woff2|ttf|otf)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Queue JSON: cache 60 s in CDN, stale-while-revalidate 10 min
        source: "/api/queue",
        headers: [
          { key: "Cache-Control", value: "public, s-maxage=60, stale-while-revalidate=600" },
        ],
      },
      {
        // DJ audio proxy: cache 7 days (intro files are immutable by id)
        source: "/api/dj-audio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
