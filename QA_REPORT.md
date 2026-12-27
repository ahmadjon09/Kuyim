# QA_REPORT — o‘z-o‘zini tekshirish hisoboti

Sana: 2026-12-26. Prodja 10-bo‘lim talabi: kamida 3 to‘liq aylanish
(topish → tuzatish → qayta tekshirish). Quyida har aylanish va yakuniy holat.

## Ish muhiti haqida halol izoh

Ushbu sandboxda **brauzer (Chromium/Firefox) yo‘q**, va uni yuklab olish ham
imkoni bo‘lmadi: `npx playwright-core install chromium` urinildi —
`cdn.playwright.dev` hostiga ulanish `ECONNRESET` bilan rad etildi
(sandbox chiqish trafik faqat ruxsat etilgan hostlarga ochiq).
Shu sababli **Playwright skrinshotlari, Lighthouse va axe ishga tushirilmadi** —
ular "tekshirilmadi" deb ochiq yozilgan (pastga qarang).
Buning o‘rniga statik tekshiruvlar to‘plami (`scripts/qa-check.mjs`, 144 ta tekshiruv)
va HTTP orqali to‘liq aylanma tekshirish o‘tkazildi.

## Aylanish 1 — build va birinchi tekshiruvlar

Topilgan kamchiliklar:

1. **`npm run build` xatosi:** `/manifest.webmanifest`, `/sitemap.xml`, `/robots.txt`
   static export uchun `export const dynamic = "force-static"` talab qildi.
   → Uch faylga qo‘shildi. Build o‘tdi.
2. **Next.js 15.3.1 xavfsizlik ogohlantirishi** (CVE-2025-66478).
   → `next@15.5.31` ga yangilandi.
3. **GSAP litsenziya noaniqligi:** 3.12.7 ning npm litsenziya maydoni eskirgan.
   → `gsap@3.15.1` ga yangilandi, litsenziya `CREDITS.md` ga aniq yozildi.
4. **Ildiz `/` 404 bo‘lardi** (root layout `[lang]` ostida bo‘lgani uchun).
   → `public/_redirects` (`/` → `/uz/`, 302) + `public/index.html` fallback qo‘shildi.

Natija: build muvaffaqiyatli — **22 ta statik sahifa**
(5 til × (bosh + privacy + terms) + icon, manifest, robots, sitemap, 404).

## Aylanish 2 — kodni ko‘rib chiqish (vizual mantiq) va statik QA

`scripts/qa-check.mjs` yozildi va ishga tushirildi. Kodni o‘qib topilganlar:

1. **Huquqiy sahifalarda header ko‘rinmasligi:** tizimdagi ilk holatda
   header oq matnli edi, `/privacy/` va `/terms/` foni ochiq (`bg-ice`) —
   matn o‘qib bo‘lmasdi. → Header endi huquqiy sahifalarda ham "dark text" rejimida.
2. **Sahifalararo anchorlar:** footer/header anchorlari (`#demo` va h.k.)
   huquqiy sahifalarda maqsad topolmasdi.
   → Bosh sahifada bo‘lmasa, havolalar `/{lang}/#demo` shaklida bo‘ladi
   (`Header` `usePathname`, `Footer` `home` propgi orqali).
3. **Hero sarlavha hajmi:** Unbounded keng shrift — rus/turk uzun satrlar
   ("Отправьте ссылку.", "Bağlantıyı bırakın.") kichik ekranda sig‘masdi.
   → 56px → 46px (lg), 34px → 30px (mobile), leading oshirildi.
4. **Skip-link matni** "Demo" deb chiqardi (noto‘g‘ri). → Har tilga `common.skip` qo‘shildi.
5. **JSON-LD da narx taklifi** bor edi (tasdiqlanmagan ma'lumot).
   → Offer olib tashlandi. Meta keywords dan "video yuklash" olib tashlandi.
6. **APK telefoni balandligi xavfi** (vinil 176px + matnlar ekran 9:19 dan oshishi mumkin edi).
   → Vinil 176px → 160px.
7. **hreflang "FAIL" — soxta signal:** React SSR da atribut `hrefLang` deb yoziladi
   (HTML parser uni `hreflang` qiladi). Headding tekshirildi: 5 til + x-default bor.
   → QA script tekshiruvi `rel="alternate"` soniga tuzatildi.

Natija: `qa:check` — **144/144 o'tdi** (til atributlari, yagona h1,
canonical, hreflang, OG, JSON-LD parse, ichki havolalar mavjudligi,
sitemap 15 URL, QR/OG aktivlar, soxta matnlar yo‘qligi).

