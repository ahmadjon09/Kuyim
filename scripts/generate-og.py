#!/usr/bin/env python3
"""OG rasmlar (1200x630 JPG): haqiqiy foto fon + ustiga chizilgan matn (uz/ru/en/tr/kk).

Fon: public/images/og-bg.jpg (generatsiya qilingan foto, chap tomonda bo'sh joy).
Ustiga chiziladi: chapdan qorong'i gradient + badge + sarlavha + izoh + kuyim.uz.
Ishlatish: pip install pillow  ->  python3 scripts/generate-og.py
Chiqish: public/og/<lang>.jpg
"""
import os

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
WHITE = (255, 255, 255)
GREY = (195, 202, 211)
MUTED = (178, 186, 196)
VIOLET = (91, 61, 245)
CORAL = (229, 72, 77)
AMBER = (255, 176, 32)

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT_DIR = os.path.join(ROOT, "public", "og")
BG_PATH = os.path.join(ROOT, "public", "images", "og-bg.jpg")
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

TEXTS = {
    "uz": {
        "lines": ["Havola tashlang.", "Musiqa toping.", "Doira yasang."],
        "sub": "Video, rasm va karusel havolasidan — fayl, musiqa va dumaloq video.",
    },
    "ru": {
        "lines": ["Отправьте ссылку.", "Найдите музыку.", "Сделайте кружок."],
        "sub": "Видео, фото и карусели по ссылке — файл, музыка и кружок.",
    },
    "en": {
        "lines": ["Drop a link.", "Find the music.", "Make it round."],
        "sub": "From a video, photo or carousel link — file, music and circle video.",
    },
    "tr": {
        "lines": ["Bağlantıyı bırakın.", "Müziği bulun.", "Daire yapın."],
        "sub": "Video, fotoğraf ve carousel bağlantısından — dosya, müzik ve daire video.",
    },
    "kk": {
        "lines": ["Сілтемені тастаңыз.", "Музыканы табыңыз.", "Дөңгелек жасаңыз."],
        "sub": "Бейне, сурет және карусель сілтемесінен — файл, музыка және дөңгелек бейне.",
    },
}


def font(size, bold=True):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def crop_cover(img, tw, th):
    iw, ih = img.size
    scale = max(tw / iw, th / ih)
    nw, nh = int(iw * scale + 0.5), int(ih * scale + 0.5)
    resized = img.resize((nw, nh), Image.LANCZOS)
    x = (nw - tw) // 2
    y = (nh - th) // 2
    return resized.crop((x, y, x + tw, y + th))


def make(lang, data):
    base = crop_cover(Image.open(BG_PATH).convert("RGB"), W, H)

    # Chapdan o'ngga so'nadigan qorong'i gradient (matn o'qilishi uchun)
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for x in range(0, 800):
        alpha = int(165 * max(0.0, 1 - x / 800) ** 1.15)
        od.line([(x, 0), (x, H)], fill=(7, 9, 13, alpha))
    img = Image.alpha_composite(base.convert("RGBA"), overlay).convert("RGB")
    d = ImageDraw.Draw(img)

    # Badge
    badge = "TELEGRAM BOT  ·  @KUYIMUZBOT"
    bf = font(20)
    bw = d.textlength(badge, font=bf) + 34
    d.rounded_rectangle([64, 64, 64 + bw, 108], radius=22, outline=(255, 255, 255, 110), width=2)
    d.text((81, 76), badge, font=bf, fill=WHITE)

    # Sarlavha
    y = 152
    colors = [WHITE, GREY, GREY]
    for line, color in zip(data["lines"], colors):
        d.text((64, y), line, font=font(54), fill=color)
        y += 66

    # Izoh
    sub_f = font(26, bold=False)
    words, lines, cur = data["sub"].split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if d.textlength(trial, font=sub_f) > 560:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)
    y += 12
    for line in lines:
        d.text((64, y), line, font=sub_f, fill=MUTED)
        y += 36

    # Pastda: kuyim.uz + to'lqin
    d.text((64, 546), "kuyim.uz", font=font(34), fill=WHITE)
    bx = 64 + d.textlength("kuyim.uz", font=font(34)) + 26
    for i, h in enumerate([14, 26, 18, 32, 22, 12, 24, 16]):
        c = [VIOLET, CORAL, AMBER][i % 3]
        d.rounded_rectangle([bx, 564 - h / 2, bx + 9, 564 + h / 2], radius=4, fill=c)
        bx += 20

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"{lang}.jpg")
    img.save(out, "JPEG", quality=87, optimize=True)
    print("OG tayyor:", out)


def main():
    for lang, data in TEXTS.items():
        make(lang, data)


if __name__ == "__main__":
    main()
