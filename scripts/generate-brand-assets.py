"""
Generates optimised web assets from the supplied GSR Technocraft logo files.

The logo artwork itself is never redrawn or distorted: we only crop the
supplied images, remove the plain white background (so the logo sits cleanly
on any light surface) and resize proportionally.

Usage (only needed if the source logos change):
    python scripts/generate-brand-assets.py

Requires: Pillow (pip install pillow)
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "brand"
OUT = ROOT / "public" / "brand"
PUBLIC = ROOT / "public"
OUT.mkdir(parents=True, exist_ok=True)

# Crop boxes measured from the supplied artwork (content bounds + padding).
HORIZONTAL_BOX = (121, 317, 1073, 579)  # mark + wordmark + tagline (1.png)
MARK_BOX = (272, 77, 882, 673)          # circular GSR mark (3.webp)

NAVY = (16, 36, 72)


def white_to_alpha(img: Image.Image) -> Image.Image:
    """Turn the flat white background into transparency without altering the artwork colours."""
    img = img.convert("RGB")
    out = Image.new("RGBA", img.size)
    src = img.load()
    dst = out.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b = src[x, y]
            m = min(r, g, b)
            a = max(0.0, min(1.0, (255 - m) / 38.0))
            if a <= 0.0:
                dst[x, y] = (255, 255, 255, 0)
                continue
            # Un-blend from white so anti-aliased edges keep their true colour.
            def unblend(c: int) -> int:
                return max(0, min(255, round((c - 255 * (1 - a)) / a)))

            dst[x, y] = (unblend(r), unblend(g), unblend(b), round(a * 255))
    return out


def fit(img: Image.Image, height: int) -> Image.Image:
    w = round(img.width * height / img.height)
    return img.resize((w, height), Image.LANCZOS)


def square(img: Image.Image, size: int, bg=None, pad=0.0) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), bg or (255, 255, 255, 0))
    inner = round(size * (1 - 2 * pad))
    scale = inner / max(img.width, img.height)
    resized = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(resized, ((size - resized.width) // 2, (size - resized.height) // 2))
    return canvas


horizontal = white_to_alpha(Image.open(SRC / "logo-horizontal-source.png").crop(HORIZONTAL_BOX))
mark = white_to_alpha(Image.open(SRC / "logo-stacked-source.webp").crop(MARK_BOX))

# Horizontal logo (header / footer / contact)
for h in (64, 128):
    img = fit(horizontal, h)
    img.save(OUT / f"gsr-technocraft-logo-{h}.webp", "WEBP", quality=92, method=6)
fit(horizontal, 128).save(OUT / "gsr-technocraft-logo.png", optimize=True)

# Circular mark
for s in (96, 192, 384):
    square(mark, s).save(OUT / f"gsr-mark-{s}.webp", "WEBP", quality=92, method=6)

# Favicons / app icons (mark on white for maximum legibility in tabs & home screens)
white = (255, 255, 255, 255)
square(mark, 32, pad=0.0).save(PUBLIC / "favicon-32x32.png", optimize=True)
square(mark, 180, bg=white, pad=0.08).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
square(mark, 192, bg=white, pad=0.08).save(PUBLIC / "icon-192.png", optimize=True)
square(mark, 512, bg=white, pad=0.08).save(PUBLIC / "icon-512.png", optimize=True)
square(mark, 256).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

# Open Graph / social share image, 1200x630
og = Image.new("RGBA", (1200, 630), (255, 255, 255, 255))
band = Image.new("RGBA", (1200, 630))
bp = band.load()
for y in range(630):
    for x in range(1200):
        # very soft light-blue wash toward the corners
        t = min(1.0, ((x - 600) ** 2 / 600**2 + (y - 315) ** 2 / 315**2) ** 0.5)
        a = round(255 * 0.55 * t)
        bp[x, y] = (244, 248, 252, a)
og.alpha_composite(band)
logo_og = fit(horizontal, 238)
og.alpha_composite(logo_og, ((1200 - logo_og.width) // 2, (630 - logo_og.height) // 2 - 10))
# brand gradient strip along the bottom edge
strip_h = 10
for x in range(1200):
    t = x / 1199
    stops = [(16, 36, 72), (8, 126, 189), (38, 183, 197), (245, 167, 66)]
    seg = min(int(t * 3), 2)
    lt = t * 3 - seg
    c = tuple(round(stops[seg][i] + (stops[seg + 1][i] - stops[seg][i]) * lt) for i in range(3))
    for y in range(630 - strip_h, 630):
        og.putpixel((x, y), c + (255,))
og.convert("RGB").save(PUBLIC / "og-image.jpg", quality=88)

print("Brand assets written to", OUT, "and", PUBLIC)
