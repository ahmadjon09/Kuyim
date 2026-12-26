# DESIGN.md — Kuyim (unslop redline, 2026-12-26)

Yo‘nalish (unslop skilli bo‘yicha, Damir Sokolovsky, CC BY 4.0 — qarang: CREDITS.md):

1. **Mahsulot:** havolani botga tashlab, fayl/musiqa/dumaloq videoni Telegramda olish.
2. **Xarakter:** aniq, sokin, ishbilarmon — “o‘yinchoq” emas, kundalik ishlatiladigan vosita.
3. **Olam:** telefon kamerasi, jonli fotosuratlar, Telegram chatining o‘zi.
4. **Momentlar:** haqiqiy demo (chatda jonli javob), burchak-desak (drag) va scroll-xarita (sticky telefon).
5. **Imzo:** fotosurat ichidagi real chat UI; bezak emas, mahsulotning o‘zi ko‘rinadi.

## Tokenlar (yagona manba: tailwind.config.ts + app/globals.css)

- Fon: `#FFFFFF`; sirt: `#F5F6F7`; qorong‘i bo‘lim: `#0E1319`
- Matn: `#12181F`; yordamchi matn: `#5F6B76`; chiziq: `#E4E7EA`
- Accent: `#5B3DF5` (faqat: havola hover, progress, focus, foydalanuvchi xabari pufagi)
- Qizil `#E5484D` — faqat “tinglanmoqda” semantikasi. Sariq — faqat “Tez orada” yorlig‘i.
- Shrift: Manrope (400–800). Sarlavhalar: 700, −0.03em tracking, 1.05 leading.
- Radius: yorliq 6, tugma/input 10, karta/media 16. Soyalar: hairline border + juda yengil soya.
- Spacing: 4px modul (Tailwind standart shkalasi). Bo‘limlar: 80–112px, ataylab har xil.

## Taqiqlar (slop ro‘yxati)

- Gradient matn, gradient tugmalar, rangli glow/soya, blur dog‘lar — yo‘q.
- SVG “sahna” rasmlar, suzuvchi kartachalar, marquee, aylanadigan vinil bezagi — yo‘q.
  Vizual = generatsiya qilingan fotosuratlar (`public/images/`) + real DOM UI.
- GSAP/Lenis/magnit tugmalar/mouse-tilt — olib tashlandi. Scroll oddiy (native),
  yagona scroll effekti: “Qanday ishlaydi” bo‘limidagi sticky telefon (IntersectionObserver).
- Uppercase + keng trackingdagi yorliqlar — yo‘q; oddiy sentence-case.
- Uchta bir xil karta qatori, har bo‘limda bir xil fade-up — yo‘q.
- O‘ylab topilgan statistika/sharh/reyting/narx — yo‘q.