## Aylanish 3 — o‘z-tanqid: "shablonmi? zerikarli joy qaysi?"

Eng zaif joylar va tuzatishlar:

1. **Hero morfingi haqiqiy doira emasdi:** faqat `border-radius` va `scale`
   o‘zgarib, video 16:9 `aspect` da qolardi — oxirida ellips (pill) chiqardi.
   → GSAP timeline endi `aspectRatio: 16/9 → 1/1` va `width: 100% → 68%` ni ham
   interpolyatsiya qiladi — natija haqiqiy doira. Chipdagi "9:16" ham "16:9" ga tuzatildi.
2. **Modal fokus trap yo‘q edi** (Tab fondagi elementlarga chiqib ketardi).
   → Tab/Shift+Tab dialog ichida aylanishi qo‘shildi (`components/ui/Modal.tsx`),
   Escape va focus-restore mavjud edi — saqlandi.
3. **Mobil menyu tarix yozuvi qoldig‘i:** menyudan bo‘lim tanlansa,
   modalning `pushState` yozuvi tarixda qolib, birinchi "orqaga" bosish
   behuda bo‘lardi. → `goToSection` endi `history.back()` chaqiradi.
4. **Bezak SVGlar screen-reader ga "rasm" deb eshitilardi**
   (role=img, lekin nomi yo‘q). → Nomi bo‘lmasa `aria-hidden` beriladi.
5. **Gorizontal overflow sug‘urtasi:** `body { overflow-x: clip }` qo‘shildi.

Qayta tekshirish: `typecheck` ✓, `build` ✓, `qa:check` 144/144 ✓,
HTTP smoke-test (python http.server + curl): `/`, `/uz/`, `/ru/`, `/en/`, `/tr/`, `/kk/`,
`/uz/privacy/`, `/kk/terms/`, `/sitemap.xml`, `/robots.txt`, `/og/uz.png`,
`/qr-kuyim.svg`, `/manifest.webmanifest` — **hammasi 200**.

## Yakuniy raqamlar

- Build: 22 sahifa, xatosiz. Bosh sahifa First Load JS: **~172 kB** (shared 103 kB),
  privacy/terms: ~111 kB. (Lighthouse o‘lchovi emas — Next.js hisoboti.)
- `npm run qa:check`: **144 ta tekshiruv, hammasi o'tdi.**
- OG PNGlar ko‘z bilan tekshirildi (`uz`, `ru` namunalari ochib ko‘rildi):
  1200×630, sarlavha va `@KuyimUZbot` Telegram preview o‘lchamida o‘qiladi.
- QR SVG generatsiya qilingan, havolasi `https://t.me/KuyimUZbot`.

## ⚠️ Tekshirilmadi (ochiq ro‘yxat)

Quyidagilar ushbu muhitda bajarilmadi — ishga tushirishdan oldin egasi/brauzerda tekshirishi kerak:

1. **Playwright skrinshotlari** (320/360/390/430/768/1024/1440/1920, landscape):
   brauzer binary yuklab bo‘lmagani uchun olinmadi (yuqoriga qarang).
2. **Lighthouse** (Performance ≥90, Accessibility/Best Practices/SEO ≥95 talabi):
   brauzer kerak — o‘lchanmadi. LCP/CLS/INP raqamlari ham tasdiqlanmagan.
3. **axe / haqiqiy screen-reader** bilan tekshirish: ARIA koddan yozilgan
   (accordion, modal, slider, menyu), lekin SR bilan amalda sinanmadi.
4. **Haqiqiy iPhone/Android qurilmalarida** modal "orqaga" tugmasi,
   safe-area, 100dvh: mantiq `popstate` ga asoslangan, qurilmada tasdiqlanmadi.
5. **Klaviatura bilan to‘liq aylanish** (demo, slider drag o‘rniga range input,
   accordion): kod tayyor, ammo qo‘lda bosib sinanmadi.
