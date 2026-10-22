# Verify review: caymar-services

Run 2026-10-22, `node scripts/verify.mjs caymar-services` (grammar multi-page, so no
`--scroll`). 30 routes served from `site/dist`: 19 pages at their indexed paths plus
the 11 flat duplicates that `site/vercel.json` 301s to them. Viewports 360, 390, 768,
1024, 1440, 1920.

Harness totals: 0 high, 0 medium, 57 low, 0 console errors (`reports/verify/summary.md`).
The 57 lows are all `focus-visible` samples that the harness's keyboard walk then
reconciled: every route reports 0 missing rings over 24 to 58 keyboard stops. The
unringed samples are links inside the sideways-scrolling mobile nav and the closed
FAQ details, not stops a keyboard reaches without a ring.

## Findings

- High: no structured data on any page. The old site gave Google its phone number and
  street address in machine-readable code, the client was told this would survive the
  rebuild ("Keep" criterion, SEO), and `brief.md` line 328 lists it among the seven
  keeps. Measured twice on the fresh build: 0 `application/ld+json` blocks and 0
  `itemtype` attributes on `/`, `/roofing/`, `/service-areas/seminole-county/` and
  `/contact/`; `grep -r "ld+json|schema.org" site/src` returns nothing. Fix at build: one
  `RoofingContractor` JSON-LD block in the shared layout (name Caymar Roofing,
  telephone +1-407-272-9966, address 1290 Tropic Park Dr, Sanford, FL 32773, url,
  areaServed the seven counties), values read from `site/src/content/site/site.yaml`
  so rule 9 holds. Evidence: `site/dist/index.html`, `reports/verify/criteria.md`.
- Medium: bracketed "to be confirmed" notes and photo stand-ins are visible on the
  pages, e.g. "[town to be confirmed]", "[carrier and cover to be confirmed by
  Caymar]", "[call back time to be confirmed in writing]", "James [surname to be
  confirmed]", and dashed boxes saying "Not shown on the live site"
  (`reports/verify/review-crops/home-390-1.png`, `home-390-2.png`,
  `reports/verify/about/screenshots/desktop-1440.png`). This is deliberate: they are
  facts and photographs only the client can supply (rule 4, `brief.md` line 112), and
  the client should see them on the staged site. But nothing in `deploy-check.mjs`
  looks for them, so they must be cleared, by the client's answers or by removing the
  line, before production. Not a build defect at this stage.
- Low: home hero headline is 3 lines at 1440 and 4 at 360/390 ("Find out what your
  roof needs, and who pays for it."), over the two-line guide. The hero still fits the
  first viewport with the button and call link visible at every width
  (`reports/verify/review-crops/home-360-top.png`,
  `reports/verify/home/screenshots/desktop-1440.png`). Acceptable; a wider measure at
  desktop would bring it to two lines.
- Low: at 360 the mobile nav row clips "Service areas" at the edge and About is
  off screen; the row scrolls sideways (`SiteHeader.astro` `overflow-x: auto`) and
  every page is in the footer, so nothing is unreachable, but the cut word is the only
  hint that it scrolls (`reports/verify/review-crops/home-360-top.png`).
- Low: at 390 the two-line link "The roof is near the end of its life" sits with its
  underline almost touching the paragraph below (`reports/verify/review-crops/home-390-0.png`,
  bottom). Spacing, not overlap.
- Low: home at 1440 transfers 533,248 bytes, because the hero serves the 1600w
  variant (312,522 bytes) to `sizes="100vw"`. The phone figure is 243,474 bytes,
  which is what the check measures. Could cap the hero at 1280w on desktop.

## Verified

- Zero console errors, zero overflow, zero contrast, label and tap-target findings on
  30 routes at 6 viewports (`reports/verify/summary.md`, `reports/verify/summary.json`).
- Focus rings: keyboard walk on every route, 0 stops without a visible ring
  (`reports/verify/summary.md`, reconciliation note per route).
- Smoothness: rAF frame intervals while scrolling top to bottom in Chromium, median
  16.7ms and 0.0% frames over 32ms on `/`, `/roofing/roof-replacement/` and
  `/service-areas/seminole-county/`, at 1440 and at 390 (measured this run).
- Contrast: lowest visible text ratio 4.84:1 (gold "FL License" label on light,
  `/roofing/roof-replacement/`), next 5.06:1; the old site's 2.07:1 gold label is gone.
- Tap targets at 390: 0 of 39 links and buttons on `/` and 0 of 27 on
  `/roofing/roof-replacement/` under 24px.
- Phone weight and paint: 243,474 bytes, LCP 164ms on a local server at 390x844.
- Sitemap: 19 URLs, every page at its indexed path (`site/dist/sitemap-0.xml`).
- Hero fits the first viewport with "Get a Free Roof Inspection" and "Call Caymar
  Roofing" visible at 360, 390 and 1440 (`reports/verify/review-crops/home-360-top.png`,
  `home-390-0.png`, `reports/verify/home/screenshots/desktop-1440.png`).
- Nav: one horizontal bar on every page, never wraps; at 390 a single sideways row
  under the wordmark (`reports/verify/review-crops/*-390-0.png`).
- One system: navy, one gold, one radius, Libre Franklin and Public Sans, the same
  stepped-timeline and offset-frame motifs on home, about, contact, financing, a
  service page and a county page (`reports/verify/*/screenshots/desktop-1440.png`).
- The close resolves: every page ends on the request form with the primary action
  before the footer, not a fade (`reports/verify/contact/screenshots/desktop-1440.png`,
  `reports/verify/service-areas-seminole-county/screenshots/desktop-1440.png`).
- One label per action: "Get a Free Roof Inspection" identical in header, hero and
  form submit on every page read.
- No blank sections or unfired reveals in any screenshot read.
- Website check: 16 criteria answered in `reports/verify/criteria.md`: 10 met with
  evidence, 5 deferred to the client (reviews, analytics accounts, mailing tool, dated
  posts after launch) each already in the recommendations report, 1 not met and owned
  by build (structured data, above).

## Not verified

- Real phone video decode, autoplay, Low Power Mode, touch scrolling (no video on
  the site; scrolling measured with a desktop Chromium only).
- Real client images: every photograph except the hero house and one aerial job is a
  labelled stand-in waiting on Caymar.
- The request form's delivery to the call centre: the endpoint is the client's
  developer's (brief, "Booking needs Julio's endpoint") and nothing was submitted.
- Network timing on the deployed host; the 164ms paint is local.
- The 301s from the flat paths: they live in `vercel.json` and only answer on Vercel;
  locally the flat paths render the same page, which is why they appear in the
  harness table. Curl them at deploy.
- The check score: not re-run here (local server); deliver re-runs it on the live site.
