import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "blalbla.com" },
      { hostname: "ac.goit.global" },
    ],
  },
};

export default nextConfig;
