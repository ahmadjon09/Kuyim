# Kuyim.uz — landing page

Telegram bot **@KuyimUZbot** uchun ko‘p tilli landing sahifa.
Bot havoladan video, rasm va karuselni ajratadi, videodagi musiqani topadi va har qanday videoni dumaloq videoga aylantiradi.
Kuyim APK (faqat musiqa) — **tez orada**.

## Texnologiyalar

- Next.js 15 (App Router) + TypeScript + Tailwind CSS 3
- **Static export + Cloudflare Pages (Worker yo‘q, server yo‘q)**
- Native scroll + sticky "Qanday ishlaydi" hikoyasi (IntersectionObserver)
- Lucide ikonkalari, Simple Icons brend logotiplari, Fontsource shriftlari (o‘z hostingimizda)
- 5 til: `uz` (asosiy), `ru`, `en`, `tr`, `kk` — routing `/uz/`, `/ru/`, `/en/`, `/tr/`, `/kk/`

## Ishga tushirish (lokal)

Talab: Node.js 20+ (22 tavsiya etiladi).

```bash
npm install
npm run dev        # http://localhost:3000  ->  /uz/ ga yo'naltiradi
```

Ishlab chiqarish build:

```bash
npm run build      # out/ papkasiga statik fayllar chiqadi
npm run qa:check   # statik QA tekshiruvlari (build dan keyin)
```

`out/` papkasini istalgan statik serverda ochish mumkin, masalan:

```bash
python3 -m http.server 4173 --directory out
# http://127.0.0.1:4173/uz/
```

## Cloudflare ga deploy (dashboard Git-build, Workers Static Assets)

Sayt pure static (`output: "export"`), server/Worker kodi yo‘q. Eng oson yo‘l —
Cloudflare dashboardning o‘zidagi Git-build (Workers Builds):

1. Dashboard → Workers & Pages → Create → connect GitHub repo (`ahmadjon09/Kuyim`).
2. **Settings → Builds** sozlamalari:

   | Sozlama | Qiymat |
   |---|---|
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` (default) |
   | Root directory | `/` (repo ildizi) |
   | Production branch | `main` |

3. `wrangler.toml` repoda tayyor: `[assets] directory = "./out"`,
   `not_found_handling = "404-page"` — Worker skripti (`main`) kerak emas,
   wrangler `out/` papkasini static asset sifatida yuklaydi.
   `out/` dagi `_headers`/`_redirects` Workers Static Assets da ham ishlaydi.
4. Custom domain: loyiha → Settings → Domains → `kuyim.uz` ni ulang.

> **⚠️ Ikki muhim nuqta:**
> - **Build command bo‘sh bo‘lsa**, `out/` yaratilmaydi va deploy yiqiladi
>   (`Missing entry-point...` xatosi ham shundan chiqishi mumkin — asl sabab
>   assets config yo‘qligi edi, endi `wrangler.toml` da bor).
> - **OpenNext (`npx opennextjs-cloudflare build`) kerak emas** — u serverli
>   Next.js (Worker) uchun; bu sayt to‘liq statik, u bosqichda yiqiladi.

Muqobil (qo‘lda): `npm run build && npx wrangler pages deploy out` — Pages loyihasiga.

## Tillar va routing

| URL | Til |
|---|---|
| `/uz/` | Oʻzbekcha (lotin) — asosiy |
| `/ru/` | Русский |
| `/en/` | English |
| `/tr/` | Türkçe |
| `/kk/` | Қазақша |

- Har bir til: bosh sahifa + `/privacy/` + `/terms/`
- `hreflang` (5 til + x-default → `/uz/`), canonical, OpenGraph, sitemap (15 URL), robots, JSON-LD
- Barcha matnlar: `lib/i18n/{uz,ru,en,tr,kk}.ts` — yangi til qo‘shish uchun fayllarni nusxalang

## Muhim konfiguratsiya

- **Bot havolasi va sayt manzili:** `lib/config/site.ts`
  (`BOT_URL = https://t.me/KuyimUZbot`)
- **Qo‘llab-quvvatlanadigan tarmoqlar (bitta fayl):** `lib/config/networks.ts`
  ⚠️ Ro‘yxat ishga tushirishdan oldin egasi tomonidan tasdiqlanishi kerak
  (qarang: `DECISIONS.md`).

## Aktivlar (qayta generatsiya)

```bash
npm run qr       # public/qr-kuyim.svg  (https://t.me/KuyimUZbot)
npm run og       # public/og/{uz,ru,en,tr,kk}.jpg  1200x630 (foto bilan) — Pillow kerak:
                 #   python3 -m venv /tmp/ogvenv && /tmp/ogvenv/bin/pip install pillow
                 #   /tmp/ogvenv/bin/python scripts/generate-og.py
npm run assets   # ikkalasi birgalikda
```

Logo/favicon: `app/icon.svg` (shuningdek `public/favicon.svg`, `public/logo.svg`).

## Papka tuzilishi

```
app/[lang]/            # root layout shu yerda (html lang tilga mos bo'lishi uchun)
  page.tsx             # bosh sahifa
  privacy/ terms/      # huquqiy sahifalar
app/sitemap.ts robots.ts manifest.ts
components/
  layout/              # Header, Footer, FinalCta (QR)
  sections/            # Hero, Demo, MusicFinder, CirclePlayground, HowItWorks, ApkSoon, Faq, Networks
  ui/                  # Modal (route'ga bog'langan), Phone
  visuals/             # Waveform
  brand/               # Logo, BrandIcon (Simple Icons)
lib/
  config/              # site.ts (tillar, bot), networks.ts (tarmoqlar)
  i18n/                # 5 til lug'atlari
public/                # _redirects, _headers, og/, qr-kuyim.svg, iconlar, images/ (foto)
scripts/               # generate-qr.mjs, generate-og.py, qa-check.mjs
```

## Hujjatlar

- `DECISIONS.md` — qabul qilingan qarorlar va ochiq savollar (egasi tasdig‘i!)
- `QA_REPORT.md` — tekshiruvlar, topilgan kamchiliklar, **tekshirib bo‘lmagan narsalar ro‘yxati**
- `CREDITS.md` — ishlatilgan kutubxonalar va ularning litsenziyalari
