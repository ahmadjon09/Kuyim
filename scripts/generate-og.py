#!/usr/bin/env python3
"""OG rasmlar (1200x630 PNG) generatsiyasi: uz/ru/en/tr/kk.

Ishlatish: pip install pillow  ->  python3 scripts/generate-og.py
Chiqish: public/og/<lang>.png
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
INK = (20, 18, 58)
INK_DEEP = (11, 10, 40)
VIOLET = (91, 61, 245)
CORAL = (255, 61, 110)
AMBER = (255, 176, 32)
ICE = (243, 244, 255)
MUTED = (168, 170, 205)

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "og")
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
    path = FONT_BOLD if bold else FONT_REG
    return ImageFont.truetype(path, size)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make(lang, data):
    # Fon: yuqoridan pastga ink gradient
    img = Image.new("RGB", (W, H), INK)
    px = img.load()
    for y in range(H):
        c = lerp(INK, INK_DEEP, y / H)
        for x in range(W):
            px[x, y] = c
    d = ImageDraw.Draw(img, "RGBA")

    # Nuqtali setka (o'ng yuqori)
    for gx in range(760, 1180, 34):
        for gy in range(24, 200, 34):
            d.ellipse([gx, gy, gx + 3, gy + 3], fill=(243, 244, 255, 70))

    # Halqalar
    d.ellipse([-220, 380, 340, 940], outline=(91, 61, 245, 90), width=2)
    d.ellipse([-140, 460, 260, 860], outline=(255, 61, 110, 70), width=2)

    # Vinil plastinka (o'ngda)
    cx, cy, r = 905, 315, 215
    for i in range(r, 0, -1):
        t = i / r
        if t > 0.72:
            c = lerp(CORAL, VIOLET, (t - 0.72) / 0.28)
        elif t > 0.38:
            c = lerp(VIOLET, (58, 55, 104), (t - 0.38) / 0.34)
        else:
            c = (20, 18, 58)
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=c + (255,))
    for rr in (150, 118, 86):
        for a in range(0, 360, 12):
            x1 = cx + rr * math.cos(math.radians(a))
            y1 = cy + rr * math.sin(math.radians(a))
            x2 = cx + rr * math.cos(math.radians(a + 6))
            y2 = cy + rr * math.sin(math.radians(a + 6))
            d.line([x1, y1, x2, y2], fill=(243, 244, 255, 110), width=3)
    d.ellipse([cx - 52, cy - 52, cx + 52, cy + 52], fill=AMBER + (255,))
    # tovush ustunchalari plastinka markazida
    bars = [26, 48, 34, 20]
    bx = cx - 30
    for h in bars:
        d.rounded_rectangle([bx, cy - h / 2, bx + 10, cy + h / 2], radius=5, fill=INK + (255,))
        bx += 17
    d.ellipse([cx - 8, cy - 8, cx + 8, cy + 8], fill=INK + (255,))

    # Badge
    badge = "TELEGRAM BOT  ·  @KUYIMUZBOT"
    bf = font(21)
    bw = d.textlength(badge, font=bf) + 36
    d.rounded_rectangle([64, 56, 64 + bw, 104], radius=24, outline=(255, 255, 255, 90), width=2)
    d.text((82, 68), badge, font=bf, fill=ICE)

    # Sarlavha satrlari
    y = 150
    sizes = [58, 58, 58]
    colors = [ICE, CORAL, ICE]
    for line, size, color in zip(data["lines"], sizes, colors):
        d.text((64, y), line, font=font(size), fill=color)
        y += size + 14

    # Izoh (o'rab yozish)
    sub_f = font(27, bold=False)
    words = data["sub"].split()
    lines, cur = [], ""
    for w in words:
        trial = f"{cur} {w}".strip()
        if d.textlength(trial, font=sub_f) > 560:
            lines.append(cur)
            cur = w
        else:
            cur = trial
    if cur:
        lines.append(cur)
    y += 6
    for line in lines:
        d.text((64, y), line, font=sub_f, fill=MUTED)
        y += 38

    # Pastki qator: kuyim.uz + to'lqin
    d.text((64, 548), "kuyim.uz", font=font(34), fill=ICE)
    heights = [14, 26, 18, 32, 22, 12, 24, 16]
    bx = 64 + d.textlength("kuyim.uz", font=font(34)) + 26
    for i, h in enumerate(heights):
        c = [VIOLET, CORAL, AMBER][i % 3]
        d.rounded_rectangle([bx, 566 - h / 2, bx + 9, 566 + h / 2], radius=4, fill=c + (255,))
        bx += 20

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"{lang}.png")
    img.save(out, "PNG", optimize=True)
    print("OG tayyor:", out)


def main():
    for lang, data in TEXTS.items():
        make(lang, data)


if __name__ == "__main__":
    main()
