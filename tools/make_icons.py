"""Generate PWA icons into src/pwa/icons from the geometry of brand/logo-mark.svg (outputs are committed).
Usage: python3 tools/make_icons.py   (needs Pillow)"""
import pathlib
from PIL import Image, ImageDraw
out = pathlib.Path(__file__).resolve().parent.parent / "src/pwa/icons"
out.mkdir(parents=True, exist_ok=True)
MAGENTA, BLACK, WHITE = (138, 15, 95), (0, 0, 0), (255, 255, 255)

def draw(size, scale=1.0):
    """scale < 1 pulls the tube towards the centre so maskable crops keep it; the rail always reaches the edges."""
    S = size * 4; u = S / 100
    X = lambda x: (50 + (x - 50) * scale) * u
    Y = lambda y: (50 + (y - 50) * scale) * u
    im = Image.new("RGB", (S, S), MAGENTA); d = ImageDraw.Draw(im)
    def tube(x0, x1, top, cy, r, fill):
        d.rectangle([X(x0), Y(top), X(x1), Y(cy)], fill=fill)
        d.ellipse([X(50 - r), Y(cy - r), X(50 + r), Y(cy + r)], fill=fill)
    d.rectangle([0, 0, S, Y(20)], fill=BLACK)
    tube(27, 73, 20, 65, 23, WHITE)
    tube(33, 67, 41, 65, 17, MAGENTA)
    d.ellipse([X(33), Y(37), X(67), Y(45)], fill=WHITE)
    return im.resize((size, size), Image.LANCZOS)

for n in (192, 512):
    draw(n).save(out / f"icon-{n}.png")
    draw(n, .74).save(out / f"maskable-{n}.png")
draw(180, .9).save(out / "apple-touch-icon.png")
draw(32).save(out / "favicon-32.png")
print("icons written to", out)
