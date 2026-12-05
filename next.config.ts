import type { NextConfig } from "next";

// GitHub Pages serves the site from https://jambumoses.github.io/portfolio,
// so production builds need the /portfolio prefix; `next dev` runs at the root.
const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
