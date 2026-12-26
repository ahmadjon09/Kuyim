#!/usr/bin/env python3
"""OG rasmlar (1200x630 JPG) generatsiyasi: uz/ru/en/tr/kk. v3 — foto bilan.

Dizayn: chapda matn (oq + kulrang davomi), o'ngda real foto (hero-video)
va uning ustiga kichik konsert kartasi. Ishlatish:
  pip install pillow  ->  python3 scripts/generate-og.py
Chiqish: public/og/<lang>.jpg  (rasmlar: public/images/*.jpg)
"""
import os

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (14, 19, 25)
WHITE = (255, 255, 255)
GREY = (139, 149, 161)
MUTED = (167, 176, 188)
VIOLET = (91, 61, 245)
CORAL = (229, 72, 77)
AMBER = (255, 176, 32)

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT_DIR = os.path.join(ROOT, "public", "og")
IMG_DIR = os.path.join(ROOT, "public", "images")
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
    """Rasmni tw x th ga to'ldirib kesish (center crop)."""
    iw, ih = img.size
    scale = max(tw / iw, th / ih)
    nw, nh = int(iw * scale + 0.5), int(ih * scale + 0.5)
    resized = img.resize((nw, nh), Image.LANCZOS)
    x = (nw - tw) // 2
    y = (nh - th) // 2
    return resized.crop((x, y, x + tw, y + th))


def rounded_photo(path, w, h, radius):
    img = crop_cover(Image.open(path).convert("RGB"), w, h)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w, h], radius=radius, fill=255)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def make(lang, data):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img, "RGBA")

    # O'ngdagi asosiy foto
    photo = rounded_photo(os.path.join(IMG_DIR, "hero-video.jpg"), 396, 502, 28)
    img.paste(photo, (740, 64), photo)
    d.rounded_rectangle([740, 64, 740 + 396, 64 + 502], radius=28, outline=(255, 255, 255, 70), width=2)

    # Ustiga kichik konsert kartasi (biroq qiyalanadi)
    card = rounded_photo(os.path.join(IMG_DIR, "concert.jpg"), 320, 200, 20)
    card = card.rotate(-4, expand=True, resample=Image.BICUBIC)
    img.paste(card, (618, 378), card)

    # Badge
    badge = "TELEGRAM BOT  ·  @KUYIMUZBOT"
    bf = font(20)
    bw = d.textlength(badge, font=bf) + 34
    d.rounded_rectangle([64, 64, 64 + bw, 108], radius=22, outline=(255, 255, 255, 90), width=2)
    d.text((81, 76), badge, font=bf, fill=WHITE)

    # Sarlavha: birinchi satr oq, qolganlari kulrang (Linear uslubi)
    y = 156
    colors = [WHITE, GREY, GREY]
    for line, color in zip(data["lines"], colors):
        d.text((64, y), line, font=font(52), fill=color)
        y += 70

    # Izoh
    sub_f = font(26, bold=False)
    words, lines, cur = data["sub"].split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if d.textlength(trial, font=sub_f) > 540:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)
    y += 10
    for line in lines:
        d.text((64, y), line, font=sub_f, fill=MUTED)
        y += 36

    # Pastda: kuyim.uz + to'lqin
    d.text((64, 546), "kuyim.uz", font=font(34), fill=WHITE)
    bx = 64 + d.textlength("kuyim.uz", font=font(34)) + 26
    for i, h in enumerate([14, 26, 18, 32, 22, 12, 24, 16]):
        c = [VIOLET, CORAL, AMBER][i % 3]
        d.rounded_rectangle([bx, 564 - h / 2, bx + 9, 564 + h / 2], radius=4, fill=c + (255,))
        bx += 20

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"{lang}.jpg")
    img.save(out, "JPEG", quality=86, optimize=True)
    print("OG tayyor:", out)


def main():
    for lang, data in TEXTS.items():
        make(lang, data)


if __name__ == "__main__":
    main()
