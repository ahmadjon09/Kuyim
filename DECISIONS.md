# DECISIONS — qabul qilingan qarorlar

Sana: 2026-12-26. Prodja (master prompt) bo‘yicha qabul qilingan asosiy qarorlar.
Savol tug‘ilganda oqilona qaror qabul qilindi; egasi tasdig‘i talab qiladigan
joylar shu yerda **⚠️ EGASI TASDIG‘I** deb belgilangan.

## 1. Tillar: 5 til — `/uz/`, `/ru/`, `/en/`, `/tr/`, `/kk/`

- Asosiy til — **o‘zbek (lotin)** (`/uz/`, default, x-default).
- Qo‘shimcha: rus (mintaqa bo‘yicha eng keng tarqalgan ikkinchi til), ingliz (global),
  turk (o‘zbekka yaqin turkiy bozor, lotin yozuv), qozoq (Markaziy Osiyo, kirill).
- Routing: `app/[lang]/` segmenti, `generateStaticParams` + `dynamicParams=false`.
- Har til: bosh sahifa, `/privacy/`, `/terms/`. Hreflang + canonical har sahifada.
- Til tanlash — custom dropdown (5 til, to‘liq URL almashtirish);
  mobil menyuda ham til tugmalari bor.
- `html lang` tilga mos chiqishi uchun yagona root layout `app/[lang]/layout.tsx`
  da joylashgan. Shu sababli `app/page.tsx` yo‘q; ildiz `/` quyidagilar bilan yopiladi:
  - `public/_redirects`: `/` → `/uz/` (Cloudflare Pages, 302)
  - `public/index.html`: meta-refresh → `/uz/` (boshqa statik serverlar uchun fallback)

## 2. Cloudflare Pages: zero-Worker, to‘liq statik export

- `next.config.ts`: `output: "export"`, `trailingSlash: true`, rasmlar optimizatsiyasiz
  (statik hostingda Next image serveri yo‘q).
- Middleware, API route, server action — **yo‘q**. Deploy: `npm run build` → `out/`.
- `public/_headers`: nosniff/referrer/permissions + keshlash qoidalari.
  (`X-Frame-Options` ataylab qo‘yilmadi — preview/iframe muhitlarini buzmaslik uchun.)

## 3. Dizayn: "Doira va ovoz"

- Palitra prodjadan olindi, o‘zgartirilmadi:
  siyoh ko‘k `#14123A`, elektr binafsha `#5B3DF5`, anor `#FF3D6E`,
  zarg‘aldoq `#FFB020`, muzdek oq `#F3F4FF` (`tailwind.config.ts`).
- Fon bezaklari — ma’noli: tovush halqalari, nuqtali setka, vinil zinapoyasi.
  Sababsiz gradient dog‘lar ishlatilmadi.
- Shriftlar: **Unbounded** (display) + **Manrope** (matn), Fontsource orqali
  o‘z hostingida (woff2, subsetlar: lotin, lotin-extended, kirill, kirill-extended).
  O‘zbekcha `oʻ/gʻ`, turkcha belgilar va kirill (rus/qozoq) qo‘llanadi.
- Takroriy "bir xil kartochka qatori + har bo‘limda fade-up" dan qochildi:
  har bo‘limning harakati alohida (hero morfingi, chat demo, player, drag-slider,
  zinapoya qadamlari, tinglash halqalari, accordion).

## 4. Telefon va animatsiyalar: CSS 3D (WebGL emas)

- Telefon maketlari CSS 3D (`components/ui/Phone.tsx`) — ekran ichi jonli UI.
- React Three Fiber/WebGL ishlatilmadi: statik export + tezlik + fallback soddaligi.
  WebGL ishlamasa ham sayt to‘liq ishlaydi (standart DOM/CSS).
- GSAP ScrollTrigger: hero telefoni burilishi + video **to‘rtburchak → doira**
  morfingi (aspect 16:9 → 1:1, border-radius → 999px) + musiqa kartasi chiqishi.
  Pinning qilinmaydi — scroll "o‘g‘irlanmaydi".
- Lenis — silliq scroll; anchorlar Lenis orqali (offset −84px, header balandligi).
- Sichqoncha: telefon tilt, magnit tugmalar (`Magnetic`), parallax (chip kartalar).
  Touch qurilmalarda tilt/magnit o‘chiq (pointerType tekshiruvi).
