#!/usr/bin/env python3
# PWA/Apple PNG ikonkalari — header logotipi bilan bir xil monoxrom dizayn:
# oq fon, siyoh (#12181F) halqa + tovush ustunchalari (favicon.svg bilan bir geometriya).
# Ishlatish: /tmp/ogvenv/bin/python scripts/generate-icons.py
import pathlib

from PIL import Image, ImageDraw

INK = (18, 19, 25)
WHITE = (255, 255, 255)
PUBLIC = pathlib.Path("public")


def draw_icon(size: int) -> Image.Image:
    ss = 4  # supersampling — tekis chekkalar uchun
    s = size * ss
    img = Image.new("RGB", (s, s), WHITE)
    draw = ImageDraw.Draw(img)

    # 40 birlikli fazo -> canvas: translate(4 4) scale(0.8) (favicon.svg bilan bir xil)
    def m(v: float) -> float:
        return (4 + 0.8 * v) * s / 40

    def w(v: float) -> float:
        return max(1.0, v * 0.8 * s / 40)

    # Halqa
    draw.ellipse([m(3), m(3), m(37), m(37)], outline=INK, width=round(w(3)))
    # Tovush ustunchalari
    bars = [(12, 17, 3, 6), (17, 13, 3, 14), (22, 15.5, 3, 9), (25.5, 18.5, 3, 3)]
    for x, y, bw, bh in bars:
        draw.rounded_rectangle(
            [m(x), m(y), m(x + bw), m(y + bh)],
            radius=w(1.5),
            fill=INK,
        )
    return img.resize((size, size), Image.LANCZOS)


for name, size in [("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180)]:
    out = PUBLIC / name
    draw_icon(size).save(out, optimize=True)
    print(out, out.stat().st_size, "bayt")
