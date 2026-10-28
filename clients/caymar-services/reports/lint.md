# Lint: caymar-services

**0 errors, 0 warnings, 0 info**

Clean. (`python3 scripts/lint.py caymar-services`, 2026-10-28, run on the "janney" option the client chose.)

Errors before: 0. Errors after: 0.

## Fixes applied

None. The mechanical pass returned nothing to fix.

## Warnings accepted

None. No warnings were raised.

## Back to build

None.

## Pre-flight (taste §14, items lint cannot see)

- [x] **Design read, dials, design system match `direction.md`.** Tokens in `site/src/styles/tokens.css` are the direction's black #0E0E0E, orange #F07C1B, ink #B84A08, steel, concrete; fonts Oswald Variable and Archivo Variable (`tokens.css` `--font-head`, `--font-body`), self hosted. Motion stays at dial 3: hover and focus transitions (`--dur-state` 160ms), one hero rise (`.rise`), the switch and the accordion. No scroll reveals.
- [x] **Page theme lock.** The theme is light (`direction.md` `theme: light`) with hard black bands, which is the direction's committed paradigm ("Hard banded light and dark"). The black bands are the shared `.on-black` / `.on-navy` class in `tokens.css`, not a section flipping to its own mode.
- [x] **Colour lock and shape lock.** One accent: orange as fill and text on black, its ink #B84A08 as text on light grounds (`tokens.css` colour roles). One radius: `--radius: 0px`. A search of `site/src` for a non zero `border-radius` returned nothing.
- [x] **Hero.** `home-hero.astro`: four text elements (place kicker, h1, lede, licence line) plus the two actions. Top padding at desktop is `--space-3xl` (4.5rem), under 6rem. Headline is two lines at 1440 in `reports/verify/home/screenshots/desktop-1440.png`: the lead, then the clause after the comma set in orange as its own line, by design.
- [x] **Section-layout repetition.** `pages/index.astro`: hero (full bleed), process (rhythm timeline), credentials (licence band), jobs (ruled index / cards), paid (route switch), work (layered frames), areas (county split), checklist (signup band), request (form split), divisions (one line). Ten families, no two adjacent the same, no image and text splits in a row.
- [x] **Split-header ban.** The hero stacks its headline and lede in one column (`.hero-copy`). Section heads in `SplitHead.astro` pair the headline with a framed photograph, not a floating right paragraph.
- [x] **Bento.** The inspection bento on `/roofing/roof-inspections/` is 3 by 2 for six checked items (`roof-inspections-checked.astro`, content `roof-inspections.yaml`): cell count equals item count.
- [x] **Long lists use a real component.** The service lists use `RuledIndex.astro`, the questions `Accordion.astro`, facts `FactTable.astro`, steps `Timeline.astro`.
- [x] **Logo wall.** None on the site.
- [x] **Motion claimed equals motion shown.** Hero rise (entrance only, transform and opacity, inside `prefers-reduced-motion: no-preference` in `tokens.css`); who pays fade-through (`RouteSwitch.astro`, the signature move); accordion expansion (the questions); hover and focus states. Each matches a line in `direction.md` "Variation commitments" / "Dials".
- [x] **Form states.** `RequestForm.astro`: per field invalid state (`aria-invalid`, line 147), a sending state added at the 2026-10-22 pre-flight (line 159), the error message from `site.yaml` `form_error` in a `role="alert"` block (line 124), and the sent state.
- [x] **One design system.** One token file, Phosphor icons only (`ph:` via astro-icon), no component library.
- [x] **Copy self-audit.** Words are data under `site/src/content/`; lint's dash, placeholder and generic name rules passed on them, and the hero, bar and form strings were read once in source. No broken phrases found.
- [x] **No animated `filter`.** A search of `site/src` for `filter` found only JavaScript `Array.filter` calls and a comment; the hero fade is a gradient overlay (`home-hero.astro` `.hero-shot::after`).
- [x] **Fixed bar cleared.** The bar is `position: fixed`, height `--rail-h` (112px, 84px from 1024px); `Base.astro` line 112 pads `main` by `var(--rail-h)` and `html` has `scroll-padding-top: calc(var(--rail-h) + 1rem)`.
- [x] **No decorative image behind a text block.** The hero photograph sits to the right (from 900px `inset: 0 0 0 32%`) and dissolves into black under the type; under 900px it sits above the text. It is the subject photograph, not decoration.
- [x] **Reveal cues hold.** The only entrance is `.rise` with `animation-fill-mode: both`; nothing fades out on scroll (no IntersectionObserver or scroll listener in `site/src`).
- [x] **Row tracks align.** The form fields sit in shared grid rows in `RequestForm.astro`; the 1440 and 390 contact screenshots in `reports/verify/contact/screenshots/` show matching top edges for paired fields (first and last name, city and zip).
