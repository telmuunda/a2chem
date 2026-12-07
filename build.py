"""Build the web app into docs/ (what GitHub Pages serves).
Usage: python3 build.py
  src/shell.html + data/*.js  ->  docs/index.html (single page, all content inline)
  src/pwa/*                   ->  docs/ (manifest, icons, service worker with a content-hash version)
"""
import pathlib, hashlib, json, shutil
root = pathlib.Path(__file__).parent
docs = root / "docs"
shell = (root / "src/shell.html").read_text()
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
shell = shell.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "")
head_part, sep, body_part = shell.partition('<div class="topbar">')
assert sep, "topbar marker not found in shell.html"
HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Notes, drills and exam-style practice for Cambridge 9701 A Level Chemistry (A2).">
<meta name="theme-color" content="#F3F6F5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1315" media="(prefers-color-scheme: dark)">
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
(docs / "index.html").write_text(html)
(docs / ".nojekyll").write_text("")
version = hashlib.sha1(html.encode()).hexdigest()[:10]
(docs / "sw.js").write_text((root / "src/pwa/sw.js").read_text().replace("__VERSION__", version))

# sanity: every file the service worker or manifest points at must exist
m = json.loads((docs / "manifest.webmanifest").read_text())
for i in m["icons"]: assert (docs / i["src"]).exists(), i["src"]
import re
for f in re.findall(r'"([^"]+)"', re.search(r"CORE = \[(.*?)\]", (docs/"sw.js").read_text()).group(1)):
    assert f == "./" or (docs / f).exists(), f
print(f"built docs/index.html {len(html)} bytes, sw version {version}; chapters:", [n for n in order if (root/'data'/f'{n}.js').exists()][:13])