- `prefers-reduced-motion`: GSAP/Lenis/tilt o‘chiriladi, CSS media-query
  barcha animatsiyalarni minimalga tushiradi.

## 5. Interaktivlik (demo chegarasi aniq)

- **Demo (Telegram chat):** namuna havolalar (Instagram/TikTok/YouTube) yoki
  o‘z havolasi → loading (typing nuqtalari) → natija (video/photo/carousel).
  Noto‘g‘ri domen — xato holati; bo‘sh input — alohida xato. "Yuklab olish (demo)"
  haqiqiy fayl bermaydi — toast: *"Bu demo: haqiqiy fayl Telegram botida olinadi."*
  Barcha namuna kontent "Demo" deb belgilangan.
- **Musiqa topish:** player + tovush to‘lqini + topilgan trek kartasi (namuna trek).
- **Dumaloq video:** slider (`input[type=range]`, klaviatura bilan ishlaydi) +
  previewni drag qilish. Konstruksiya width/aspect/radius interpolyatsiyasi.
- **APK:** "tinglash" animatsiyasi (halqalar) → topilgan namuna trek.
  Yuklab olish tugmasi **yo‘q** — faqat "Telegramda kuzatish" CTA si.
- **Modal (tarmoqlar jadvali, mobil menyu):** route'ga bog‘langan —
  ochilganda `history.pushState`, "orqaga" yopadi, fon scroll qulflanadi,
  fokus trap + Escape + focus restore. Mobilga bottom-sheet.
- FAQ — custom accordion (aria-expanded/controls, grid animatsiya).
- Til menyusi — custom dropdown (tashqi bosish/Escape bilan yopiladi).

## 6. Soxta ma'lumotlar yo‘q

- Statistika, foydalanuvchilar soni, sharhlar, reytinglar, narxlar **kiritilmadi**.
- JSON-LD da rating/offer yo‘q (faqat WebSite + SoftwareApplication tavsifi va FAQPage).
- Meta keywords da "video yuklash" kabi tasdiqlanmagan da'volar olib tashlandi.

## 7. ⚠️ EGASI TASDIG‘I KERAK: tarmoqlar ro‘yxati

`lib/config/networks.ts` — bitta config fayl. Hozirgi ro‘yxat (bot tavsifidan kelib chiqib):

Instagram (video/photo/carousel, musiqa, doira) · TikTok (video/photo, musiqa, doira) ·
YouTube (video, musiqa, doira) · Facebook (video/photo/carousel, doira) ·
Pinterest (photo/video) · X (video/photo, doira).

Imkoniyatlar (musiqa/doira) taxminiy belgilangan. **Ishga tushirishdan oldin egasi
haqiqiy bot imkoniyatlari bilan solishtirib tasdiqlashi yoki tuzatishi shart** —
o‘zgarish faqat shu faylda qilinadi (sayt, demo tekshiruvi va modal avtomatik yangilanadi).

## 8. OG rasmlar va QR

- OG: `scripts/generate-og.py` (Pillow) — 5 til × 1200×630 PNG,
  `public/og/<lang>.png`. Dizayn: vinil doirasi + sarlavha satrlari + `kuyim.uz` / `@KuyimUZbot`.
- QR: `scripts/generate-qr.mjs` (qrcode) — `public/qr-kuyim.svg` → `https://t.me/KuyimUZbot`.
  Saytda faqat desktopda (`lg:`) ko‘rinadi, talabga muvofiq.

## 9. Kod qoidalari

- Izohlar qisqa o‘zbekcha (komponentlar boshida 1–2 satr).
- Barcha matnlar tarjima fayllarida (`lib/i18n/`); komponentlarda qattiq matn qoldirilmadi
  (istreamlardan tashqari: "Kuyim", "@KuyimUZbot", trek vaqtlari 0:30 kabi universal belgilar).
- "Qolgani shu yerda" qisqartmalari yo‘q — kod to‘liq yozilgan.

## 10. Tekshirilmagan narsalar

Brauzer muhiti bo‘lmagani sababli bir qator tekshiruvlar bajarilmadi —
ro‘yxat va sabablar `QA_REPORT.md` da. Ishga tushirishdan oldin egasi
lokal/brauzerda tasdiqlashi tavsiya etiladi (skrinshotlar matritsasi + Lighthouse).

## 11. v2 — Unslop qayta loyihalash (2026-12-26, foydalanuvchi fikri asosida)

