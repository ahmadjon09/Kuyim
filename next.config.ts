import type { NextConfig } from "next";

// Cloudflare Pages uchun to'liq statik eksport: Worker yo'q, server yo'q.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
