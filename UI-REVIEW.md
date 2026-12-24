# A2 Chem — UI review (for Claude Code)

> Superseded: this reviewed the version 1 design. The site has since been redesigned; see `BRANDKIT.md`.

Rendered at 375 / 768 / 1440 px, light and dark; clicked into Ch 19. Not tested: keyboard focus, largest text size, Drills / Exam / Reaction map / Review queue screens.

**Purpose:** study companion for Cambridge 9701 A2 Chemistry, phone-first. Main task: start/continue the next chapter and finish its drills.
**Rules to follow:** `BRANDKIT.md` and `brand/tokens.css`. Edit `src/` (and `data/` if needed), then run `npm run build` (output goes to `docs/`) and `npm run check`. Do not hand-edit `docs/`.

## Must fix

1. **Tap targets under 44 px.** 33 of 52 controls on the phone are too small: nav links are 32 px high (Overview, Reaction map, chapter rows), the "Chapters" button is 36 px, "Skip to content" is 38 px.
   Fix: in `src/app.css`, add `min-height: 44px` to nav links and `.btn` under `@media (pointer: coarse)`; make the "Chapters" button 44 px. Desktop may stay compact.
2. **Sticky chapter tab bar leaks content.** On chapter pages the Notes / Exam / Drills tabs stick about 52 px from the top, but the app header has scrolled away, so page text shows in the strip above the tabs.
   Fix: set the tab bar to `top: 0` (or keep the header sticky and use its real height as the offset) and give the tab bar the page background.
3. **Text below the brand minimum.** 147 text elements render under 12.5 px; the kit sets 14.5 px minimum body text. Seen in mono labels, sidebar counts and table headers.
   Fix: raise mono labels to at least 12 px and anything a student must read to 14.5 px. Only uppercase micro-labels may stay small.

## Should fix

4. **Home puts reading before doing.** The intro is about 7 lines on a phone; "Start: Ch 19" is below it and "How to use this" is below the fold.
   Fix: shorten the intro to two lines. For returning students show "Continue: Ch N" with progress (the 0/14 counts) at the top.
5. **Buttons stack unevenly on phones.** The two home buttons have different widths and are left-aligned.
   Fix: make both full width on narrow screens, or put them in a two-column row.
6. **Cramped tables on phones.** The Ch 19 definitions table squeezes three columns into 375 px; cells wrap to four or five lines.
   Fix: let tables scroll sideways inside their card, or stack each row (term, then definition, then sign) on narrow screens.
7. **Dark-mode "Start" button is the loudest thing on screen** next to the near-white heading.
   Fix: keep the button, soften the heading (`--ink` at about 92% opacity) or reduce display weight in dark mode.

## Nice to have

8. Merge the topic-colour strip and its dot legend (put counts on the strip, drop the legend). Saves about 60 px on phones.
9. Fade or remove the background dot grid behind long reading text, at least on phones.
10. After the first visit, collapse "How to use this" to a one-line link.

## Already good (don't regress)

Hierarchy and type (Fraunces / Plex), topic-colour system, no horizontal overflow at any width, careful dark mode, labelled buttons, sidebar on desktop and a bar with a "Chapters" button on phones.

## Suggested order

Fix 1, 2 and 3 first, then 4 and 5 together. Re-check at 375 and 1440 px in light and dark after each.
