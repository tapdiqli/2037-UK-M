import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/charted-brands", destination: "/casinos", permanent: true },
      { source: "/rating-instruments", destination: "/how-we-rate", permanent: true },
      { source: "/flight-rules", destination: "/safer-play", permanent: true },
      { source: "/the-crew", destination: "/about", permanent: true },
      { source: "/control-tower", destination: "/contact", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/deck-assets/:path*",
        destination:
          "https://qokbynptuwcxxogg.public.blob.vercel-storage.com/partners/:path*",
      },
    ];
  },
};

export default nextConfig;
