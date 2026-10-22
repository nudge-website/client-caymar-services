# Lint: caymar-services

**0 errors, 0 warnings, 0 info**

Clean.

Errors before: 0. Errors after: 0. The mechanical pass (`scripts/lint.py caymar-services`) was clean on the first run and again after the one fix below, with the site rebuilt (30 pages, 3.59s) in between.

## Fixes applied (1)

- `preflight-form-states` | `site/src/components/ui/RequestForm.astro:155` (submit handler) | no sending state, a second press while the POST was in flight sent the lead twice -> `.rq-send` disabled and `aria-busy="true"` on the form until the response, restored in `finally`; `.rq-send:disabled` style (opacity 0.6, cursor progress). No words added, so no content change.

## Warnings accepted (0)

None raised.

## Back to build (0)

None.

## Pre-flight (taste §14, with evidence)

- [x] Design read, dials and system match `direction.md`: dials 4/3/4 and no scroll reveals (grep for IntersectionObserver and scroll listeners under `site/src`: none); tokens are MASTER roles with the client's navy #0B1F3A and gold #D4A72C (`styles/tokens.css:23-38`); Libre Franklin and Public Sans (`tokens.css:41-42`).
- [x] Theme lock: one light theme (`tokens.css` `--color-background #f8fafc`); the navy bands are the direction's stated "navy bands for weight" in Pristine Light Mode, not a mode flip; no `data-theme` or dark mode anywhere.
- [x] Colour lock: gold is a fill everywhere (`.action`, `tokens.css:198`), gold-ink #8A6A12 the only gold as text on light. Shape lock: one radius `--radius: 4px` (`tokens.css:72`); the only literal radius is `RouteSwitch.astro:258` 50% on the radio dot, and `RequestSection.astro:130,144` use `var(--radius)` on two corners.
- [x] Hero: four text elements (h1, lede, action, call link) in `sections/home-hero.astro:40-50`; headline set to two lines at 1440 (`home-hero.astro` comment and clamp at the 900px query); no top padding, the hero is image first under the bar.
- [x] Section-layout repetition: ten families in ten sections on home, none adjacent twice, no consecutive splits (`pages/index.astro` header comment, matching direction's home table).
- [x] Split-header ban: `ui/SplitHead.astro` pairs the h1, line, actions and licence with a framed photograph (1.15fr / 1fr at `:200`), not a big headline with a floating paragraph.
- [x] Bento: `sections/roof-inspections-checked.astro` 3 by 2 for six items checked (`:96`), cell count equals item count.
- [x] Long lists use real components: `ui/RuledIndex.astro`, `ui/FactTable.astro`, `ui/Accordion.astro`, `ui/Timeline.astro`.
- [x] Logo wall: none on the site.
- [x] Motion claimed equals motion shown: hover and focus at 180ms, the who pays fade-through at 240ms (`ui/RouteSwitch.astro`), accordion open (`ui/Accordion.astro:95`, `sections/storm-damage-questions.astro:95`); reduced motion collapses all (`tokens.css` final block).
- [x] Form states: empty and invalid (per field `.rq-err` with `aria-live`, `RequestForm.astro:105,117`), sending (added above), sent (`.rq-done` role status), error (`.rq-fail` role alert).
- [x] One design system: Astro components only, Phosphor icons only (`astro-icon` `ph:`), no component library.
- [x] Copy self-audit: every string comes from `site/src/content/` (lint `inline-prose` clean); `reports/verify/summary.md` reports 0 high, 0 medium.
- [x] No `filter` anywhere in CSS (grep: the only matches are JavaScript `Array.filter`).
- [x] Fixed bar cleared: `ui/SiteHeader.astro:71` is fixed and `layouts/Base.astro:76` pads the page by `--rail-h` (104px, 72px from 1024px); `scroll-padding-top` set for anchors (`tokens.css:101`).
- [x] No decorative image behind text: the hero panel is solid navy beside, not over, the photograph (`home-hero.astro` comment, `.hero-panel`).
- [x] Reveal cues hold: there are no scroll reveals at motion 3; the switch panels are driven by the checked radio, not by viewport.
- [x] Row tracks shared: `.rq-field` uses `grid-template-rows: subgrid` spanning four rows (`RequestForm.astro` `.rq-field`), so side by side labels and inputs align by construction.
