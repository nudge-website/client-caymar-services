# Website check criteria: caymar-services
#
# From http://184.72.215.18/r/565847f8c5c03076a225/
# caymarservices.com, grade C, 59/100, checked October 1, 2026
#
# Mark every line. A tick needs "evidence: <what proves it>".
# Anything unmet needs "deferred: <reason>". Both are gated.
#
# Measured 2026-10-22 on the local build (site/dist served on 127.0.0.1). The
# check tool itself is not re-run here: it cannot reach a local server, and the
# after score is measured at deliver on the deployed site.
# Re-checked 2026-10-29 against the black and orange build; changed lines say so.

## Fix: what they were told the new site would do

### Website Design (worth 13 of 100)

- [x] An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead. evidence: the dead ES button is removed; the header renders only the wordmark, the links, the call button and the primary action (site/src/components/ui/SiteHeader.astro:38-67), no language control or hreflang anywhere in site/dist; Spanish is handled by the call centre through the form's "Preferred language" field (reports/verify/review-tiles/home-mobile-390-1.png), per brief.md:108 until Spanish is confirmed
      was: The 'ES' button in the header doesn't switch the page to Spanish. Clicking it does nothing.
- [x] Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number. evidence: there is no bottom bar at all; measured 0 fixed elements touching the bottom of a 390x844 screen on / (the only fixed element is the top header, SiteHeader.astro:71); the second phone line is gone, one number per page (brief.md:69, SiteHeader.astro:16-17); the hero's "Call Caymar Roofing" link is fully exposed (reports/verify/home/screenshots/mobile-390.png, reports/verify/review-tiles/home-mobile-390-0.png)
      was: On a phone, the Call Now / Free Estimate bar pinned to the bottom of the screen sits on top of the second phone number line in the hero, so that specific line can't be tapped.

### SEO, Local & AI Search (worth 15 of 100)

- [x] Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild. evidence: site/dist/sitemap-0.xml lists 19 URLs, every page in brief.pages at its canonical address (home, roofing and its four services, service areas and its seven counties, financing, about, contact, privacy policy, terms of use); site/dist/robots.txt and sitemap-index.xml present
      was: The sitemap file, the list Google uses to find your pages, only lists the homepage.
- [ ] A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to. deferred: a dated post needs a named storm and a photograph of Caymar's own work after it, so the first one is written after launch; the plan in the recommendations report commits to it as "[NUDGE] A dated post after every named storm, within a day of your message" (months after launch, R-03). Note: the same report's week 3 also names "the updates page" that holds them, and brief.pages does not list one; raised as M-02 in review.md
      was: There is no blog, project update, or dated post anywhere on the site, just the one homepage.

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone. deferred: no reviews exist yet (brief.md proof: "No reviews, ratings or quotes exist yet"), and rule 4 forbids inventing one; needs the client, listed in the recommendations report's "What moves with our work, and what needs you" table (Reviews, Ratings & Trust: "We can show reviews. We cannot make them exist."); the Reviews page waits for six real reviews (brief.md:113)
      was: There isn't a single review, star rating, or customer quote anywhere on the site.

### Accessibility (worth 4 of 100)

- [x] Darkening that gold label colour, or adding a darker background behind it, is a one-line style change. evidence: measured every text node on / at 390: 0 below WCAG AA (4.5:1 body, 3:1 large); gold text on light ground uses the darker gold ink token (SiteHeader.astro:114 var(--color-gold-ink)), bright gold only on navy; harness contrast check 0 findings across 30 routes x 6 viewports (reports/verify/summary.json). Re-run 2026-10-29 after the black and orange restyle: the gold is now the orange ink #B84A08, 5.22:1 on white and 4.66:1 on concrete (direction.md:101), and 'MORE FROM CAYMAR' no longer exists; the approximate sampler flags about 9 of 120 nodes on / as medium, carried in review.md for build to confirm
      was: Several section labels are hard to read against their background. The worst case, the gold 'MORE FROM CAYMAR' text, measured a contrast ratio of 2.07 to 1 against its background, where plain readable text generally needs at least 4.5 to 1.
- [x] The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size. evidence: measured at 390x844 with touch: 0 of 59 tappable elements on / under 44px tall, and 0 under 44px on /about/, /roofing/, /service-areas/, /contact/ (checkbox excluded, its label is the target); nav links min-height 44px (SiteHeader.astro:141); footer links spaced 47px (reports/verify/review-tiles/home-mobile-390-1.png). Re-run 2026-10-29: 1 target under 44px on / at 390 (reports/verify/home/report.md), carried in review.md
      was: 31 of the 45 tappable elements on the phone layout are smaller than a comfortable thumb target.

### Repeat Customers & Follow-up (worth 5 of 100)

