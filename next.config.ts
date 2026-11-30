import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/agenda", destination: "/agenda.html" },
      { source: "/informe", destination: "/informe.html" }];
  },
};

export default nextConfig;
