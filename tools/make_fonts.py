"""Copy self-hosted fonts (latin, latin-ext, greek subsets) into src/fonts and write src/fonts/fonts.css.
Usage: npm i @fontsource-variable/fraunces @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono  (in any scratch dir)
       python3 tools/make_fonts.py <path-to-that-node_modules>"""
import sys, re, shutil, pathlib
nm = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "src/fonts"
if out.exists(): shutil.rmtree(out)
out.mkdir(parents=True)
KEEP = ("latin", "latin-ext", "greek")
jobs = [("@fontsource-variable/fraunces", ["wght.css"]),
        ("@fontsource/ibm-plex-sans", ["400.css", "500.css", "600.css", "400-italic.css"]),
        ("@fontsource/ibm-plex-mono", ["400.css", "500.css"])]
css = ["/* self-hosted fonts: Fraunces (variable), IBM Plex Sans, IBM Plex Mono — SIL Open Font License 1.1 */"]
for pkg, files in jobs:
    base = nm / pkg
    for f in files:
        txt = (base / f).read_text()
        for block in re.findall(r"/\*.*?\*/\s*@font-face\s*\{.*?\}", txt, flags=re.S):
            name = re.search(r"/\*\s*(.*?)\s*\*/", block).group(1)
            subset = next((s for s in KEEP if re.search(rf"-{s}-\d|-{s}-wght", name)), None)
            if not subset: continue
            m = re.search(r"url\(\./files/([^)]+\.woff2)\)", block)
            shutil.copy(base / "files" / m.group(1), out / m.group(1))
            block = re.sub(r"src:.*?;", f"src: url(fonts/{m.group(1)}) format('woff2');", block, flags=re.S)
            css.append(block)
(out / "fonts.css").write_text("\n".join(css) + "\n")
n = len(list(out.glob("*.woff2")))
print(n, "font files,", sum(p.stat().st_size for p in out.glob("*.woff2")) // 1024, "KB")
