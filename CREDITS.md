# Credits / Litsenziyalar

Ushbu sayt uchun ishlatilgan ochiq kutubxonalar, shriftlar va ma'lumot manbalari.
Versiyalar `package.json` / `package-lock.json` da aniq ko‘rsatilgan.

## Ishlab chiqarish (runtime) bog‘liqliklari

| Kutubxona | Versiya | Litsenziya | Ishlatilishi |
|---|---|---|---|
| Next.js | 15.5.x | MIT | Framework (static export) |
| React / React DOM | 19.x | MIT | UI |
| Tailwind CSS | 3.4.x | MIT | Uslublar |
| Lucide (lucide-react) | 0.469.x | ISC | UI ikonkalari (yagona ikonka oilasi) |
| Simple Icons | 13.x | CC0-1.0 | Ijtimoiy tarmoq brend logotiplari — shakli va rangi o‘zgartirilmaydi (`components/brand/BrandIcon.tsx`) |
| @fontsource/manrope | 5.x | OFL-1.1 | Matn shrifti (o‘z hostingida, woff2) |

## Ishlab chiqish (dev/build-time) bog‘liqliklari

| Kutubxona | Versiya | Litsenziya | Ishlatilishi |
|---|---|---|---|
| TypeScript | 5.8.x | Apache-2.0 | Tip tekshiruvi |
| qrcode | 1.5.x | MIT | `scripts/generate-qr.mjs` — QR SVG (build vaqtida, runtime emas) |
| Pillow | 11.x (dev muhit) | MIT (HPND) | `scripts/generate-og.py` — OG PNG 1200×630 (build vaqtida, runtime emas) |

## Shriftlar

- (Avvalgi Unbounded display shrifti unslop qayta loyihalashda olib tashlandi —
  endi butun sayt bitta oilada: Manrope, sarlavhalar 700 vaznda.)
- **Manrope** — matn shrifti. OFL-1.1. Yuqoridagi yozuvlarni qo‘llaydi.
- Shriftlar npm paketlardan **o‘z hostingimizda** beriladi (Google Fonts ga tashqi so‘rov yo‘q) —
  Cloudflare Pages statik deploy va tezlik uchun.

## Unslop metodologiyasi

- **Unslop skill** — Damir Sokolovsky, CC BY 4.0
  (https://github.com/heydamir/unslop). Qayta loyihalash shu skillning
  audit → yo‘nalish → passlar tartibi bo‘yicha bajarildi; yo‘nalish va tokenlar
  `DESIGN.md` ga yozildi. Ushbu kredit CC BY 4.0 talabi bo‘yicha beriladi.
- Qo‘shimcha o‘rganilgan manbalar (2026-12-26):
  - “How to Remove AI Slop From Your Website: 2026 Guide” — nxtlevelcode.com
  - “Anti-slop principles” — design.yaps.ai/docs/principles
  - refero-design anti-ai-slop reference — github.com/referodesign/refero_skill
  - “How I unslop design” — Hewar Saber (X)

## Generatsiya qilingan fotosuratlar (public/images/)

SVG “sahna” bezaklari o‘rniga ushbu loyihaga maxsus generatsiya qilingan
fotoreal tasvirlar ishlatiladi (AI-generated, mualliflik materiallari emas):

| Fayl | Tasvir |
|---|---|
| hero-video.jpg | Toshkent ko‘chasida o‘zini olayotgan qiz (vertikal video kadr) |
| concert.jpg | Jonli konsert sahnasi (binafsha yorug‘lik) |
| mountain.jpg | Tog‘ ko‘li va sayyoh (tong) |
| creator.jpg | Tomda raqs videosini olayotgan kontent-yaratuvchi |
| cafe-listen.jpg | Kafeda naushnikda musiqa tinglayotgan yigit |
| city-night.jpg | Yomg‘irdan keyingi shahar ko‘chasi (tungi) |

## Tadqiqot va ilhom

Vazifa topshirig‘iga muvofiq Awwwards, Godly, Mobbin, Land-book saytlari va
React Bits / Magic UI / Aceternity UI / GSAP demo / CodePen kabi manbalar
**g‘oya va texnika manbai** sifatida ko‘rib chiqildi:

- "Doira va ovoz" konsepsiyasi, scrollga bog‘langan doira morfingi, magnit tugmalar,
  Telegram-chat demosi va vinil/tovush-to‘lqini vizual tili — loyiha uchun
  **mustaqil ravishda qayta yozildi**; tayyor komponent kodi ko‘chirilmadi,
  birovning sayti/brendi nusxalanmadi.
- Telefon maketi — CSS 3D bilan qo‘lda yozilgan (`components/ui/Phone.tsx`),
  WebGL/Three.js ishlatilmadi (statik fallback tabiiy chiqadi).

## Kontent

- Sahifadagi demo va namunaviy kontentlar (trek nomlari, muqova sahnalari, havolalar) —
  ataylab yaratilgan **namuna** materiallar; "Demo" deb belgilangan.
  Haqiqiy foydalanuvchi statistikasi, sharhlar, reytinglar yoki narxlar
  **o‘ylab topilmadi** va saytga kiritilmadi.
- Ijtimoiy tarmoq nomlari va logotiplari tegishli egalarining savdo belgilaridir;
  ular faqat qaysi tarmoqlardan havola qabul qilinishini ko‘rsatish uchun ishlatiladi.
- QR kod `https://t.me/KuyimUZbot` havolasiga `qrcode` paketi bilan generatsiya qilingan.
- OG rasmlar `scripts/generate-og.py` (Pillow) bilan generatsiya qilingan (5 til, 1200×630).
