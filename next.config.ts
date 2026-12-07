import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site is plain files, ready for GitHub Pages.
  output: "export",
  // /about/ -> about/index.html, which GitHub Pages serves cleanly.
  trailingSlash: true,
  // Next's image optimiser needs a server. Cloudinary does the optimising instead.
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;