import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML, CSS and assets to `out/`, served by GitHub Pages.
// `trailingSlash` emits `privacy/index.html`, so `/privacy` (the URL the app opens) resolves on any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: __dirname },
};

export default nextConfig;
