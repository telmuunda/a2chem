# A2 Chem brand kit, version 2

See it rendered: `docs/brand.html` (`/brand.html` on the published site). Colours and type live in `brand/tokens.css`. For another page, load `docs/a2chem-brand.css` and keep `fonts/` beside it.

**Idea: hung from the rail.** A black rail holds test tubes. The site header is the rail, chapters are tubes, and the current page or tab hangs from it. Colour is always a solution you could name.

## The tube
- One tube per chapter. The solid liquid is the share of questions marked Got it. The paler layer above is Shaky plus Missed.
- The round base is always filled so an unstarted chapter still shows its topic. Zero starts at the lowest graduation.
- The meniscus curves down, as water does in glass.
- Always give the numbers in text or in the accessible name too.
- Tubes show progress. Never use one as decoration.

## Logo
A tube hanging from a black rail, on permanganate magenta. Files: `brand/logo-mark.svg`, `brand/logo-mark-mono.svg` (one colour), PNG icons from `tools/make_icons.py`. Keep a quarter of the tile clear on every side. Minimum 16 px. The rail always reaches both edges of the tile.

## Colour
| Role | Token | Light | Dark |
|---|---|---|---|
| Actions, links, current page: potassium manganate(VII) | `--brand` | `#8A0F5F` | `#F3A3D0` |
| Page, text | `--paper` `--ink` | `#FFFFFF` `#000000` | `#24150B` `#F9EEE1` |
| Glass tint for wells, secondary text | `--sunk` `--muted` | `#EAF1EF` `#4A5653` | `#3A2617` `#D3BCA5` |
| Physical: copper(II) sulfate | `--phys` | `#0A5FB4` | `#86BCFF` |
| Inorganic: potassium dichromate(VI) | `--inorg` | `#BF420A` | `#FF9D66` |
| Organic: nickel(II) | `--org` | `#14783F` | `#74D69A` |
| Analysis: copper(II) edta | `--anal` | `#0A7382` | `#6BD0DC` |
| Practical: graphite | `--prac` | `#4B5157` | `#C4C0BA` |
| Exam trap: hazard label | `--trap-bg` | `#FFD91F` | `#5A4300` |
| Got it, Shaky, Missed | `--got` `--shaky` `--miss` | `#14783F` `#8A5A00` `#BC1F1A` | `#74D69A` `#F0C25C` `#FF9A8E` |

Dark mode is an amber bottle, the brown glass used for reagents that light would spoil. The `--*-band` colours stay the same in both modes and always carry white text. Magenta is for actions; topic colours are for topics; yellow is for exam traps and search matches.

## Type
Sofia Sans for everything, Sofia Sans Extra Condensed for headings: close to the lettering printed on volumetric glassware. No third typeface, no serif, no monospace.

| Use | Setting |
|---|---|
| Page title | Extra Condensed 850, 44 to 84 px, line height 0.92 |
| Section heading | Extra Condensed 800, 28 px |
| Text | Sofia Sans 400, 17 px, line height 1.55, up to 68 characters |
| Smallest text | 14 px, and only for counts |

`A2 Symbols` adds ⁺ ⁻ ₊ ₋ ⇌ ⊖ ∝ ≫, which Sofia Sans lacks. It must stay first in the font stack or ion charges fall back to the device font.

## Layout
- Notes: heading in the left margin, text in one measure. Sections are divided by a 2 px black line, not boxed.
- Questions follow the exam paper: number at the left, `[marks]` at the right.
- Corners are 4 px. Only tubes and hanging tabs are round, and only at the bottom.
- Touch targets are at least 44 px.

## Avoid
- Cards, drop shadows, gradients, coloured side stripes
- All-caps labels, small labels above headings, facts strung together with dots
- Icons or symbols that repeat the word beside them
- Colour as the only sign of right or wrong

## Words
Sentence case. Plain verbs. A button says what it does and keeps its name: "Show mark scheme" becomes "Hide mark scheme". Say "question", not "problem". Use mark-scheme wording in notes and definitions.
