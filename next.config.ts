import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static portfolio can deploy to Cloudflare Pages or GitHub Pages.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
