import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/agenda", destination: "/agenda.html" }];
  },
};

export default nextConfig;