Foydalanuvchi v1 ni "AI slop ko‘p" deb baholadi: gradientlar, SVG sahnalar,
suzuvchi kartalar, marquee va GSAP/Lenis scroll-morfing shubha uyg‘otdi.
Internetdan unslop metodologiyasi o‘rganildi (Manba: heydamir/unslop, CC BY 4.0;
nxtlevelcode va design.yaps.ai anti-slop gidlari) va quyidagi qarorlar qabul qilindi:

- **GSAP, Lenis, magnit tugmalar, mouse-tilt, parallax, marquee — to‘liq olib tashlandi.**
  Scroll native. Yagona scroll effekti: "Qanday ishlaydi" bo‘limidagi
  **sticky telefon** (IntersectionObserver ekranlarni almashtiradi) — jiddiy
  platformalar (Linear/Raycast uslubi) kabi: effekt ma’lumotni tushuntiradi.
- **SVG sahna/Vinil bezaklari o‘rniga generatsiya qilingan fotosuratlar**
  (`public/images/`, 6 ta). Hero/demoda real foto + DOM chat UI.
- **Ranglar:** oq fon + neytral ink `#12181F` + sirt `#F5F6F7` + chiziq `#E4E7EA`.
  Gradient tugma/matn/soya yo‘q. Accent `#5B3DF5` faqat kichik elementlarda.
- **Shrift:** Unbounded olib tashlandi; butun sayt Manrope (sarlavha 700, −0.03em).
- **Radiuslar:** yorliq 6 / tugma-input 10 / karta-media 16 (unslop tokenlari).
- Birinchi yuklama JS: 172 kB → 123 kB (GSAP/Lenis olib tashlangani uchun).
- §3–§4 dagi v1 qarorlarning shu bandlarga zid qismlari v2 bilan almashtirilgan
  hisoblanadi (palitra asoslari va "diorama" g‘oyalari emas, ularning bezakli shakli).
- To‘liq yo‘nalish: `DESIGN.md`.

## 12. v3 — OG foto, didli effektlar, haqiqiy Telegram ko'rinishi (2026-12-26)

Foydalanuvchi v2 ni "sal yaxshi" deb topib, OG generatsiyasi, "cool" effektlar
va haqiqiy Telegram view so'radi:

- **OG rasmlar qayta generatsiya qilindi** (`public/og/*.jpg`, 1200x630, ~110 KB):
  chapda matn, o'ngda real foto (`hero-video.jpg`) + konsert kartasi.
  Format PNG → JPG (hajm 450 KB → ~110 KB). Script: `scripts/generate-og.py`.
- **Effektlar (hammasi did bilan, slop emas):**
  - Hero: rAF-lerp tilt (max 5°), sichqoncha sheen'i, sekin scroll-parallax (≤24px),
    bir martalik rise-in kirishlari, foto "settle" zoomsiz emas — 1.08→1.0.
    Touch va `prefers-reduced-motion` da hammasi o'chiq.
  - Header ostida scroll-progress chizig'i (2px, accent).
  - Scroll-reveal (IO, 12px, bir marta) — faqat asosiy bloklarda.
  - Music waveform progressga bog'landi (o'tgan qism yonadi).
  - Circle playground: qo'yilganda 0.45s spring bilan snap.
  - HowItWorks: chapda progress rels chizig'i faol qadam bilan to'ladi.
- **Haqiqiy Telegram view:** demo endi Telegram Web dark ko'rinishida qayta qurildi —
  chatlar ro'yxati (sidebar: qidiruv, aktiv chat, o'qilmaganlar belgisi),
  wallpaper fon, vaqt + ikki-belgi (✓✓) bilan pufaklar, sana pilulkasi,
  sarlavhada "yozmoqda…" holati, media ostida inline tugmalar va
  ishlaydigan xabar qatori (chap forma bilan sinxron; yozilsa mic → send belgisi).
  Ranglar Telegram dark temasidan olingan (`#17212B`, `#0E1621`, `#182533`, `#2B5278`).

## 13. v4 — mobil tuzatishlar, SEO kuchaytirish, foto-OG (2026-12-26)

- **Mobil padding bugi topildi va tuzatildi:** `.safe-pad` klassi (header/footer/modalda)
  unlayered CSS sifatida Tailwind'ning `px-4` sini bosib, `env()` 0 bo'lgan telefonlarda
  paddingni yo'qqa chiqarardi — shuning uchun footer mobilda "buzilgan" ko'rinardi.
  `.safe-pad` butunlay olib tashlandi; notch faqat `padding-top: env(safe-area-inset-top)`
  (header) va `padding-bottom: env(...)` (modal) orqali hisobga olinadi.
