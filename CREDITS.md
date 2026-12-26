# Credits / Litsenziyalar

Ushbu sayt uchun ishlatilgan ochiq kutubxonalar, shriftlar va ma'lumot manbalari.
Versiyalar `package.json` / `package-lock.json` da aniq ko‘rsatilgan.

## Ishlab chiqarish (runtime) bog‘liqliklari

| Kutubxona | Versiya | Litsenziya | Ishlatilishi |
|---|---|---|---|
| Next.js | 15.5.x | MIT | Framework (static export) |
| React / React DOM | 19.x | MIT | UI |
| Tailwind CSS | 3.4.x | MIT | Uslublar |
| GSAP (+ScrollTrigger) | 3.15.x | GSAP Standard License (no-charge) — https://gsap.com/standard-license | Hero telefoni morfingi, parallax |
| Lenis | 1.1.x | MIT | Silliq scroll |
| Lucide (lucide-react) | 0.469.x | ISC | UI ikonkalari (yagona ikonka oilasi) |
| Simple Icons | 13.x | CC0-1.0 | Ijtimoiy tarmoq brend logotiplari — shakli va rangi o‘zgartirilmaydi (`components/brand/BrandIcon.tsx`) |
| @fontsource/manrope | 5.x | OFL-1.1 | Matn shrifti (o‘z hostingida, woff2) |
| @fontsource/unbounded | 5.x | OFL-1.1 | Display shrift (o‘z hostingida, woff2) |

## Ishlab chiqish (dev/build-time) bog‘liqliklari

| Kutubxona | Versiya | Litsenziya | Ishlatilishi |
|---|---|---|---|
| TypeScript | 5.8.x | Apache-2.0 | Tip tekshiruvi |
| qrcode | 1.5.x | MIT | `scripts/generate-qr.mjs` — QR SVG (build vaqtida, runtime emas) |
| Pillow | 11.x (dev muhit) | MIT (HPND) | `scripts/generate-og.py` — OG PNG 1200×630 (build vaqtida, runtime emas) |

## Shriftlar

- **Unbounded** — display shrift. Google Fonts / Fontsource orqali OFL-1.1.
  Lotin, kirill (rus, qozoq) va lotin-extended (turk, o‘zbek) subsetlarini qamraydi.
- **Manrope** — matn shrifti. OFL-1.1. Yuqoridagi yozuvlarni qo‘llaydi.
- Shriftlar npm paketlardan **o‘z hostingimizda** beriladi (Google Fonts ga tashqi so‘rov yo‘q) —
  Cloudflare Pages statik deploy va tezlik uchun.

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
