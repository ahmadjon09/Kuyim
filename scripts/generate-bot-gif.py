#!/usr/bin/env python3
# Bot fotosi uchun 640x360 loop GIF: markazda oq Kuyim logotipi,
# atrofida mashhur tarmoqlar aylana bo'ylab aylanadi.
# Avval: node scripts/render-gif-assets.mjs  (/tmp/kuyim-gif/*.png)
# Telegram foto dumaloq kesilgani uchun orbit radiusi markaziy 360x360 doirada qoladi.
import math
import pathlib

from PIL import Image, ImageDraw

ASSETS = pathlib.Path("/tmp/kuyim-gif")
OUT_GIF = pathlib.Path("public/bot-loop.gif")
OUT_PNG = pathlib.Path("public/bot-photo.png")

W, H = 640, 360
CX, CY = W // 2, H // 2
ORBIT_R = 128
CHIP_R = 30
GLYPH = 38
LOGO_BASE = 150
FRAMES = 60
DURATION_MS = 50  # 3 soniyalik loop

BG = (18, 19, 25)  # #12181F ink
TRACK = (35, 45, 56)  # orbit chizig'i
NETWORKS = ["instagram", "tiktok", "youtube", "telegram", "x", "facebook", "whatsapp", "pinterest"]

logo = Image.open(ASSETS / "logo-white.png").convert("RGBA")
glyphs = [Image.open(ASSETS / f"{n}.png").convert("RGBA").resize((GLYPH, GLYPH), Image.LANCZOS) for n in NETWORKS]


def make_frame(i: int) -> Image.Image:
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Orbit chizig'i
    draw.ellipse([CX - ORBIT_R, CY - ORBIT_R, CX + ORBIT_R, CY + ORBIT_R], outline=TRACK, width=2)

    # Puls halqalari (logotip atrofida kengayib so'nadi)
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    for k in (0, 1):
        p = ((i + k * (FRAMES // 2)) % FRAMES) / FRAMES
        r = 84 + p * 72
        alpha = int(64 * (1 - p))
        odraw.ellipse([CX - r, CY - r, CX + r, CY + r], outline=(255, 255, 255, alpha), width=3)
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Aylanadigan tarmoqlar (har biri oq chipda, o'zi tik turadi)
    step = 360 / len(glyphs)
    for j, glyph in enumerate(glyphs):
        a = math.radians(-90 + j * step + i * (360 / FRAMES))
        x = CX + ORBIT_R * math.cos(a)
        y = CY + ORBIT_R * math.sin(a)
        draw.ellipse([x - CHIP_R, y - CHIP_R, x + CHIP_R, y + CHIP_R], fill=(255, 255, 255))
        img.paste(glyph, (round(x - GLYPH / 2), round(y - GLYPH / 2)), glyph)

    # Markazdagi logotip (engil puls bilan)
    scale = 1 + 0.025 * math.sin(2 * math.pi * i / FRAMES)
    size = round(LOGO_BASE * scale)
    lg = logo.resize((size, size), Image.LANCZOS)
    img.paste(lg, (CX - size // 2, CY - size // 2), lg)
    return img


frames = [make_frame(i) for i in range(FRAMES)]
frames[0].save(OUT_PNG)  # statik poster (birinchi kadr)

paletted = [f.convert("P", palette=Image.ADAPTIVE, colors=256) for f in frames]
paletted[0].save(
    OUT_GIF,
    save_all=True,
    append_images=paletted[1:],
    duration=DURATION_MS,
    loop=0,
    optimize=True,
)
print(f"GIF: {OUT_GIF} ({OUT_GIF.stat().st_size // 1024} KB, {FRAMES} kadr, {W}x{H})")
print(f"Poster: {OUT_PNG} ({OUT_PNG.stat().st_size // 1024} KB)")
