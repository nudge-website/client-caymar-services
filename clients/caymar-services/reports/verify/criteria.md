# Website check criteria: caymar-services
#
# From http://184.72.215.18/r/565847f8c5c03076a225/
# caymarservices.com, grade C, 59/100, checked October 1, 2026
#
# Mark every line. A tick needs "evidence: <what proves it>".
# Anything unmet needs "deferred: <reason>". Both are gated.
#
# Answered at verify, 2026-10-22, against the build in site/dist (built 09:11:36Z),
# served on 127.0.0.1. The check tool is not re-run here (deliver does that on the
# deployed site).

## Fix: what they were told the new site would do

### Website Design (worth 13 of 100)

- [x] An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead. evidence: the button is removed. No language switch and no hreflang in site/dist/index.html (searched for ">ES<" and "hreflang": 0 matches); header in reports/verify/home/screenshots/desktop-1440.png and reports/verify/review-crops/home-390-0.png. Spanish itself is open with the client (brief.md "Spanish is not yet confirmed", report R-06); the /es/ pair is added if they confirm.
      was: The 'ES' button in the header doesn't switch the page to Spanish. Clicking it does nothing.
- [x] Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number. evidence: there is no bar pinned over the page and one phone number site wide (tel:+14072729966 is the only tel: link in site/dist/index.html); the call action sits in the header and the hero's "Call Caymar Roofing" link is fully clear at 360 and 390 (reports/verify/review-crops/home-360-top.png, reports/verify/review-crops/home-390-0.png). Tap target scan at 390: 0 of 39 links and buttons under 24px.
      was: On a phone, the Call Now / Free Estimate bar pinned to the bottom of the screen sits on top of the second phone number line in the hero, so that specific line can't be tapped.

### SEO, Local & AI Search (worth 15 of 100)

- [x] Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild. evidence: site/dist/sitemap-index.xml points at site/dist/sitemap-0.xml, which lists 19 URLs: every public page at its indexed path (the 11 flat duplicates 301 to them in site/vercel.json and are left out on purpose).
      was: The sitemap file, the list Google uses to find your pages, only lists the homepage.
- [ ] A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to. deferred: a dated post needs a storm and a photographed job to write about; the first post starts at launch (site/src/content/pages/storm-damage.yaml header, direction.md), and the posts are in the recommendations report as R-03 ("a dated post per storm") and in the plan as ours after launch (brief.md line 81).
      was: There is no blog, project update, or dated post anywhere on the site, just the one homepage.

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone. deferred: no review exists yet (brief.md "No reviews, ratings or quotes exist yet"), and rule 4 forbids inventing one. Listed under "needs the client" in the recommendations report (R-02, quick win "Put four real reviews under the hero as soon as you have four", owner [YOU]).
      was: There isn't a single review, star rating, or customer quote anywhere on the site.

### Accessibility (worth 4 of 100)

- [x] Darkening that gold label colour, or adding a darker background behind it, is a one-line style change. evidence: gold text on light backgrounds is rgb(138, 106, 18); measured in Chromium at 390, the lowest contrast of any visible text is 4.84:1 (FL License label, /roofing/roof-replacement/) and 5.06:1 (gold labels on /); bright gold is used only on navy (reports/verify/home/screenshots/desktop-1440.png). Harness contrast check: 0 findings across 30 routes (reports/verify/summary.md).
      was: Several section labels are hard to read against their background. The worst case, the gold 'MORE FROM CAYMAR' text, measured a contrast ratio of 2.07 to 1 against its background, where plain readable text generally needs at least 4.5 to 1.
- [x] The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size. evidence: measured at 390 in Chromium: 0 of 39 visible links and buttons on / and 0 of 27 on /roofing/roof-replacement/ are under 24px in either dimension; footer menu rows are about 48px apart (reports/verify/review-crops/home-390-6.png). Harness tap-target check: 0 findings (reports/verify/summary.md).
      was: 31 of the 45 tappable elements on the phone layout are smaller than a comfortable thumb target.

### Repeat Customers & Follow-up (worth 5 of 100)

