// QR kod generatsiyasi: https://t.me/KuyimUZbot (qrcode paketi, SVG chiqish)
import QRCode from "qrcode";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const out = `${dirname(fileURLToPath(import.meta.url))}/../public/qr-kuyim.svg`;
mkdirSync(dirname(out), { recursive: true });

await QRCode.toFile(out, "https://t.me/KuyimUZbot", {
  type: "svg",
  margin: 1,
  width: 640,
  color: { dark: "#14123A", light: "#FFFFFF" },
  errorCorrectionLevel: "M",
});

console.log("QR tayyor:", out);
