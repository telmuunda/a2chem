"""Build the web app into docs/ (what GitHub Pages serves).
Usage: python3 build.py
  src/shell.html + src/app.css + brand/tokens.css + src/fonts + data/*.js  ->  docs/index.html (single page, all content inline)
  brand/brand.html            ->  docs/brand.html (visual brand kit)
  src/pwa/*                   ->  docs/ (manifest, icons, service worker with a content-hash version)
"""
import pathlib, hashlib, json, shutil
root = pathlib.Path(__file__).parent
docs = root / "docs"
shell = (root / "src/shell.html").read_text()
tokens = (root / "brand/tokens.css").read_text()
fonts = (root / "src/fonts/fonts.css").read_text()
appcss = (root / "src/app.css").read_text()
brandcss = (root / "brand/brand-base.css").read_text()
def inline(t):
    return t.replace("/*@FONTS*/", fonts).replace("/*@TOKENS*/", tokens).replace("/*@CSS*/", appcss).replace("/*@BRAND*/", brandcss)
shell = inline(shell)
chs = ["ch19","ch20","ch21","ch22","ch23","ch24","ch25","ch26","ch27","ch28","ch29","ch30","chP2"]
order = chs + ["ex"+c[2:] for c in chs] + ["synoptic","wording","definitions","reactions"]
parts = ["window.A2={chapters:[],reactions:[],exams:{},synoptic:[],wording:[],defs:[]};"]
for name in order:
    f = root / "data" / f"{name}.js"
    if f.exists():
        parts.append(f"/* {name} */\n" + f.read_text())
data = "\n".join(parts)
assert "</script" not in data.lower()

# The shell is a fragment: <head> items + CSS, then body markup. Wrap it into a full document.
head_part, sep, body_part = shell.partition('<header class="top">')
assert sep, "header marker not found in shell.html"
HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Notes, drills and exam-style practice for Cambridge 9701 A Level Chemistry (A2).">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="A2 Chemistry Companion">
<meta property="og:description" content="Notes, drills and exam-style practice for Cambridge 9701 A Level Chemistry (A2). Works offline.">
<meta property="og:type" content="website">
<link rel="preload" href="fonts/sofia-sans-400-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/sofia-sans-xc-600-900.woff2" as="font" type="font/woff2" crossorigin>
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="A2 Chem">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
'''
SW_REG = '''<noscript>This app needs JavaScript.</noscript>
<script>
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0)
  addEventListener("load", function(){ navigator.serviceWorker.register("sw.js").catch(function(){}); });
</script>
</body>
</html>
'''
html = HEAD + head_part + "</head>\n<body>\n" + sep + body_part.replace("<!--DATA-->", "<script>\n" + data + "\n</script>") + SW_REG
assert "<!--DATA-->" not in html

if docs.exists(): shutil.rmtree(docs)
shutil.copytree(root / "src/pwa", docs, ignore=shutil.ignore_patterns("sw.js"))
shutil.copytree(root / "src/fonts", docs / "fonts", ignore=shutil.ignore_patterns("fonts.css"))
(docs / "brand.html").write_text(inline((root / "brand/brand.html").read_text()))
(docs / "index.html").write_text(html)
(docs / "a2chem-brand.css").write_text(fonts + "\n" + tokens + "\n" + brandcss)
(docs / ".nojekyll").write_text("")
version = hashlib.sha1(html.encode()).hexdigest()[:10]
core = ["./", "index.html", "brand.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg"] + sorted("fonts/" + f.name for f in (docs / "fonts").glob("*.woff2"))
(docs / "sw.js").write_text((root / "src/pwa/sw.js").read_text().replace("__VERSION__", version).replace("__CORE__", json.dumps(core)))

# sanity: every file the service worker or manifest points at must exist
m = json.loads((docs / "manifest.webmanifest").read_text())
for i in m["icons"]: assert (docs / i["src"]).exists(), i["src"]
import re
for f in core:
    assert f == "./" or (docs / f).exists(), f
assert "/*@" not in html and "/*@" not in (docs / "brand.html").read_text(), "unreplaced marker"
assert "fonts.googleapis" not in html
print(f"built docs/index.html {len(html)} bytes, sw version {version}; chapters:", [n for n in order if (root/'data'/f'{n}.js').exists()][:13])
