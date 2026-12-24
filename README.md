# A2 Chemistry Companion

An installable, offline-capable study app for **Cambridge International A Level Chemistry (9701), A2 – Papers 4 and 5**.

- **Notes** for 13 chapters (19–30 + Paper 2 skills), written in mark-scheme wording, with tables, worked examples and mechanism diagrams
- **Quick drills** and **exam-style questions** per chapter, with marked solutions
- Synoptic set, mixed practice, review queue
- **Mark-scheme wording bank**, definitions tab, organic **reaction map**
- Laptop shortcuts on practice pages: **J/K** next/previous question, **H** hint, **S** answer, **1/2/3** got it / shaky / missed
- Progress is saved in your browser only (`localStorage`, key `a2chem-v1`); nothing is sent anywhere
- Works offline after the first visit; can be added to a phone or desktop home screen (PWA)

> Unofficial study aid. Not affiliated with or endorsed by Cambridge University Press & Assessment. Check facts against the syllabus and Data Booklet.

## Use it

Open the published site, then use your browser's **Install / Add to Home Screen**. It runs offline from the first load (fonts are bundled, nothing is fetched from third parties).

## Run locally

```bash
python3 -m http.server 8000 -d docs     # then open http://localhost:8000
```

## Edit and rebuild

```
src/shell.html     app markup + JS (routing, rendering, progress)
src/app.css        app styles (uses the brand tokens)
src/fonts/         self-hosted fonts (Sofia Sans, Noto Sans Math subset, SIL OFL)
brand/             brand kit: tokens.css (colours, type), brand-base.css, logos, brand.html
src/pwa/           manifest, service worker template, icons
data/chNN.js       chapter notes + drills      (A2.chapters.push({...}))
data/exNN.js       exam-style questions
data/synoptic.js, wording.js, definitions.js, reactions.js
tools/check.js     data + render checks (needs `npm i playwright` for the render part)
tools/make_icons.py regenerate icons (needs Pillow)
tools/make_fonts.py, tools/make_og.js  regenerate fonts / the 1200×630 preview image
docs/              BUILD OUTPUT – what GitHub Pages serves. Commit it.
```

```bash
python3 build.py        # src + data -> docs/
node tools/check.js     # must print: data problems: 0 / page errors: none / no OVERFLOW lines
```

Keep question and problem `id`s unchanged – they are the keys for saved progress.
CI (`.github/workflows/check.yml`) rebuilds and fails if `docs/` is out of date.

## Brand kit

Colours, type, logo and share-card templates are in [`BRANDKIT.md`](BRANDKIT.md) and, visually, at `/brand.html` on the published site. Change a colour once in `brand/tokens.css` and rebuild.

## Publish on GitHub Pages

1. Create a new repository on GitHub and push this folder to the `main` branch.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder: `/docs` → Save.**
3. Optional: upload `docs/og.png` under **Settings → General → Social preview**.
4. After about a minute the app is live at `https://<your-username>.github.io/<repo-name>/`.

All paths are relative, so it works under that sub-path. Each build gets a new service-worker cache version, so returning visitors pick up updates on their next visit.
