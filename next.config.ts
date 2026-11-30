import type { NextConfig } from "next";

const legacyPrefixes = [
  "/start",
  "/subjects",
  "/ages",
  "/books",
  "/learn",
  "/about",
  "/method",
  "/parents",
  "/hermes",
  "/library",
  "/progress",
  "/support",
  "/demos",
  "/evals",
  "/bonaventure",
  "/clare-of-assisi",
  "/therese-of-lisieux",
  "/downloads",
  "/audio",
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return legacyPrefixes.flatMap((prefix) => [
      { source: prefix, destination: "/", permanent: true },
      { source: `${prefix}/:path*`, destination: "/", permanent: true },
    ]);
  },
};

export default nextConfig;
