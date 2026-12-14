"""Generate PWA icons into src/pwa/icons (run once; outputs are committed).
Usage: python3 tools/make_icons.py"""
import math, pathlib
from PIL import Image, ImageDraw
out = pathlib.Path(__file__).resolve().parent.parent / "src/pwa/icons"
out.mkdir(parents=True, exist_ok=True)
BG, FG, DOT = (91, 43, 166), (255, 255, 255), (242, 169, 59)   # --brand, white, --endpoint

def draw(size, radius_frac, hex_frac):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if radius_frac: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius_frac), fill=BG)
    else: d.rectangle([0, 0, S, S], fill=BG)
    c, R = S / 2, S * hex_frac
    pts = [(c + R * math.cos(math.radians(60 * i - 30)), c + R * math.sin(math.radians(60 * i - 30))) for i in range(6)]
    w = int(S * 0.045)
    d.line(pts + [pts[0], pts[1]], fill=FG, width=w, joint="curve")
    for p in pts:
        d.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=FG)
    r2 = R * 0.52
    d.ellipse([c - r2, c - r2, c + r2, c + r2], outline=FG, width=int(S * 0.03))
    rd = S * 0.05 * (hex_frac / 0.32)
    d.ellipse([c - rd, c - rd, c + rd, c + rd], fill=DOT)
    return im.resize((size, size), Image.LANCZOS)

for n in (192, 512):
    draw(n, 0.22, 0.32).save(out / f"icon-{n}.png")
    draw(n, 0, 0.27).save(out / f"maskable-{n}.png")
draw(180, 0, 0.30).convert("RGB").save(out / "apple-touch-icon.png")
draw(32, 0.22, 0.34).save(out / "favicon-32.png")
# icon.svg = brand/logo-mark.svg (same geometry)
print("icons written to", out)
