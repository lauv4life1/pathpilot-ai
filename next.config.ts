import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/pathpilot-ai",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
