# Verify review: caymar-services

Run 2026-10-22. `node scripts/verify.mjs caymar-services` (multi-page grammar, no `--scroll`):
30 routes x 6 viewports (360 / 390 / 768 / 1024 / 1440 / 1920), harness totals
0 high, 0 medium, 57 low, 0 console errors (reports/verify/summary.md). Every
low is the same item: the harness's `el.focus()` focus sample, reconciled by a
real Tab walk that found a visible ring on every stop (24 to 58 stops per page,
0 missing). The 30 routes are 19 pages plus 11 old root addresses
(`/roof-repair/`, `/orange-county/` ...) that build a copy of the page and are
301 redirected by `site/vercel.json` on Vercel.

Screenshots read: mobile-390 and desktop-1440 for home, about, contact,
roofing, roof replacement, storm damage, financing, service areas, Seminole
County and privacy policy, sliced into readable tiles in
`reports/verify/review-tiles/`. The other service and county pages share those
templates (same heights per family in the harness output).

Verdict: **0 Blocker, 0 High.** The first run found 2 High (H-01, H-02 below),
both reproduced twice. The operator approved fixing both, and they were fixed
by the late defect path in CLAUDE.md (a direct patch to two files, each with a
comment saying what was measured, not a build re-run): `nav { min-width: 0 }`
in site/src/components/ui/SiteHeader.astro, and a JSON-LD block printed from
site.yaml in site/src/layouts/Base.astro. Then lint (0 errors, 0 warnings),
then verify.mjs again from step 1: 0 high, 0 medium, 57 low, 0 console
errors on 30 routes. Both fixes re-measured twice, below. Build and lint were
not re-advanced by this stage; that is the orchestrator's.

Resumed 2026-10-22 after the operator's answer. H-02 (structured data): the operator
approved "add it and recheck"; still absent in `site/dist` (0 ld+json on `/` and
`/contact/`), because build has not run since. H-01 reproduced a third time on
`/about/`: after setting `scrollLeft = 200` on both the `ul` and the `nav`, both
stay 0, the nav is 419px wide, and About's left edge stays at 385px (360 wide) and
386px (390 wide). This supersedes the earlier run's Low that read the row as
scrollable. Both items go to build together; verify then runs again from step 1.

## Findings

