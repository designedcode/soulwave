import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  async redirects() {
    return [
      { source: "/dream-interpretation", destination: "/dreams", permanent: true },
      { source: "/lucky-color", destination: "/daily-color", permanent: true },
      { source: "/lucky-number", destination: "/daily-number", permanent: true },
      { source: "/find-psychic", destination: "/find-reader", permanent: true },
    ];
  },
};

export default nextConfig;