- [ ] Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good. deferred: the box is built on the home page ("Not ready to book yet?", email field, "Get the Storm-Damage Checklist", reports/verify/review-tiles/home-desktop-1440-1.png), but it sends nothing until a mailing tool exists; needs the client, listed in the recommendations report's table (Repeat Customers & Follow-up: "A mailing tool and one email worth sending")
      was: There's no email signup, newsletter, or lighter follow-up offer anywhere on the site for someone who isn't ready to request an estimate today.

### Tracking & Analytics (worth 9 of 100)

- [ ] Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable. deferred: measured 0 analytics or ad tags in site/dist/index.html; GA4 and the Meta pixel are in brief capabilities and go in once the accounts exist in the client's name with Meta partner access; needs the client, listed in the recommendations report's table (Tracking & Analytics: "The accounts in your name and Meta partner access")
      was: Nothing on the homepage recorded a single analytics or advertising tag firing. No Google Analytics, no Meta pixel, no Google Ads tag.

## Keep: what already worked and must survive the rebuild

### Website Design (worth 13 of 100)

- [ ] Still true: The navy-and-gold branding, logo and typography stay consistent across every section, and the mobile menu opens cleanly with all eight sections reachable. deferred: the client's decision replaced the navy and gold. They picked the black and orange "janney" option over the first direction (direction.md:9-11, 64-66), and the precedence rule is that the client decides. The consistency half still holds in black and one orange on every route (reports/verify/home/screenshots/desktop-1440.png, mobile-390.png). The menu half: the phone menu is one line that scrolls sideways and reaches every link, About included, at 360, 390 and 414 (measured twice after the H-01 fix, SiteHeader.astro nav min-width: 0: the list scrolls 96/67/44px and About is the element hit at its centre), reports/verify/review-tiles/about-nav-390-fixed.png; every page is also in the footer (review-tiles/home-mobile-390-1.png)

### Speed & Performance (worth 11 of 100)

- [x] Still true: The homepage shows up in under half a second on a phone and weighs well under half a megabyte. evidence: / at 390x844: first contentful paint 160ms, load 145ms, 148,843 bytes transferred in total (local server, so network time is excluded; weight is the real number); no scroll reveals, frame median 16.7ms with 0% frames over 32ms on 4 routes x 2 widths, two runs each

### Website Copy (worth 7 of 100)

- [x] Still true: The writing is short and leads with the homeowner's problem ('Need help with your roof?') more than it talks about the company. evidence: the home hero reads "Find out what your roof needs, and who pays for it." and the next section is "Start from what is happening to your roof." with four problem rows ("A storm just came through", "It leaks in one place"); site/src/content/pages/home.yaml:13, reports/verify/review-tiles/home-mobile-390-0.png

### Booking & User Experience (worth 25 of 100)

- [x] Still true: The hero's main button takes a visitor straight to the real request-an-estimate form in one tap, not to a separate page first. evidence: the hero "Get a Free Roof Inspection" has href="#request" (measured on /), and the request form is on the same page at site/src/components/ui/RequestSection.astro:32 (id="request"), 18 fields; reports/verify/review-tiles/home-desktop-1440-1.png

### SEO, Local & AI Search (worth 15 of 100)

- [x] Still true: The page title and description are specific, and the code includes your phone numbers and street address in a format Google can read directly. evidence: title "Roofing in Central Florida, Free Inspection | Caymar Roofing" and a specific description on / (site/dist/index.html), a distinct title per page; 30 of 30 built pages carry a RoofingContractor JSON-LD block with telephone +14072729966 and PostalAddress 1290 Tropic Park Dr, Sanford, FL 32773, printed from site.yaml (site/src/layouts/Base.astro, the H-02 fix), parsed as valid JSON in the browser on /, /roofing/roof-repair/ and /service-areas/seminole-county/

### Reviews, Ratings & Trust (worth 11 of 100)

- [x] Still true: Your Florida contractor license number and both phone numbers appear the same way in the header, the hero, the request section and the footer. evidence: "FL License CGC1533497" is printed identically in the service and county page heads, the home credentials band and the footer (measured text nodes on /: cred-lead and foot-who), all from one field in site.yaml; the phone is one number by the client's decision (brief.md:69, the old second line was dropped), 407-272-9966 identical in the header call button, the hero call link, the request panel and the footer (reports/verify/review-tiles/home-mobile-390-0.png, home-mobile-390-1.png, roofing-roof-replacement-mobile-390-0.png)

### Accessibility (worth 4 of 100)

- [x] Still true: All 18 fields on the request form have real, readable labels. evidence: measured on /: 18 fields in #request, 0 without a label element or aria-label; visible labels in reports/verify/review-tiles/home-desktop-1440-1.png

9 to fix, 7 to keep, 16 lines in all.