- Qo'shimcha mobil tuzatishlar: bo'lim paddinglari `py-16 lg:py-24`, footer nav oralig'i
  kichik ekranda torroq, Music/APK waveformlari mobilda yashirildi (joy yetishmasligi),
  Telegram oyna balandligi mobilda 520px.
- **SEO kuchaytirildi:** `viewport` (theme-color), tilga mos keywords,
  `og:locale:alternate` (qolgan 4 til), `robots.googleBot` (max-image-preview: large),
  boyitilgan JSON-LD (Organization + logo + sameAs + featureList), huquqiy sahifalarda
  BreadcrumbList, PNG app-ikonkalar (192/512/180), hero rasmga `fetchpriority=high` + o'lchamlar.
- **OG rasmlar v4:** alohida fotoreal fon (`public/images/og-bg.jpg`, generatsiya qilingan)
  ustiga Pillow bilan matn qayta chizildi (chap gradient + badge + sarlavha + izoh).
  Natija: `public/og/*.jpg` (1200x630, ~160 KB). `uz` va `ru` variantlari ko'z bilan tasdiqlandi.

## 14. v5 — bot faktlari selektiv kiritildi (2026-12-26)

Foydalanuvchi botning to'liq tavsifini yubordi va "hammasini websitega yozib qoyma, keragini ol" dedi. Qabul qilindi:

