import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pet-health-content-media.chewy.com",
      },
    ],
  },
};

export default nextConfig;
