#!/usr/bin/env python3
"""Generate crisp 81x81 anti-aliased TabBar PNG icons for cuotiku (light & dark themes)."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT_DIR = Path(__file__).resolve().parents[1] / "assets" / "icons"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SIZE = 81
SCALE = 4
S = SIZE * SCALE  # 324x324


def new_canvas():
    return Image.new("RGBA", (S, S), (0, 0, 0, 0))


def save_icon(img: Image.Image, name: str):
    out = img.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
    out.save(OUT_DIR / name, format="PNG", optimize=True)


def draw_search(color, active=False):
    img = new_canvas()
    d = ImageDraw.Draw(img)
    w = 22 if active else 18
    # Centered visually inside 324x324
    cx, cy, r = 138, 138, 72
    if active:
        fill_layer = new_canvas()
        fd = ImageDraw.Draw(fill_layer)
        fd.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*color[:3], 42))
        img = Image.alpha_composite(img, fill_layer)
        d = ImageDraw.Draw(img)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=color, width=w)
    # Subtle math cross inside lens
    cr = 25
    d.line((cx - cr, cy, cx + cr, cy), fill=color, width=12)
    d.line((cx, cy - cr, cx, cy + cr), fill=color, width=12)
    # Handle
    hx1, hy1, hx2, hy2 = cx + 51, cy + 51, 246, 246
    d.line((hx1, hy1, hx2, hy2), fill=color, width=w + 4)
    cap = (w + 4) // 2
    d.ellipse((hx2 - cap, hy2 - cap, hx2 + cap, hy2 + cap), fill=color)
    return img


def draw_selfcheck(color, active=False):
    img = new_canvas()
    w = 20 if active else 17
    if active:
        fill_layer = new_canvas()
        fd = ImageDraw.Draw(fill_layer)
        fd.rounded_rectangle((68, 88, 228, 258), radius=26, fill=(*color[:3], 38))
        img = Image.alpha_composite(img, fill_layer)
    d = ImageDraw.Draw(img)
    # Back stacked card outline
    back = new_canvas()
    bd = ImageDraw.Draw(back)
    bd.rounded_rectangle((98, 56, 254, 222), radius=26, outline=(*color[:3], 135), width=14)
    # Mask out area covered by front card so back outline never cuts inside front card
    bd.rounded_rectangle((68, 88, 228, 258), radius=26, fill=(0, 0, 0, 0))
    img = Image.alpha_composite(back, img)
    d = ImageDraw.Draw(img)
    # Front card outline
    d.rounded_rectangle((68, 88, 228, 258), radius=26, outline=color, width=w)
    # Crisp checkmark inside front card
    pts = [(110, 174), (138, 202), (190, 144)]
    d.line(pts, fill=color, width=w, joint="curve")
    r = w // 2
    for px, py in pts:
        d.ellipse((px - r, py - r, px + r, py + r), fill=color)
    return img


def draw_parent(color, active=False):
    # Centered vertically: top=58, bottom=258 -> exact (58, 66) balanced visually
    w = 20 if active else 17
    r_cap = w // 2
    left, top, right, bottom = 58, 58, 266, 214
    t_left = (104, bottom - r_cap)
    t_tip = (82, 256)
    t_right = (146, bottom - r_cap)

    # 1. Unified fill layer (composite safely, zero tearing)
    img = new_canvas()
    if active:
        fill_layer = new_canvas()
        fd = ImageDraw.Draw(fill_layer)
        fd.rounded_rectangle((left, top, right, bottom), radius=42, fill=(*color[:3], 38))
        fd.polygon([(104, bottom - 14), t_tip, (146, bottom - 14)], fill=(*color[:3], 38))
        img = Image.alpha_composite(img, fill_layer)

    # 2. Stroke layer: draw bubble outline, erase bottom opening cleanly, then draw tail V-stroke
    stroke_layer = new_canvas()
    sd = ImageDraw.Draw(stroke_layer)
    sd.rounded_rectangle((left, top, right, bottom), radius=42, outline=color, width=w)
    # Clear the opening segment on the bottom stroke between t_left and t_right
    sd.rectangle((t_left[0] + 2, bottom - w - 2, t_right[0] - 2, bottom + 2), fill=(0, 0, 0, 0))
    # Draw crisp tail lines + rounded joints
    sd.line([t_left, t_tip, t_right], fill=color, width=w, joint="curve")
    for pt in (t_left, t_tip, t_right):
        sd.ellipse((pt[0] - r_cap, pt[1] - r_cap, pt[0] + r_cap, pt[1] + r_cap), fill=color)

    # Question prompt bars inside bubble
    sd.rounded_rectangle((106, 106, 218, 126), radius=10, fill=color)
    sd.rounded_rectangle((106, 148, 178, 168), radius=10, fill=color)
    sd.ellipse((196, 146, 220, 170), fill=color)

    return Image.alpha_composite(img, stroke_layer)


def draw_me(color, active=False):
    img = new_canvas()
    w = 20 if active else 17
    if active:
        fill_layer = new_canvas()
        fd = ImageDraw.Draw(fill_layer)
        fd.rounded_rectangle((78, 56, 250, 266), radius=28, fill=(*color[:3], 38))
        img = Image.alpha_composite(img, fill_layer)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((78, 56, 250, 266), radius=28, outline=color, width=w)
    for ny in (104, 160, 216):
        d.line((58, ny, 96, ny), fill=color, width=16)
        d.ellipse((58 - 8, ny - 8, 58 + 8, ny + 8), fill=color)
    d.ellipse((138, 98, 194, 154), outline=color, width=16, fill=color if active else None)
    d.arc((116, 164, 216, 246), start=200, end=340, fill=color, width=18)
    return img


PALETTES = {
    "light": {
        "idle": (132, 141, 154, 255),
        "active": (19, 34, 56, 255),
    },
    "dark": {
        "idle": (122, 137, 158, 255),
        "active": (232, 180, 84, 255),
    },
}

ICONS = [
    ("search", draw_search),
    ("selfcheck", draw_selfcheck),
    ("parent", draw_parent),
    ("me", draw_me),
]

for theme, colors in PALETTES.items():
    for name, fn in ICONS:
        save_icon(fn(colors["idle"], active=False), f"{name}-{theme}.png")
        save_icon(fn(colors["active"], active=True), f"{name}-{theme}-active.png")

print(f"Regenerated {len(list(OUT_DIR.glob('*.png')))} clean icons in {OUT_DIR}")
