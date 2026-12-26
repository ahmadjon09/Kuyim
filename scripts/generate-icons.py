#!/usr/bin/env python3
"""App ikonkalarini generatsiya qilish (512 master -> 192, apple-touch 180).

Dizayn: siyoh fon + gradient halqa (konsentrik halqalar) + oq tovush ustunchalari.
Ishlatish: python3 scripts/generate-icons.py  ->  public/icon-512.png, icon-192.png, apple-touch-icon.png
"""
import os

from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public")
INK = (20, 18, 58)
VIOLET = (91, 61, 245)
CORAL = (255, 61, 110)
AMBER = (255, 176, 32)
ICE = (243, 244, 255)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make_master(size=512):
    img = Image.new("RGB", (size, size), INK)
    d = ImageDraw.Draw(img)
    cx = cy = size // 2
    # Gradient halqa: radius bo'yicha violet -> coral -> amber
    r_out = int(size * 0.34)
    for r in range(r_out, 0, -2):
        t = r / r_out
        if t > 0.62:
            c = lerp(CORAL, VIOLET, (t - 0.62) / 0.38)
        elif t > 0.34:
            c = lerp(AMBER, CORAL, (t - 0.34) / 0.28)
        else:
            c = INK
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c)
    # Tovush ustunchalari (oq, markazda tekislangan)
    u = size / 512.0
    # (x boshlanishi, kengligi, balandligi) — ulushlarda
    bars = [(0.315, 0.085, 0.16), (0.408, 0.085, 0.28), (0.501, 0.085, 0.20), (0.594, 0.085, 0.11)]
    for fx, fw, fh in bars:
        x0, x1 = fx * size, (fx + fw) * size
        y0, y1 = cy - fh * size / 2, cy + fh * size / 2
        d.rounded_rectangle([x0, y0, x1, y1], radius=max(2, int(14 * u)), fill=ICE)
    # Markaz nuqta
    cr = int(14 * u)
    d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=INK)
    return img


def main():
    master = make_master(512)
    master.save(os.path.join(OUT, "icon-512.png"), optimize=True)
    master.resize((192, 192), Image.LANCZOS).save(os.path.join(OUT, "icon-192.png"), optimize=True)
    master.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "apple-touch-icon.png"), optimize=True)
    print("Ikonkalar tayyor: icon-512.png, icon-192.png, apple-touch-icon.png")


if __name__ == "__main__":
    main()
