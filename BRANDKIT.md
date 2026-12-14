# A2 Chem — brand kit v1

Visual version: `docs/brand.html` (open the published site and add `/brand.html`). Tokens (single source of truth): `brand/tokens.css`.

**Idea: "Colours from the bench."** Permanganate violet is the brand. Each topic area borrows the colour of its own chemistry. Cream paper, aubergine ink, one soft serif. Reads on a phone first.

## Logo
| Item | Rule |
|---|---|
| Mark | Benzene hexagon + inner ring + one amber "end-point" drop |
| Versions | Tile (violet), tile on dark (light violet), white-on-violet, mono (`currentColor`) |
| Files | `brand/logo-mark.svg`, `brand/logo-mark-mono.svg`, PNG icons from `tools/make_icons.py` |
| Clear space | Quarter of the tile width on every side |
| Minimum | Tile 24 px (favicon 16 px). Lockup 96 px wide |
| Never | Recolour, outline, stretch, or use the amber drop as text/button colour |

## Colour (light → dark), all text pairs ≥ 4.5:1
| Role | Token | Light | Dark |
|---|---|---|---|
| Brand · actions, links, active | `--brand` | `#5B2BA6` | `#B79CFF` |
| Page / card / well | `--paper` `--surface` `--sunk` | `#F7F4EC` `#FFFFFF` `#EFEBDF` | `#130F20` `#1C172D` `#251F3A` |
| Text / secondary | `--ink` `--muted` | `#1B1633` `#5E5873` | `#EEE9FA` `#A9A1C2` |
| Physical · copper(II) blue | `--phys` | `#1F5FB0` | `#7FB0FF` |
| Inorganic · dichromate orange | `--inorg` | `#B8501A` | `#F0A064` |
| Organic · nickel green | `--org` | `#17784A` | `#5FD39A` |
| Analysis · cobalt aqua | `--anal` | `#0B7285` | `#55C7D9` |
| Practical · graphite | `--prac` | `#625C70` | `#B1AAC4` |
| Exam trap · phenolphthalein | `--trap` | `#B4175A` | `#FF86B3` |
| Status got / shaky / missed | `--got` `--shaky` `--miss` | `#17784A` `#8F5F00` `#B3261E` | `#5FD39A` `#E8BB55` `#FF8A7E` |
| Mark detail only | `--endpoint` | `#F2A93B` | `#F2A93B` |

## Type (self-hosted, SIL OFL)
| Use | Font | Notes |
|---|---|---|
| Headings | Fraunces 600–650 | H1 clamp 30–46 px, H2 24 px |
| Body | IBM Plex Sans 400/500/600 | 16 px, line-height 1.62 |
| Labels, numbers, chemistry data | IBM Plex Mono 400/500 | 11.5–14 px, uppercase labels +0.09em |

## Shape and space
Radius 8 / 12 / 18. Card = hairline border + soft shadow + topic-colour top stripe. Outer margin 16 px on phones, 880 px reading column. Minimum body text 14.5 px.

## Templates (share cards, specimens on the brand page)
| Name | Ratio | Focal point | Stripe |
|---|---|---|---|
| Definition card | 1:1 · 1080² | the term | topic colour |
| Exam-trap card | 4:5 · 1080×1350 | one-line rule | `--trap` |
| Milestone card | 4:5 | "Chapter n: x / y" | topic colour |
| Site preview | 1.91:1 · 1200×630 | name + mark | five-colour strip |

Swap text and stripe colour, keep the frame. Export by screenshotting the specimen (see `tools/make_og.js` for the preview image).

## Hierarchy and legibility checklist
- One focal point per screen or card
- Max two typefaces, max two display weights
- Text contrast ≥ 4.5:1 in light and dark; never colour alone for right/wrong
- If it does not read on a phone, it does not ship
- Violet for actions and "you are here"; topic colours for topics only

## Honest ceiling
A kit gets a first draft roughly 80% on-brand; a human eye finishes anything shared widely.
