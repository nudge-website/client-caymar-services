# Verify review: caymar-services

Run 2026-10-29, `node scripts/verify.mjs caymar-services` (multi-page grammar, no scroll harness).
Totals: 2 high, 25 medium, 36 low, 0 console errors across 19 routes x 6 viewports.

## Findings

- High: H-01. Home, "Start from what is happening to your roof" cards: the card links show no focus ring on the link itself. The keyboard walk reproduced it in the same run (4 of 59 stops without a ring: "A storm just came through", "You are not sure what it needs", "It leaks in one place", plus one more at 360/390), so it counts as confirmed. Cause: `site/src/components/sections/home-jobs.astro:134-141` sets `outline: none` on `.job h3 a:focus-visible` and puts the ring on the card through `.job:has(a:focus-visible)`. The harness reads the focused element and finds nothing, and the ring it moves to the card is not detected. Shared `RuledIndex.astro` keeps the global ring on the link, and every other route reconciled to 0 missing rings. Fix (build, one style block): delete the `outline: none` rule so the link keeps the global `:focus-visible` ring from `tokens.css:173`. The card ring can stay. Then rerun verify. (reports/verify/home/report.md, reports/verify/home/screenshots/desktop-1440.png)
- High: H-01 again at tablet, laptop and desktop widths (4 of 25 sampled). Same cause, same fix.
- Medium: approximate contrast, about 9 of 120 sampled text nodes on / and 1 to 3 on other routes are flagged below AA by the heuristic sampler. It is approximate, and the main suspect is the orange ink on concrete and the muted grey on black at small size (direction.md:101 gives 4.66:1 for orange ink on concrete, which passes). Build should check the flagged nodes when it fixes H-01. (reports/verify/*/report.md)
- Medium: 1 tap target under 44x44 on / at 360 and 390. Probably the consent checkbox in the request form, whose label is the real target. Confirm while fixing H-01.
- Medium: privacy policy and terms of use have 3 mediums each (long legal text pages, contrast and tap target heuristics). (reports/verify/privacy-policy/report.md, reports/verify/terms-of-use/report.md)
- Low: 2 per route on every inner page, from the harness heuristics, none visible in the screenshots.
- Low: the home "Roofs we have finished" gallery shows two outlined placeholder slots waiting for Caymar's own job photographs. This is intended and marked as placeholder, and it stays listed for delivery. (reports/verify/home/screenshots/desktop-1440.png)

## Verified

- Zero console errors on 19 routes x 6 viewports (reports/verify/summary.json)
- Home at 390: hero headline, the action "Get a Free Roof Inspection" and the call link all sit in the first screen. Nav is one line. No blank sections, no overlap, the close is the request form with the call number (reports/verify/home/screenshots/mobile-390.png)
- Home at 1440: one system, black and orange with tall condensed capitals, one accent and square corners throughout. Section rhythm is even and the page ends on a decision, the form beside "Tell us about the roof." (reports/verify/home/screenshots/desktop-1440.png)
- Focus rings present on every other route (keyboard walks reconciled, 25 to 53 stops each, 0 missing; verify.mjs output)
- Every route builds and answers: 19 routes served from site/.vercel/output/static

## Not verified

- Frame smoothness was not re-measured this run. The server allows no ad hoc browser scripts. The previous run measured a 16.7ms median with 0% of frames over 32ms (criteria.md), and the build has no scroll reveals.
- Real phone video decode, autoplay, Low Power Mode, touch scrolling
- Real client images: the gallery placeholders and any generated images listed at build
- The after score: measured at deliver on the deployed site, not here
