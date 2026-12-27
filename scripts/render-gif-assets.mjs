// Bot GIF uchun PNG assetlar tayyorlaydi: oq logotip + brend rangidagi tarmoq ikonkalari.
// Ishlatish: node scripts/render-gif-assets.mjs  ->  /tmp/kuyim-gif/*.png
// Keyin:    python3 scripts/generate-bot-gif.py   ->  public/bot-loop.gif
import { mkdirSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import * as si from "simple-icons";

const OUT = "/tmp/kuyim-gif";
mkdirSync(OUT, { recursive: true });

function renderPng(svg, width) {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

// Header logotipining oq varianti (Logo.tsx geometriyasi bilan bir xil)
const logoWhite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  <circle cx="20" cy="20" r="17" stroke="#FFFFFF" stroke-width="3"/>
  <g fill="#FFFFFF">
    <rect x="12" y="17" width="3" height="6" rx="1.5"/>
    <rect x="17" y="13" width="3" height="14" rx="1.5"/>
    <rect x="22" y="15.5" width="3" height="9" rx="1.5"/>
    <rect x="25.5" y="18.5" width="3" height="3" rx="1.5"/>
  </g>
</svg>`;
writeFileSync(`${OUT}/logo-white.png`, renderPng(logoWhite, 512));

// GIF atrofida aylanadigan mashhur tarmoqlar (Simple Icons, brend rangi)
const NETWORKS = ["instagram", "tiktok", "youtube", "telegram", "x", "facebook", "whatsapp", "pinterest"];
for (const id of NETWORKS) {
  const icon = si["si" + id[0].toUpperCase() + id.slice(1)];
  if (!icon) throw new Error(`Ikonka topilmadi: ${id}`);
  const svg = icon.svg.replace("<path d=", `<path fill="#${icon.hex}" d=`);
  writeFileSync(`${OUT}/${id}.png`, renderPng(svg, 256));
  console.log(id, "#" + icon.hex);
}
console.log("Tayyor:", OUT);