- Fixed (was High): **H-01. On phones the fifth menu link, About, is off the right edge of the screen and cannot be reached.** The nav row is 419px wide inside a 390px screen; About sits at 386 to 438px (4px visible at 390, none at 360, 28px at 414). The row is meant to scroll sideways (`overflow-x: auto`, SiteHeader.astro:123-131) but it never does: `ul.scrollLeft = 200` leaves it at 0 because the `<nav>` is a flex item with `flex: 1 0 100%` and the default `min-width: auto`, so it grows to its content (419px) instead of being held to the bar and letting the list scroll. The bar's `overflow` clips it, which is why the harness saw no page overflow. Breaks the "keep" criterion "the mobile menu opens cleanly with all eight sections reachable". Fix: `min-width: 0` on `nav` (or `max-width: 100%`) in `site/src/components/ui/SiteHeader.astro`, then confirm the row scrolls and About is reachable at 360 and 390; consider a fade edge so the scroll is discoverable. **Fixed:** measured twice after the patch, the nav is held to the bar (323px at 360, 352 at 390, 375 at 414), the list scrolls (scrollWidth 419, scrollLeft reaches 96/67/44), About lands on screen and is the element hit at its centre at 360, 390, 414, 768 and 1440, page width unchanged. (reports/verify/review-tiles/about-nav-390-fixed.png; before: reports/verify/review-tiles/about-nav-390.png, reports/verify/about/screenshots/mobile-390.png, reports/verify/about/screenshots/mobile-360.png)
- Fixed (was High): **H-02. No structured data on any page.** 0 occurrences of `application/ld+json` or `itemtype` in `site/dist`. The old site carried the phone and street address as structured data, the client was told that survives ("Keep", SEO, Local & AI Search), and brief.md:328 lists it. Fix: one JSON-LD block in `site/src/layouts/Base.astro` (RoofingContractor: name, telephone +1-407-272-9966, address 1290 Tropic Park Dr, Sanford, FL 32773, areaServed the seven counties, url), printed from `site.yaml` fields, no literal strings (rule 9). **Fixed:** 30 of 30 built pages carry one RoofingContractor block (name, telephone +14072729966, email, PostalAddress 1290 Tropic Park Dr / Sanford / FL / 32773 / US, areaServed the seven counties, url https://caymarservices.com/), parsed as valid JSON in the browser on /, /roofing/roof-repair/ and /service-areas/seminole-county/. (site/dist/index.html)
- Medium: **M-01. Bracketed placeholders are visible on the built pages.** For example "[carrier and cover to be confirmed by Caymar]", "[final warranty wording to follow from Caymar]", "[call back time to be confirmed in writing]", "[towns to follow from Caymar]", "[town to be confirmed]", "James [surname to be confirmed]", "[Why James started Caymar Roofing ...]". They are deliberate (facts the client owes, rule 4) and say so honestly, and the client reviewing at staging is the right person to fill them, but none may reach production; deploy should not promote while any remain. (reports/verify/review-tiles/home-mobile-390-0.png, about-mobile-390-0.png, service-areas-desktop-1440-0.png)
- Medium: **M-03. The fifth menu link is reachable on a phone but not visible at rest.** After the H-01 fix the row scrolls sideways, but at 360 to 414 About starts just past the right edge with no fade or cue, so a visitor has to guess to swipe. About is also in the footer on every page. A fade on the row's right edge would make it discoverable. (reports/verify/home/screenshots/mobile-390.png)
- Medium: **M-02. Scope drift on the updates page.** The recommendations report's week 3 says "the updates page" is built, and R-03 promises "a dated post per storm"; brief.pages has no updates page and nothing was built. The dated post itself is legitimately post launch (it needs a storm), and the criterion is deferred on that basis in criteria.md, but the page the client was told about is not in the brief. Precedence says the report wins: either add the page at build (empty of posts until the first storm, or with the first post) or tell the client it arrives with the first post.
- Low: **L-01. Image stand-ins.** Every photograph slot except the home hero and the metal roof is a labelled stand-in ("Stand in for a photograph from Caymar. Not shown on the live site."), as brief.md:112 requires. Not a defect; listed so deploy and deliver count them. (review-tiles/roofing-roof-replacement-mobile-390-0.png)
- Low: **L-02. "The roof is near the end of its life" row title wraps to two lines at 390 with its arrow pushed to the far right, away from the text** (other rows keep the arrow on the title line). Cosmetic. (review-tiles/home-mobile-390-0.png, second column)
- Low: **L-03. The form's selects show an empty first option** with no prompt text at every width. Labels are above each field so it is usable, but "Choose one" would read better. (review-tiles/home-mobile-390-1.png)
- Low: **L-04. Old root addresses build full duplicate pages** (`dist/roof-repair/index.html` etc.). On Vercel `vercel.json` redirects run before the filesystem so visitors and Google get the 301; deploy should curl one of them and confirm a 308/301, not a 200.
- Low: **L-05. The home headline runs to 3 lines at 390** (2 at 1440), one over the skill's two line target; the CTA still lands inside the first screen, so it costs nothing measurable. (review-tiles/home-mobile-390-0.png)
- Low: focus-visible harness sample (57 lows across 30 routes), reconciled: a real Tab walk shows a visible ring on every stop. (reports/verify/summary.json, focusNote per route)

## Verified

- 0 console errors on 30 routes x 6 viewports (reports/verify/summary.json)
- No horizontal page overflow at any viewport (harness overflow check, summary.json; document scrollWidth equals the screen at 360/390/414/768)
- Hero fits the first screen with the action visible: home at 390, the CTA's bottom at about 650px of 844; at 1440 the hero card ends at about 900px with both actions in it; headline on 3 lines at 390, 2 at 1440 (review-tiles/home-mobile-390-0.png, home-desktop-1440-0.png)
- One label per action: "Get a Free Roof Inspection" and "Call Caymar Roofing" identical in header, heads, request panels and buttons on every page read (review-tiles/*)
- One system: navy, one gold accent, one radius, one type family and scale across all ten templates read (review-tiles/*)
- The close resolves on every page: the last screen before the footer is the request form with the primary action (review-tiles/*-1.png)
- No blank sections; no reveal animations exist (direction dials motion 3); nothing clipped after the H-01 fix
- Structured data: 30 of 30 pages carry a valid RoofingContractor JSON-LD block with the phone and street address (site/dist, measured)
- Contrast: 0 text nodes below WCAG AA on / at 390 (measured), 0 contrast findings across 30 routes (summary.json)
- Tap targets: 0 interactive elements under 44px on /, /about/, /roofing/, /service-areas/, /contact/ at 390 (measured)
- Form: 18 fields, every one labelled; consent checkbox with its text as label (measured on /)
- Smoothness: scroll from top to bottom over 4s with a rAF frame recorder, /, /roofing/roof-replacement/, /service-areas/seminole-county/, /financing/ at 390 and 1440, twice each: median 16.7ms, 0.0% frames over 32ms in all 16 runs
- Weight: / transfers 148,843 bytes in total, first contentful paint 160ms on the local server
- Sitemap: 19 canonical URLs, one per brief page (site/dist/sitemap-0.xml)
- Website check: every one of the 16 criteria answered in reports/verify/criteria.md (11 ticked with evidence, two of them the keep lines that failed on the first run as H-01 and H-02 and pass after the fix; 5 deferred: 4 to the client per the report's needs-you table, the dated post to after launch)

## Not verified

- Real phone: touch scrolling, iOS Safari rendering of the sideways nav after the H-01 fix, Low Power Mode
- The form's delivery to Julio's endpoint and the checklist box's mailing tool (neither exists yet)
- Network timing on a real connection (served from 127.0.0.1, so paint times exclude the network; weight is real)
- Vercel redirects for the 11 old addresses (only provable on the deployed site)
- Real client photographs and the logo (stand-ins and a type set wordmark, listed at build)
- The check score: not re-run here, it is measured at deliver on the deployed site