- [ ] Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good. deferred: the box is built ("Not ready to book yet?" with one email field and "Get the Storm-Damage Checklist", site/src/components/sections/home-checklist.astro, reports/verify/home/screenshots/desktop-1440.png), but sending the checklist and following up needs the client's mailing tool, which the recommendations report lists under what needs the client (brief.md "We build the box; it needs the mailing tool").
      was: There's no email signup, newsletter, or lighter follow-up offer anywhere on the site for someone who isn't ready to request an estimate today.

### Tracking & Analytics (worth 9 of 100)

- [ ] Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable. deferred: no tag is in the build yet (site/dist/index.html: 0 matches for gtag, googletagmanager, fbq). The properties must be in the client's own account: R-01 step 1 is [YOU] "Grant Meta partner access and name the Google account that owns GA4 and Search Console", then [NUDGE] installs. Listed under what needs the client in the recommendations report.
      was: Nothing on the homepage recorded a single analytics or advertising tag firing. No Google Analytics, no Meta pixel, no Google Ads tag.

## Keep: what already worked and must survive the rebuild

### Website Design (worth 13 of 100)

- [x] Still true: The navy-and-gold branding, logo and typography stay consistent across every section, and the mobile menu opens cleanly with all eight sections reachable. evidence: one navy, one gold, one radius and two type families (Libre Franklin, Public Sans) on every page read (reports/verify/{home,about,contact,financing,roofing-roof-replacement,service-areas-seminole-county}/screenshots/desktop-1440.png). At 390 the nav is one row that scrolls sideways (SiteHeader.astro overflow-x: auto) and every page is linked from the footer (reports/verify/review-crops/home-390-6.png); 0 overflow findings across 6 viewports and 30 routes.

### Speed & Performance (worth 11 of 100)

- [x] Still true: The homepage shows up in under half a second on a phone and weighs well under half a megabyte. evidence: measured at 390x844 in Chromium on the built site: 243,474 bytes transferred to network idle, largest contentful paint 164ms (local server, so network time is not included; the deployed number is measured at deliver).

### Website Copy (worth 7 of 100)

- [x] Still true: The writing is short and leads with the homeowner's problem ('Need help with your roof?') more than it talks about the company. evidence: hero "Find out what your roof needs, and who pays for it." then "Start from what is happening to your roof." with four homeowner situations (site/src/content/pages/home.yaml; reports/verify/review-crops/home-390-0.png).

### Booking & User Experience (worth 25 of 100)

- [x] Still true: The hero's main button takes a visitor straight to the real request-an-estimate form in one tap, not to a separate page first. evidence: the hero's "Get a Free Roof Inspection" links to #request, the full form on the same page (site/src/components/ui/RequestSection.astro:32 id="request"; reports/verify/home/screenshots/desktop-1440.png).

### SEO, Local & AI Search (worth 15 of 100)

- [ ] Still true: The page title and description are specific, and the code includes your phone numbers and street address in a format Google can read directly. deferred: NOT MET, and not the client's to supply. The title and description are specific ("Roofing in Central Florida, Free Inspection | Caymar Roofing"), but no page carries structured data: 0 application/ld+json blocks and 0 itemtype attributes on /, /roofing/, /service-areas/seminole-county/ and /contact/ (site/dist). brief.md line 328 lists it among the seven we keep. Build must add a RoofingContractor JSON-LD block (name, telephone, address, areaServed). Recorded as a High in reports/verify/review.md.

### Reviews, Ratings & Trust (worth 11 of 100)

- [x] Still true: Your Florida contractor license number and both phone numbers appear the same way in the header, the hero, the request section and the footer. evidence: "FL License CGC1533497" is the same string in the hero, the credentials band and the footer, and 407-272-9966 is the same in the header, hero call link, request section and footer (reports/verify/roofing-roof-replacement/screenshots/desktop-1440.png, reports/verify/home/screenshots/desktop-1440.png). There is one phone number, not two, by the client's own instruction: brief.md "One phone number per page: 407-272-9966, Caymar Roofing (questionnaire; report R-03)".

### Accessibility (worth 4 of 100)

- [x] Still true: All 18 fields on the request form have real, readable labels. evidence: site/dist/contact/index.html has 18 visible fields and 18 label elements (form screenshot reports/verify/contact/screenshots/desktop-1440.png); harness label check 0 findings.

9 to fix, 7 to keep, 16 lines in all.