- **Platformalar**: `lib/config/networks.ts` 6 tadan 25 taga kengaytirildi — maxsus parserlar (Instagram+Stories, YouTube, SoundCloud, X, Facebook, Telegram ochiq kanallar, Pinterest, Threads, Bluesky, Mastodon, Tumblr, Reddit, Imgur) va o'z serverimizdagi servislar (TikTok, Dailymotion, Vimeo, Twitch, Snapchat, Bilibili, VK, OK.ru, Rutube, Newgrounds, Streamable, Loom). Jadval modaldagi 2 guruhga ajratildi; Cobalt nomi sayt matnida ishlatilmadi («o'z serverimizdagi servislar»).
- **Musiqa**: subtitle ga 3 yo'l (tugma, nom bo'yicha qidiruv, ovozli xabardan tanish + muqova kartochkasi); MusicFinder topilgach Slow/Nightcore/Bass tugmalari (bosiladigan, `aria-pressed`).
- **Circle**: subtitle ga `/circle` 5 daqiqalik rejim; demoga Circle inline tugmasi (faqat circle qo'llovchi video tarmoqlarida).
- **Demo**: SoundCloud namuna tugmasi + audio natija turi (yangi `resultAudio`).
- **FAQ**: 4 tadan 7 taga — effektlar, cheklovlar (49 MB, 30 element, yopiq akkauntlar, Instagram login, playlist), maxfiylik eslatmasi qo'shildi. Halol cheklovlar yashirilmadi.
- **Ikonkalar**: Simple Icons da bo'lmagan Rutube/Newgrounds/Streamable uchun bosh harfli fallback (BrandIcon).
- **Olib tashlandi / yozilmadi**: buyruqlar jadvali, inline rejim, sticker/gif/qr/roll o'yinlari, `/info` va h.k. — saytga kerak emas; botning o'zi aytadi. Bot UI 3 tilde degan da'vo ham ko'chirilmedi (sayt 5 til — botda yetishmaydigan tillar foydalanuvchini chalkashtiradi).

Tekshiruv: typecheck ✓, build ✓ (22 sahifa), qa:check 172/172 ✓, render HTML da faktlar tasdiqlandi (uz/en).

## 15. v6 — Cloudflare deploy: OpenNext xatosi (2026-12-26)

Cloudflare build logida Next qismi muvaffaqiyatli tugab, `npx opennextjs-cloudflare build` (OpenNext/Workers) bosqichi exitCode 1 bilan yiqilgan. Sabab: dashboard loyihasi Worker rejimida edi — sayt esa ataylab pure static (`output: "export"`, zero Worker original talab). **Kodda xato yo'q**: mahalliy `npm run build` to'liq `out/` chiqaradi (`_redirects`/`_headers` bilan birga tasdiqlandi).

Yechim (dashboard tomonda): loyiha **Pages** bo'lishi, Build command `npm run build`, output `out`. Repo tomonda mustahkamlash: `wrangler.toml` (`pages_build_output_dir = "out"`, CLI deploy uchun) + README ga OpenNext xatosini tuzatish eslatmasi. OpenNext config qo'shmadik — Worker arxitekturasiga qaytish talabga zid.

## 16. v7 — wrangler.toml Workers Static Assets shakliga o'tkazildi (2026-12-26)

Foydalanuvchi CI/CLI emas, Cloudflare dashboardning o'z Git-buildidan (Workers Builds) deploy qilmoqchi. U oqim `npx wrangler deploy` yuboradi, avvalgi `pages_build_output_dir` config esa "Missing entry-point to Worker script or to assets directory" xatosini berdi (wrangler uni Pages loyihasi deb bildi). Internet/qidiruv + rasmiy docs (developers.cloudflare.com/workers/static-assets) bo'yicha assets-only config qabul qilindi:

```toml
name = "kuyim"
compatibility_date = "2025-01-01"
[assets]
directory = "./out"
not_found_handling = "404-page"
[previews]
```

- `main`/Worker skripti yo'q — wrangler `out/` ni static asset yuklaydi; `_headers`/`_redirects` Workers Static Assets'da ham qo'llanadi (rasmiy/iklamchi manbalar tasdiqladi).
- Bo'sh `[previews]` bloki: Workers Builds non-production branchlarda `wrangler preview` ishga tushiradi; blok bo'lmasa buyruq config bosqichida yiqilishi mumkin (jamiyat fixi). Mahalliy sinovda blok bilan ham `wrangler preview` faqat token bosqichigacha yetdi (lokalda kutilgan).
- `wrangler` devDependency qo'shildi (Workers Builds package.json dagi versiyani ishlatadi) — 4.177.0.
- **Tekshiruv**: `npm run build` ✓; `wrangler deploy --dry-run` ✓ — "Read 174 files from the assets directory out", entry-point xatosi yo'q.
- Dashboardda foydalanuvchi qilishi kerak: Build command = `npm run build` (aks holda `out/` yaratilmaydi). Deploy command default (`npx wrangler deploy`) qoladi.

## 17. v8 — SVG logolar header dizayniga birlashtirildi + bot GIF (2026-12-27)

Muammo: headerdagi logo (monoxrom halqa + ustunchalar, gradientsiz) foydalanuvchiga yoqqan, lekin `logo.svg`/`favicon.svg`/`app/icon.svg` eski v1 gradient dizaynida (`#14123A` kvadrat, kamalak halqa) qolib ketgan edi.

- Uchala SVG ham `Logo.tsx` geometriyasi bilan aynan bir xil qilib qayta yozildi (40×40, halqa r17/pt3, 4 ta ustuncha; rang — ink #12181F):
  - `logo.svg` — shaffof fon, sof belgi (headerdagidek).
  - `favicon.svg` + `app/icon.svg` — oq yumaloq kvadrat fonida (translate(4 4) scale(0.8)) — brauzer tablarida o‘qilishi uchun.
- PNG ikonkalari (`icon-512/192.png`, `apple-touch-icon.png`) ham shu dizaynga yangilandi (`scripts/generate-icons.py` Pillow bilan qayta chizildi, oq fon + ink belgi, 4× supersampling).
- Tekshirildi: favicon.svg va icon-512.png renderda ko‘rildi — header belgi bilan aynan mos.

**Bot GIF:** `public/bot-loop.gif` — 640×360, 60 kadr, 3 s cheksiz loop (~894 KB). Markazda oq Kuyim belgisi (engil puls), atrofida oq chiplarda 8 mashhur tarmoq (Instagram, TikTok, YouTube, Telegram, X, Facebook, WhatsApp, Pinterest — Simple Icons brend ranglari) orbit bo‘ylab aylanadi. Orbit radiusi (128) + chip (r30) Telegramning dumaloq foto kesilishiga (markaziy 360×360) sig‘adi — burchaklar faqat fon rangi. Birinchi kadr `public/bot-photo.png` sifatida ham saqlandi (statik variant). Generatorlar: `scripts/render-gif-assets.mjs` (@resvg/resvg-js bilan SVG→PNG; cairosvg libcairo yo‘qligi sababli ishlamadi) + `scripts/generate-bot-gif.py` (Pillow). Kadrlar ko‘rildi — ikonkalarning hammasi tanib bo‘ladi.
