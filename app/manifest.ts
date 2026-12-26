import type { MetadataRoute } from "next";

// PWA manifesti (statik): Cloudflare Pages dan to'g'ridan-to'g'ri beriladi.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kuyim",
    short_name: "Kuyim",
    description:
      "Kuyim Telegram boti: havoladan video, rasm, karusel, musiqa va dumaloq video.",
    start_url: "/uz/",
    scope: "/",
    display: "standalone",
    background_color: "#0B0A28",
    theme_color: "#14123A",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
