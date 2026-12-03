import type { NextConfig } from "next";

// GitHub Pages serves this project from /<repo-name>/. The deploy workflow
// sets PAGES_BASE_PATH; locally it is empty so the site runs at /.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
};

export default nextConfig;