6. **Telegram/Discord da OG preview** jonli tekshiruvi (faqat faylning o‘zi ko‘rildi).
7. **`prefers-reduced-motion`** rejimi: kod yo‘li yozilgan (GSAP/Lenis o‘chiq),
   tizim sozlamasida amalda sinanmadi.
8. **Har bir tilning to‘liq o‘qilishi** (ayniqsa `kk` tarjima sifati):
   mashina yordamida yozildi — ona-tilida so‘zlovchi tekshirishi tavsiya etiladi.

## Ishga tushirishdan oldingi tavsiya qilingan tekshiruv (egasi uchun)

```bash
npm install && npm run dev   # brauzerda /uz/, /ru/, /en/, /tr/, /kk/ ni oching
# DevTools: 320 / 390 / 768 / 1440 kengliklar, mobil menyu, modal + "orqaga",
# demo havola oqimi, slider, til almashtirish
npx lighthouse http://localhost:3000/uz/ --view   # yoki PageSpeed Insights (kuyim.uz)
```

Va eng muhimi: `lib/config/networks.ts` dagi tarmoqlar ro‘yxatini haqiqiy bot
imkoniyatlari bilan tasdiqlang (qarang: `DECISIONS.md` §7).

## Aylanish 4 — unslop qayta loyihalash (foydalanuvchi: "juda AI slop")

Amallar: unslop skilli va anti-slop gidlar o‘rganildi (URLs: CREDITS.md);
audit natijasida quyidagilar olib tashlandi — gradient tugmalar/matn/soya,
SVG sahnalar, aylanadigan vinil, suzuvchi kartalar, marquee, magnit/tilt,
GSAP ScrollTrigger morfingi va Lenis (foydalanuvchi scrollni "juda yomon" deb topdi).

Yangi holat:
- 6 ta fotoreal rasm generatsiya qilindi va ko‘z bilan tekshirildi
  (`hero-video.jpg`, `creator.jpg` ochib ko‘rildi; qolganlari o‘lcham/og‘irlik
  bo‘yicha tekshirildi). Rasmlar 1600px gacha qisqartirilib optimallashtirildi (jami ~1.6 MB).
- Scroll: native; "Qanday ishlaydi" — sticky telefon (IntersectionObserver).
  GSAP/Lenis paketlari `npm uninstall` qilindi.
- First Load JS: 172 kB → 123 kB. Typecheck ✓, build ✓ (22 sahifa),
  `qa:check` 144/144 ✓.

Qolgan cheklovlar (o‘zgarmadi): brauzer muhiti yo‘qligi sababli yangi sticky-scroll
va rasmlar **haqiqiy brauzerda tasdiqlanmadi**; Lighthouse/skrinshotlar ham
hali ochilmagan (yuqoridagi ro‘yxat amal qiladi). Eng zaif joy sifatida
"Qanday ishlaydi" mobil variantidagi har qadam ekrani belgilandi — brauzerda
birinchi tekshirilishi kerak bo‘lgan joy shu.

## Aylanish 5 — v3: OG foto, effektlar, Telegram view

