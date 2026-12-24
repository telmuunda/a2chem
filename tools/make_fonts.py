"""Build src/fonts from upstream Sofia Sans and Noto Sans Math (all SIL OFL 1.1).
Needs: pip install fonttools brotli
Usage: python3 tools/make_fonts.py <dir containing the upstream .ttf files>
  SofiaSans.ttf         github.com/google/fonts ofl/sofiasans/SofiaSans[wght].ttf
  SofiaSans-Italic.ttf  github.com/google/fonts ofl/sofiasans/SofiaSans-Italic[wght].ttf
  SofiaXC.ttf           github.com/google/fonts ofl/sofiasansextracondensed/SofiaSansExtraCondensed[wght].ttf
  NotoMath.ttf          github.com/google/fonts ofl/notosansmath/NotoSansMath-Regular.ttf

Sofia Sans has no superscript/subscript plus and minus, so "a2chem-charges" draws them from its own + and - glyphs.
Without this, every ion charge (Cu2+, SO4 2-) falls back to whatever font the device has."""
import sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "src/fonts"
out.mkdir(parents=True, exist_ok=True)
for f in out.glob("*.woff2"): f.unlink()

TEXT = (set(range(0x20, 0x7F)) | set(range(0xA0, 0x180)) | set(range(0x370, 0x3D0)) | set(range(0x2010, 0x2028))
        | set(range(0x2070, 0x209D)) | {0x2030, 0x2039, 0x203A, 0x20AC, 0x2190, 0x2191, 0x2192, 0x2193, 0x2194,
        0x2206, 0x2211, 0x2212, 0x221A, 0x221E, 0x2248, 0x2260, 0x2264, 0x2265, 0x25CA, 0x25CB, 0x25CF, 0x2460, 0x2461, 0x2462, 0x2463})
MATH = [0x2032, 0x21C4, 0x21CC, 0x221B, 0x221D, 0x2261, 0x226A, 0x226B, 0x2296, 0x29B5]
CHARGES = {0x207A: ("plus", 0x2074), 0x207B: ("minus", 0x2074), 0x208A: ("plus", 0x2084), 0x208B: ("minus", 0x2084), 0x2099: ("n", 0x2084)}

def save(font, unicodes, name):
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "liga", "tnum", "lnum", "sups", "subs", "frac"]
    s = subset.Subsetter(o); s.populate(unicodes=unicodes); s.subset(font)
    font.flavor = "woff2"; font.save(out / name)

save(instancer.instantiateVariableFont(TTFont(src / "SofiaSans.ttf"), {"wght": (400, 700)}), TEXT, "sofia-sans-400-700.woff2")
save(instancer.instantiateVariableFont(TTFont(src / "SofiaSans-Italic.ttf"), {"wght": 400}), TEXT, "sofia-sans-italic-400.woff2")
save(instancer.instantiateVariableFont(TTFont(src / "SofiaXC.ttf"), {"wght": (600, 900)}), TEXT, "sofia-sans-xc-600-900.woff2")
save(TTFont(src / "NotoMath.ttf"), MATH, "a2chem-math.woff2")

# charges: scale + - n to the size of Sofia's own superior/inferior 4 and centre them on it
f = instancer.instantiateVariableFont(TTFont(src / "SofiaSans.ttf"), {"wght": 650})
cmap, gs = f.getBestCmap(), f.getGlyphSet()
def bounds(g):
    p = BoundsPen(gs); gs[g].draw(p); return p.bounds
table = [t for t in f["cmap"].tables if t.isUnicode()]
for cp, (base, ref) in CHARGES.items():
    b = cmap[{"plus": 0x2B, "minus": 0x2212, "n": 0x6E}[base]]
    x0, y0, x1, y1 = bounds(b); rx0, ry0, rx1, ry1 = bounds(cmap[ref]); s = .68
    dy = (ry0 - y0 * s) if base == "n" else (ry0 + ry1) / 2 - (y0 + y1) / 2 * s
    pen = TTGlyphPen(None); side = 30
    gs[b].draw(TransformPen(pen, (s, 0, 0, s, side - x0 * s, dy)))
    name = f"uni{cp:04X}"
    f.setGlyphOrder(f.getGlyphOrder() + [name]) if name not in f.getGlyphOrder() else None
    f["glyf"][name] = pen.glyph(); f["hmtx"][name] = (round((x1 - x0) * s + 2 * side), side)
    for t in table: t.cmap[cp] = name
save(f, list(CHARGES), "a2chem-charges.woff2")

R = lambda cps: ",".join(f"U+{c:04X}" for c in cps)
face = lambda fam, file, w, style="normal", rng=None: (
    f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:{w};font-display:swap;"
    f"src:url(fonts/{file}) format('woff2');" + (f"unicode-range:{rng};" if rng else "") + "}")
TXT_RANGE = R(sorted(c for c in [0x2070, *range(0x2074, 0x207A), *range(0x2080, 0x208A)])) + ",U+0020-007E,U+00A0-017F,U+0370-03CF,U+2010-2027,U+2030,U+2039-203A,U+20AC,U+2190-2194,U+2206,U+2211-2212,U+221A,U+221E,U+2248,U+2260,U+2264-2265,U+25CA-25CF,U+2460-2463"
css = ["/* self-hosted fonts, SIL Open Font License 1.1: Sofia Sans, Sofia Sans Extra Condensed, Noto Sans Math (subset). Built by tools/make_fonts.py */",
       face("Sofia Sans", "sofia-sans-400-700.woff2", "400 700", rng=TXT_RANGE),
       face("Sofia Sans", "sofia-sans-italic-400.woff2", "400", "italic", TXT_RANGE),
       face("Sofia Sans XC", "sofia-sans-xc-600-900.woff2", "600 900", rng=TXT_RANGE),
       face("A2 Symbols", "a2chem-charges.woff2", "400 900", rng=R(CHARGES)),
       face("A2 Symbols", "a2chem-math.woff2", "400 900", rng=R(MATH))]
(out / "fonts.css").write_text("\n".join(css) + "\n")
print(len(list(out.glob("*.woff2"))), "font files,", sum(p.stat().st_size for p in out.glob("*.woff2")) // 1024, "KB")
