import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // Lets `next dev` serve other devices (e.g. a phone over Tailscale): DEV_ORIGINS=100.x.y.z,host
  allowedDevOrigins: process.env.DEV_ORIGINS?.split(",").filter(Boolean),
  async redirects() {
    return [
      // Snowbell was retired in November 2026.
      { source: "/snowbell", destination: "/projects", permanent: true },
      { source: "/projects/snowbell", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