- OG: 5 til × 1200x630 JPG qayta generatsiya qilindi; `uz` varianti ko'z bilan
  tekshirildi (matn o'qiladi, foto va kartalar joyida). Hajm: ~450 KB (PNG) → ~110 KB (JPG).
- Effektlar qo'shildi (tilt/sheen/parallax/reveal/progress/waveform-progress/circle-snap):
  barchasi `prefers-reduced-motion` va touchda o'chadigan qilib yozildi.
  ⚠️ Brauzer muhiti yo'qligi sababli animatsiyalar jonli tasdiqlanmadi (kod tekshiruvi + typecheck).
- Demo Telegram Web dark ko'rinishiga o'tkazildi (sidebar, pufaklar, inline tugmalar,
  sinxron xabar qatori). Sinxron input ikkala formadan ham ishlaydi (bitta state).
- Tekshiruvlar: typecheck ✓, build ✓, `qa:check` 144/144 ✓ (OG tekshiruvlari .jpg ga yangilandi).

## Aylanish 6 — mobil/SEO/OG (foydalanuvchi: "mobileda footer padding buzilayapti")

- **Ildiz sabab topildi:** `.safe-pad` (env-based padding) unlayered CSS sifatida
  Tailwind `px-4` ni bosib yuborgan; safe-area 0 bo'lgan qurilmalarda padding 0 qolgan.
  Tuzatildi: klass olib tashlandi, header/footer/bo'limlar oddiy `px-4 sm:px-6` ga o'tdi,
  notch faqat tegishli joylarda env() bilan. QA scriptga regressiya tekshiruvi qo'shildi
  ("safe-pad bugi yo'q").
- Boshqa mobil tuzatishlar: py-16 (mobil bo'limlar), footer nav gap, waveformlarni
  mobilda yashirish, Telegram oyna balandligi. (Kod-audit asosida; brauzer sinovi hali ham yo'q.)
- SEO: viewport, lokal keywords, og:locale:alternate, googleBot direktivalari,
  Organization/BreadcrumbList JSON-LD, PNG ikonkalar, hero fetchpriority.
- OG v4: generatsiya qilingan foto-fon + Pillow overlay (uz/ru ko'z bilan tekshirildi ✓).
- Tekshiruvlar: typecheck ✓, build ✓, `qa:check` ✓ (yangi tekshiruvlar bilan).

## Aylanish 7 (v5) — bot faktlari selektiv integratsiya

- networks.ts: 25 platforma, 2 guruh (parser/cobalt); BrandIcon fallback (Rutube/Newgrounds/Streamable).
- Demo: SoundCloud namuna + audio natija + Circle tugmasi.
- MusicFinder: topilganda Slow/Nightcore/Bass tugmalari.
- 5 til lug'atlari: subtitle lar, 3 qadam, 7 FAQ, formatsAudio/resultAudio, guruh nomlari.
- Tekshirildi: typecheck ✓; build ✓; qa:check 172/172 ✓; out HTML grep (SoundCloud/Nightcore/49 MB mavjud); preview 200.
- Tekshirilmadi: brauzer sinovlari (sandboxda brauzer yo'q) — modal jadval, tugma holatlari faqat kod orqali tasdiqlangan.

## Aylanish 8 (v6) — Cloudflare OpenNext deploy xatosi tahlili

- Cloudflare logi: Next build ✓ (22 sahifa) → OpenNext bundling ✘ exitCode 1. Sabab — Worker rejimi, kod emas.
- Mahalliy qayta tekshiruv: `npm run build` ✓, `out/_redirects` + `out/_headers` mavjud ✓.
- Qo'shildi: `wrangler.toml` (Pages, `pages_build_output_dir = "out"`), README deploy troubleshooting.
- Qolgan qadam foydalanuvchida: Cloudflare dashboardda loyihani Pages qilib, build command `npm run build` / output `out` qilish (README dagi jadval).

## Aylanish 9 (v7) — Workers Static Assets config

- wrangler.toml: pages_build_output_dir olib tashlandi → [assets] directory="./out", not_found_handling="404-page", bo'sh [previews].
- wrangler 4.177.0 devDependency sifatida qo'shildi.
- Tekshirildi: build ✓; `wrangler deploy --dry-run` ✓ (174 fayl); `wrangler preview` config xatosiz token bosqichiga yetdi (lokalda token yo'qligi kutilgan).
- Tekshirilmadi: haqiqiy deploy (token/akkaunt foydalanuvchida) — dashboardda Build command `npm run build` qo'yilishi shart.

## Aylanish 10 (v8) — logotip birligi + bot GIF

- SVG: logo/favicon/icon header geometriyasiga moslandi (renderda ko‘rildi ✓); PNG ikonkalari qayta generatsiya qilindi (icon-512 ko‘rildi ✓).
- GIF: 640×360, 60 kadr, loop=0, 894 KB; 0 va 15-kadrlar ko‘rildi (aylanish + orbit tasdiqlandi) ✓; circle-crop xavfsizligi hisoblandi ✓.
- build ✓; qa:check 172/172 ✓; out/ da bot-loop.gif + yangi ikonkalari bor ✓.
- Tekshirilmadi: brauzerda favicon ko‘rinishi, Telegramda GIF foto sifatida qabul qilinishi (GIF statik birinchi kadr — bot-photo.png ham yetkazildi).
