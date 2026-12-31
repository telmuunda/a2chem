"""Single-file build for the Claude artifact preview: fonts inlined as data: URIs, no service worker/manifest.
Usage: python3 tools/make_preview.py   ->  preview/index.html"""
import re, base64, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
docs = root / "docs"
h = (docs / "index.html").read_text()
def font(m):
    b = base64.b64encode((docs / m.group(1)).read_bytes()).decode()
    return f"url(data:font/woff2;base64,{b})"
h = re.sub(r"url\((fonts/[^)]+\.woff2)\)", font, h)
h = re.sub(r'<link rel="(manifest|icon|apple-touch-icon|preload)"[^>]*>\n?', "", h)
h = re.sub(r'<meta property="og:[^>]*>\n?', "", h)
h = h.replace("viewport-fit=cover", "")
h = h.replace('content="width=device-width, initial-scale=1, "', 'content="width=device-width, initial-scale=1"')
h = re.sub(r'<script>\nif \("serviceWorker".*?</script>\n', "", h, flags=re.S)
h = h.replace(' <a href="brand.html">Brand kit</a>', "")
h = h.replace("<title>A2 Chemistry Companion</title>", '<title>A2 Chemistry Companion</title>\n<meta name="claude:search" content="A revision app for Cambridge A Level Chemistry (9701) A2. Chapter notes with diagrams and worked examples, quick drills, exam-style questions with mark schemes, a reaction map, definitions and mark-scheme wording. Home page is a rack of test tubes that fill with progress; also called a chemistry study companion or flashcard and question bank.">',1)
assert "serviceWorker" not in h and "manifest" not in h and "fonts/" not in h
out = root / "preview"; out.mkdir(exist_ok=True)
(out / "index.html").write_text(h)
print(len(h) // 1024, "KB")
