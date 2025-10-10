import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "ftp.goit.study" },
      { hostname: "ac.goit.global" },
    ],
  },
};

export default nextConfig;
