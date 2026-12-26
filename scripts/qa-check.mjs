#!/usr/bin/env node
// Statik QA tekshiruvi: build chiqishida (out/) 5 til, SEO, havolalar va aktivlar.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
const LOCALES = ["uz", "ru", "en", "tr", "kk"];
const failures = [];
const notes = [];

function check(cond, label) {
  if (cond) notes.push(`OK  ${label}`);
  else failures.push(`FAIL ${label}`);
}

function read(p) {
  return readFileSync(join(OUT, p), "utf8");
}

// 1) Sahifalar mavjud va til atributi to'g'ri
for (const lang of LOCALES) {
  for (const page of ["", "/privacy", "/terms"]) {
    const file = `${lang}${page}/index.html`;
    check(existsSync(join(OUT, file)), `${file} mavjud`);
    if (!existsSync(join(OUT, file))) continue;
    const html = read(file);
    check(html.includes(`<html lang="${lang}"`), `${file} lang="${lang}"`);
    check(html.includes("<title>") && html.includes("Kuyim"), `${file} title`);
    check(/<h1[^>]*>/.test(html), `${file} bitta h1 borligi (mavjudligi)`);
    check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${file} aynan bitta h1`);
    if (page !== "") {
      check(html.includes("BreadcrumbList"), `${file} BreadcrumbList JSON-LD`);
    }
  }
}

// 2) Bosh sahifa SEO: canonical, hreflang, OG, JSON-LD
for (const lang of LOCALES) {
  const html = read(`${lang}/index.html`);
  check(html.includes(`href="https://kuyim.uz/${lang}/"`), `${lang} canonical`);
  check((html.match(/rel="alternate"/g) ?? []).length >= 5, `${lang} hreflang (>=5)`);
  check(html.includes("og:image"), `${lang} og:image`);
  check(html.includes(`/og/${lang}.jpg`), `${lang} og rasm fayli havolasi`);
  check(html.includes("https://t.me/KuyimUZbot"), `${lang} bot havolasi`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  check(ld.length >= 2, `${lang} JSON-LD bloklari (>=2, topildi ${ld.length})`);
  for (const m of ld) {
    try { JSON.parse(m[1]); check(true, `${lang} JSON-LD yaroqli`); }
    catch { check(false, `${lang} JSON-LD yaroqli`); }
  }
  check(!html.includes("price"), `${lang} da soxta narx yo'q`);
  check(html.includes('og:locale:alternate'), `${lang} og:locale:alternate`);
  check(html.includes("apple-touch-icon"), `${lang} apple-touch-icon`);
  check(!html.includes("safe-pad"), `${lang} safe-pad bugi yo'q (mobil padding)`);
}

// 3) Ichki havolalar buzilmagan (statik fayl mavjudligi)
function internalTargetExists(href) {
  const path = href.split("#")[0].split("?")[0];
  if (!path || path === "/") return existsSync(join(OUT, "index.html"));
  const clean = path.replace(/^\//, "").replace(/\/$/, "");
  return (
    existsSync(join(OUT, clean, "index.html")) ||
    existsSync(join(OUT, clean)) ||
    existsSync(join(OUT, `${clean}.html`))
  );
}
for (const lang of LOCALES) {
  const html = read(`${lang}/index.html`);
  const hrefs = [...html.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
  const broken = [...new Set(hrefs.filter((h) => !internalTargetExists(h)))];
  check(broken.length === 0, `${lang} ichki havolalar (buzilgan: ${broken.join(", ") || "yo'q"})`);
}

// 4) Aktivlar
check(existsSync(join(OUT, "index.html")), "root index.html (redirect) mavjud");
check(read("index.html").includes("/uz/"), "root /uz/ ga yo'naltiradi");
check(existsSync(join(OUT, "qr-kuyim.svg")), "QR SVG mavjud");
for (const iconFile of ["icon-512.png", "icon-192.png", "apple-touch-icon.png"]) {
  const f = join(OUT, iconFile);
  check(existsSync(f) && statSync(f).size > 4000, `${iconFile} mavjud`);
}
const qr = read("qr-kuyim.svg");
check(qr.length > 500, "QR SVG mazmuni bor");
for (const lang of LOCALES) {
  const f = join(OUT, "og", `${lang}.jpg`);
  check(existsSync(f) && statSync(f).size > 10000, `OG ${lang}.jpg (${existsSync(f) ? statSync(f).size : 0} bayt)`);
}
check(existsSync(join(OUT, "_redirects")) && read("_redirects").includes("/ /uz/"), "_redirects (/ -> /uz/)");
check(existsSync(join(OUT, "sitemap.xml")), "sitemap.xml mavjud");
const sitemap = read("sitemap.xml");
check((sitemap.match(/<loc>/g) ?? []).length === 15, `sitemap 15 URL (topildi ${(sitemap.match(/<loc>/g) ?? []).length})`);
check(read("robots.txt").includes("sitemap.xml"), "robots.txt sitemap ko'rsatadi");

// 5) Matn tekshiruvlari: soxta statistika/template qoldiqlari yo'q
const homeUz = read("uz/index.html");
for (const banned of ["Lorem ipsum", "TODO", "placeholder.com", "100 000 foydalanuvchi"]) {
  check(!homeUz.toLowerCase().includes(banned.toLowerCase()), `taqiqlangan matn yo'q: ${banned}`);
}
check(homeUz.includes("Tez orada"), "APK 'Tez orada' belgisi bor");
check(homeUz.includes("Demo"), "Demo belgisi bor");

console.log(notes.join("\n"));
if (failures.length) {
  console.log("\n" + failures.join("\n"));
  console.log(`\nJAMI: ${failures.length} ta xato`);
  process.exit(1);
}
console.log(`\nJAMI: barcha tekshiruvlar o'tdi (${notes.length} ta)`);
