#!/usr/bin/env python3
"""Builds the 1280x640 GitHub social preview banner for Maktabatullah."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ICON = ROOT / "icon-512.png"
OUT = ROOT / ".github" / "social-preview.png"

W, H = 1280, 640
GREEN_DARK = (4, 63, 40)
GREEN = (6, 95, 56)
GREEN_LIGHT = (11, 122, 73)
GOLD = (226, 182, 88)
GOLD_SOFT = (244, 215, 146)
IVORY = (243, 246, 244)

FONT_DIR = Path("C:/Users/Yasin/AppData/Local/Microsoft/Windows/Fonts")
WINDOWS_FONTS = Path("C:/Windows/Fonts")
SEGOE_BOLD = WINDOWS_FONTS / "segoeuib.ttf"
SEGOE = WINDOWS_FONTS / "segoeui.ttf"
SEGOE_LIGHT = WINDOWS_FONTS / "segoeuil.ttf"
URDU = FONT_DIR / "NotoNastaliqUrdu-Bold.ttf"
if not URDU.exists():
    URDU = FONT_DIR / "Jameel Noori Nastaleeq.ttf"


def font(path, size):
    return ImageFont.truetype(str(path), size)


def gradient():
    image = Image.new("RGB", (W, H), GREEN_DARK)
    pixels = image.load()
    for y in range(H):
        for x in range(W):
            t = (x / W) * 0.55 + (y / H) * 0.45
            r = int(GREEN_DARK[0] + (GREEN_LIGHT[0] - GREEN_DARK[0]) * t)
            g = int(GREEN_DARK[1] + (GREEN_LIGHT[1] - GREEN_DARK[1]) * t)
            b = int(GREEN_DARK[2] + (GREEN_LIGHT[2] - GREEN_DARK[2]) * t)
            pixels[x, y] = (r, g, b)
    return image


def star(draw, cx, cy, radius, colour):
    points = []
    for i in range(16):
        angle = (i * 22.5) * 3.141592653589793 / 180
        r = radius if i % 2 == 0 else radius * 0.44
        points.append((cx + r * __import__("math").cos(angle), cy + r * __import__("math").sin(angle)))
    draw.polygon(points, fill=colour)


def main():
    background = gradient().convert("RGBA")
    pattern = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pattern_draw = ImageDraw.Draw(pattern)
    for row, y in enumerate(range(-40, H + 80, 112)):
        for col, x in enumerate(range(-40, W + 80, 112)):
            offset = 56 if row % 2 else 0
            star(pattern_draw, x + offset, y, 24, GOLD + (13,))
    pattern_draw.ellipse((-240, -260, 520, 500), outline=GOLD + (18,), width=2)
    pattern_draw.ellipse((1010, 420, 1520, 930), outline=GOLD + (18,), width=2)
    background = Image.alpha_composite(background, pattern)

    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle((78, 182, 382, 486), radius=34, fill=(0, 0, 0, 130))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    background = Image.alpha_composite(background, shadow)

    draw = ImageDraw.Draw(background)
    draw.rounded_rectangle((72, 176, 376, 480), radius=32, fill=(255, 255, 255, 255), outline=GOLD + (210,), width=3)
    icon = Image.open(ICON).convert("RGBA").resize((280, 280), Image.LANCZOS)
    background.paste(icon, (84, 188), icon)

    title_font = font(SEGOE_BOLD, 72)
    subtitle_font = font(SEGOE, 33)
    urdu_font = font(URDU, 40)
    tagline_font = font(SEGOE, 23)
    badge_font = font(SEGOE_BOLD, 19)
    footer_font = font(SEGOE_LIGHT, 16)

    x = 430
    draw.text((x, 126), "MAKTABATULLAH", font=title_font, fill=(255, 255, 255, 255))
    draw.line((x + 2, 216, x + 96, 216), fill=GOLD + (255,), width=5)
    draw.text((x, 232), "Fatawa & Fiqh Search Engine", font=subtitle_font, fill=GOLD_SOFT + (255,))

    if URDU and URDU.exists():
        try:
            draw.text((1232, 290), "مکتبۃ اللہ", font=urdu_font, fill=(255, 255, 255, 230),
                      anchor="ra", direction="rtl", language="urd")
        except Exception:
            pass

    draw.text((x, 382), "221,900 topics  ·  620 classical volumes  ·  fully offline",
              font=tagline_font, fill=(226, 238, 231, 255))

    badges = [("ANDROID APK", 196), ("WINDOWS EXE", 196), ("PWA", 96)]
    bx = x
    for label, width in badges:
        draw.rounded_rectangle((bx, 436, bx + width, 484), radius=24, fill=(7, 68, 45, 255),
                               outline=GOLD + (230,), width=2)
        text_width = draw.textlength(label, font=badge_font)
        draw.text((bx + (width - text_width) / 2, 449), label, font=badge_font, fill=(255, 255, 255, 255))
        bx += width + 14

    draw.text((x, 540), "Built by Yasin Ullah  ·  releases built automatically on GitHub Actions",
              font=footer_font, fill=(210, 226, 217, 220))
    draw.text((x, 566), "no accounts  ·  no tracking  ·  no backend", font=footer_font,
              fill=(210, 226, 217, 180))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    background.convert("RGB").save(OUT, "PNG", optimize=True)
    print("Wrote", OUT, background.size)


if __name__ == "__main__":
    main()
