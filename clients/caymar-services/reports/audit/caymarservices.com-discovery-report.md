# Discovery report: caymarservices.com

Internal. Written 2026-10-15 by the studio-audit stage from a crawl, an extraction and four real-Chrome renders of the live site, with the client's call summary and questionnaire answers beside it. The website check (`reports/check/before.*`, run 2026-10-01) owns the score and the finding list; this report says what the site is built out of and what that means for a rebuild. Where the crawl read something differently from the check, both readings are in section 9 with their dates.

Evidence levels: **Confirmed** (observed directly), **Likely** (several signals), **Unknown**, **Client confirmation required**. Technology confidence: HIGH, MEDIUM, LOW.

Route used: the plain crawl (`vendor/website-audit/scripts/crawl.sh`) got through with a browser user agent and no bot wall, so no fallback was needed. `cdp-render.mjs` was run on the home page, `/roofing`, `/es/` and `/financing` to see what a real browser loads.

## 1. Platform and stack

**The business, in one line.** Caymar Inc., Sanford, Florida: a holding brand started in September 2026 with four divisions on one site (roofing, renovation and construction, residential solar, and a call centre called Caymar Solution Services). Roofing is the priority division and the subject of this engagement. The owner, James, has sold his previous roofing company and asked that it never be referenced.

**What the site runs on.**

| Layer | Finding | Evidence | Confidence |
|---|---|---|---|
| Rendering | Server-rendered HTML, a custom build, no CMS | No generator meta, no WordPress, Duda, Wix or Squarespace fingerprints; `/wp-json/`, `/wp-login.php`, `/index.php` all return the site's own 404. Every page carries a fresh `_csrf` token in its form, which only a server render produces | HIGH |
| Server | Apache, serving a session cookie `CaymarSession` (HttpOnly, Secure, SameSite=Lax) | Response headers on every page | HIGH |
| Language | Server-side application, most likely PHP | Apache plus a named session cookie plus per-request CSRF tokens is the PHP pattern; no `x-powered-by` header to confirm it. The client says it is a custom build in a private GitHub repository with separate test and live environments (questionnaire) | MEDIUM |
| Hosting | GoDaddy shared or VPS hosting | A record `208.109.212.229` (GoDaddy range), nameservers `ns57/ns58.domaincontrol.com` (GoDaddy DNS), SPF `include:secureserver.net` | HIGH |
| Email | Microsoft 365 | MX `caymarservices-com.mail.protection.outlook.com`, TXT `NETORGFT21139751.onmicrosoft.com`, DMARC `p=quarantine` with reports to `dmarc_rua@onsecureserver.net` | HIGH |
| Front end | Hand-written CSS and vanilla JavaScript, no framework, no build tool | `app.css` 20 KB with CSS variables (`--navy #0B1F3A`, `--gold #D4A72C`), `site.js` 1.4 KB (menu and language toggle), `app.js` 11.8 KB (the lead form), assets cache-busted with `?v=` numbers | HIGH |
| Fonts | System fonts only: `Inter, ui-sans-serif, system-ui` for body and `Georgia, "Times New Roman"` for headings | `app.css` lines 21 and 31; no `@font-face`, no Google Fonts request in the render | HIGH |
| Weight | 15 requests, 0.3 MB, no third-party request at all on any rendered page | `home.cdp.json`: all 15 requests to `www.caymarservices.com`, zero failed, zero console messages | HIGH |
| Security headers | `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` set; no HSTS, no CSP; `cache-control: no-store` on every HTML response | Homepage headers | HIGH |

**Architecture hypothesis.** One small PHP (or similar) application with a page-per-route router, a shared layout, a JSON lead endpoint, and a bilingual layer that mirrors every English page under `/es/` with `data-en`/`data-es` attributes on the elements. There is no admin interface reachable from the outside and nothing suggests a database beyond the lead store the client described. The site is the output of one developer (Julio) working from a repository, and it has been changing week to week: asset version strings read `client-20260922e` and `20261013b`, so the last visible deploy was on or after 13 October 2026.

## 2. Sitemap and information architecture

`robots.txt` allows everything and points at `https://caymarservices.com/sitemap.xml`. The sitemap lists **34 URLs**, every one answering 200, each with `xhtml:link` alternates for `en`, `es` and `x-default`. Seventeen English pages and a complete Spanish mirror of them under `/es/`.

```
/                                   home (the single long page the nav anchors into)
/roofing                            division hub
/roofing/roof-replacement
/roofing/roof-repair
/roofing/roof-inspections
/roofing/storm-damage
/service-areas                      county index
/service-areas/orange-county        (and seminole, osceola, volusia, lake, polk, flagler)
/financing                          its own page, its own form
/privacy-policy
/terms-of-use
/es/...                             the same 17, in Spanish
```

**What the navigation claims versus what answers.** The eight-item nav is Home, Roofing, Services, Solar, Solution Services, Financing, About, Contact. Only Roofing and Financing are pages. Services, Solar, Solution Services, About and Contact are anchors into sections of the home page (`/#services`, `/#solar`, `/#solution-services`, `/#about`, `/#contact`), and `/about`, `/contact`, `/solar` and `/services` all return the site's 404. So the site reads as a multi-page site in the sitemap and a single long page in the menu. Nothing is dead, but five of eight menu items go to the same page the visitor may already be on.

**Canonical and host handling.** Every page has a canonical to the bare host (`https://caymarservices.com/...`). All four host and scheme variants return 200 with no redirect: `http://caymarservices.com/`, `http://www.caymarservices.com/`, `https://caymarservices.com/` and `https://www.caymarservices.com/` each serve the page directly. The canonical tag keeps Google tidy; the missing redirects mean a visitor who types the address without `https` stays on plain HTTP for the whole visit, including the lead form. Confirmed.

**Depth.** Nothing is more than two levels deep. The county pages and the four roofing service pages are templated: the seven county pages are 182 words each and differ only in the county name; the four service pages are 217 to 229 words and share the same four-step "What to expect" block with different step labels.

## 3. Page and feature inventory

| Page | Words | What is on it | Form | Notes |
|---|---|---|---|---|
| Home | 966 | Hero with two phone numbers, license number and "EN/ES Bilingual service"; a "Need help with your roof?" panel; a five-item trust strip of service names; four division cards; a roofing feature block with six service names; three division showcases (Services, Solar, Solution Services); a three-tile "Real Caymar work" gallery; a financing band; about; seven county chips; a CTA band; the 18-field lead form | Yes, `/ajax/leads` | 9 H2s. Every section ends in a different button label (see section 7) |
| Roofing hub | 242 | Hero, four service cards, seven-county line, CTA band | No | Buttons go to `/#contact` |
| Roof replacement, repair, inspections, storm damage | 217 to 229 each | Hero, a four-step process, "related services", CTA band | No | Templated. No price, no timescale, no photo of a roof, no materials, no warranty |
| Service areas index | 213 | Seven county cards | No | Each card says "Roofing and Caymar service coverage" |
| Seven county pages | 182 each | Hero, four service names, two buttons | No | Templated; nothing local beyond the county name |
| Financing | 524 | Hero (a mansion photograph), "This is not a credit application" panel, four-step how it works, four project-type tiles, the 12-field financing form | Yes, `/ajax/financing-leads` | Names no lender. Says no rates, terms or amounts are shown, which matches the client's instruction |
| Privacy policy, Terms of use | 524, 480 | "Last updated: September 2026". Written for this business: names the forms, the financing inquiry, storm and insurance language, TCPA-style consent | No | Not template text. Carry over, reviewed |
| 404 | 170 | Branded, noindex, "Return Home" | No | Renders the header and footer twice in the extracted HTML, a template include run twice |
| `/es/` mirror | | Full Spanish translations of all 17 pages, not machine stubs: Spanish titles, descriptions, body and form labels | Yes, same endpoints, `language=es` | The hero's "EN/ES Bilingual service" claim is now true |

**Imagery: 12 distinct files, and how many are the client's.** Every image except the logo is a CSS background, which is why the extractor counted "2 img" per page (the logo twice). Read from the stylesheets:

| File | Where it is used | Provenance | Harvested as |
|---|---|---|---|
| `brand/caymar-logo.webp` (768x768) | Header, footer, favicon, `og:image` | The client's mark | not an asset |
| `client-projects/caymar-aerial-roof-solar.webp` | Home hero background and gallery tile 1 | Labelled on the page as Caymar's own work (an aerial of a metal roof with solar and a pool) | 001 |
| `client-projects/caymar-kitchen-remodel.webp` | Division card 2 and gallery tile 2 | Labelled as Caymar's own | 008 or 010 |
| `client-projects/caymar-bathroom-remodel.webp` | Gallery tile 3 | Labelled as Caymar's own | 003 |
| `solution-services/solution-services-card.webp`, `solution-services-feature.webp` | Division card 4, showcase 3 | Call-centre staff in headsets; the tagger found faces. Stock-looking, unattributed | 002, 004 |
| `hero/hero-roofing.webp` | Financing hero | A tan estate with palms and a fountain. Not a roofing photograph and not Sanford | 005 |
| `projects/project-roofing.webp`, `project-solar.webp`, `project-remodeling.webp`, `project-construction.webp` | Financing page tiles | Workers on scaffolding, a flat-roof house with panels, a kitchen, workers with a wheelbarrow. Unattributed | 006, 007, 010 or 008, 009 |
| `services/services-feature.webp` | Financing page, the "plan the project" card | A kitchen | 010 or 008 |

So: **3 photographs the site itself claims are Caymar's**, all three from the `client-projects/` folder and dated in their version strings to 22 September 2026; **7 of unknown provenance** that read as stock; one logo. The client has said real project photography and video will follow and that they do not want stock or AI-looking imagery. The OG image is the logo, so a shared link shows a square mark and no photograph.

**Features.** A language toggle (works, see section 9), a mobile menu, a sticky bottom bar on phones with Call Now and Free Estimate, the two forms, and nothing else interactive. No map, no chat, no booking, no reviews widget, no video.

**Content read, for the recommendations report.** Things a crawl alone would not say, kept short because the check already carries the finding list:

- The hero headline is "Roofing first. The right Caymar team for what comes next." It names the company's structure, not the homeowner's problem; the problem arrives one panel later in "Need help with your roof?".
- The site offers one action under **nine labels**: Get a Free Estimate, Get a Free Roof Inspection, Request My Free Estimate, Schedule a Free Inspection, Get a Construction Quote, Get a Free Solar Estimate, Schedule a Consultation, Start My Request, Start a conversation, plus Request a Roofing Inspection, Request an Evaluation, Request Roofing Service, Request Service and Start My Roofing Request on the inner pages. Every one goes to `/#contact`.
- Two phone numbers appear side by side in the top bar, the hero, the contact block and the footer. A homeowner has to work out which one is for them.
- Nothing on any page says what a roof costs, how long a replacement takes, what materials are used, what the warranty is, or what happens with an insurance claim. The four service pages each promise "a straightforward roofing process" in four abstract steps ("Roofing next-step discussion").
- The home page gives equal weight to four divisions, and solar carries its own Instagram link and estimate button. The client has asked that roofing marketing not compete with or confuse the existing solar marketing, which runs on `caymarsolutionservices.com` (a GoDaddy Website Builder site, `lang="es-PE"`) and `@caymarsolar`.
- The home page closes well: a CTA band, then the form with the three-step "what happens next" beside it. That order is right and the rebuild keeps it.
- The lead form asks 18 questions. Phone and first name are the only required fields besides division and consent, which is correct; the roofing-only questions (roof age, storm damage, insurance claim filed) appear only when Roofing is chosen.
- Copy is US English throughout, consistent in tone, with no placeholder text, no lorem ipsum and no zeroed statistics anywhere. The Spanish is real Spanish.

## 4. Integrations and services

| Service | Status | Whose account | Evidence |
|---|---|---|---|
| Instagram (`@caymar.inc`, `@caymarroofing`, `@caymarsolar`) | Live links, outbound only | Client | `sameAs` in the JSON-LD and footer links |
| Google Analytics, GA4, Tag Manager | **Absent** | None | `gtag_js_loaded: false`, `gtm_loaded: false`, 0 collect hits on four rendered pages |
| Meta pixel | **Absent, but wired for** | None | `app.js` calls `window.fbq('track','Lead',...)` after a successful submit if `fbq` exists. It does not, so the call is dead code until a pixel is installed. The client will give partner access to Meta Business Manager |
| Google Ads | Absent | None | No `gclid` handling beyond storing it in the form |
| Search Console | A property was verified at some point | Unknown who holds it | TXT `google-site-verification=-KxDUl9smmDird_p0OQxKBfypixA21xa8NqYkzck9yo`. Client says Nudge may set up GA4 and Search Console with James as owner |
| Google Business Profile | Does not exist for Caymar Roofing | None | Client questionnaire. A "Caymar Supplies" listing exists and is to follow |
| Smart Home PRO (financing lender) | Not named anywhere on the site | Client's partner | The financing page says "the lender's secure portal" without a name. Client says the logo and approved materials may be used, rates and terms may not |
| HailRecon, GAF WeatherHub | Off-site tools the client uses to target storm areas | Client | Call. The form's hidden `campaign_type=hot_zone` and `target_zip` fields are built for this |
| CRM | In development by Julio | Client | Call. Leads go to "Julio's database" with their source |
| Appointment reminders | A tool exists, managed by Christine | Client | Questionnaire; tool not named |
| Microsoft 365 | Live | Client | MX and TXT records |
| Maps, chat, booking, reviews widgets, fonts, CDN | None | | No third-party request on any page |

Nothing on the site is dead. The point is that nothing on it measures anything, which the check scored at 10 of 100.

## 5. Forms, data and backend

**The lead form** (`#lead-form`, home and `/es/`): `POST /ajax/leads`, submitted by `fetch` with `X-Requested-With: XMLHttpRequest`, expecting JSON `{ ok, lead_id, reference?, errors?, message? }`. On success it renders a confirmation card with a reference like `CAY-A1B2C3` and a "Call Caymar Roofing" button. Fields: honeypot `website_url`, `_csrf`, `language`, five `utm_*`, `gclid`, `fbclid`, `campaign_type`, `campaign_key`, `target_zip`, `landing_page`, `referrer` (all filled from the URL by `app.js`), then first name*, last name, phone*, email, street address, city, division*, ZIP, preferred language, best time to call, referral source, and for roofing: type of need, roof age, storm damage, insurance claim filed; a message; consent*. Required fields are marked. No captcha; the honeypot and CSRF are the spam defence. `GET /ajax/leads` returns the site's 404, so the route is POST-only rather than missing. Confirmed as built; **not submitted** (we never POST a form).

**The financing form** (`#financing-form`, `/financing` and `/es/financing`): `POST /ajax/financing-leads`, 12 fields, email, city, ZIP, type of work, estimated project amount, language and best time all required, same tracking fields minus the hot-zone ones.

**Where it goes.** Client confirmation: "Website leads are stored in Julio's database with their original lead source and are also forwarded to contact@caymarservices.com." Then "our call center, Caymar Solution Services, follows up with every lead within 24 hours or sooner." We cannot see the database or the email from the outside. Client confirmation required: whether the email actually arrives today, and whether the confirmation card the code promises has ever been seen by a real visitor (the client mentioned one lead to date).

**Database, accounts, payments, auth.** Not applicable, evidence: no login, account, cart or checkout route exists (`/login`, `/account`, `/checkout` all 404), no payment provider script on any page, no admin path answers, and the privacy policy says no financial data is collected through the site. The only server state is the session cookie and the CSRF token.

**Consent and privacy surface.** Both forms carry an explicit consent checkbox with automated-contact language and a pointer to the privacy policy, and the privacy policy describes the fields, the campaign capture and the lender hand-off accurately. This is better than most sites in the trade and the rebuild must keep it, because the client has asked that follow-up comply with consent requirements and the Terms say submitting a form creates no contract.

## 6. Dependency map

```
GoDaddy DNS (domaincontrol.com)
 ├─ A caymarservices.com, www ─────────▶ 208.109.212.229 (GoDaddy hosting, Apache)
 │                                         ├─ 34 server-rendered pages, EN + /es/
 │                                         ├─ POST /ajax/leads ─────┐
 │                                         └─ POST /ajax/financing-leads ─┤
 │                                                                        ▼
 │                                              Julio's lead database (not visible)
 │                                                ├─ email to contact@caymarservices.com
 │                                                └─ Caymar Solution Services call centre, 24h follow-up
 ├─ MX ───────────────────────────────▶ Microsoft 365 (contact@, the lead inbox)
 ├─ TXT spf include:secureserver.net, DMARC p=quarantine, onmicrosoft verification
 └─ TXT google-site-verification ────▶ a Search Console property, owner unknown

Ads (planned, Meta, $30/day today) ─▶ URL params utm_*, fbclid, campaign_type=hot_zone, target_zip
                                        ─▶ hidden form fields ─▶ the lead record's source
HailRecon / GAF WeatherHub ─────────▶ which ZIPs the hot_zone campaigns target
Private GitHub repo (Julio) ─────────▶ test environment ─▶ live site
```

What depends on what, for the rebuild:

- **The lead-source chain is the thing to protect.** URL parameter to hidden field to database row to call-centre follow-up. A new site that drops any hidden field silently breaks the client's attribution, and attribution is what the Tracking category and the ads work are built on.
- **Email does not depend on the website.** The MX, SPF, DMARC and Microsoft records are independent of the A record. A DNS move that copies them exactly costs nothing; one that forgets them costs the lead inbox.
- **The Spanish mirror depends on the URL structure.** `hreflang` pairs every `/x` with `/es/x`. Changing one side's paths without the other breaks the pairing.
- **The forms depend on a server.** Static hosting cannot mint a CSRF token or answer `/ajax/leads`. Either Julio exposes the endpoint cross-origin for a new front end, or the new site's form has its own destination that still reaches his database (or replaces it).

## 7. Rebuild scope and requirements

**Carries over as fact (confirm each with the client, `source/facts.md`):** both phone numbers and which is which, `contact@caymarservices.com`, 1290 Tropic Park Dr, Sanford, FL 32773, Florida license CGC1533497, the seven counties, the four roofing services, the division names, the 1-year workmanship warranty (questionnaire, not on the site), the financing partner Smart Home PRO (questionnaire, not on the site), the privacy and terms text, the consent wording, and the three `client-projects/` photographs if the client confirms they are Caymar's.

**Carries over as structure:** the field set of the lead form including every hidden tracking field; the roofing-only follow-up questions; the four-step "what happens next" beside the form; a Spanish version of the site, because the hero promises bilingual service and the call centre offers it (client to confirm the Spanish pages stay in scope, question in the recommendations report).

**Rebuilt:** every page, in the studio stack (Astro, static). The page set follows the trades-contractor library (home, services, about, contact, plus work when three or more real completed roofs are photographed) with the roofing service pages and the county pages kept as real pages with real content rather than templates, because they are the only thing on the current site built for local search and they are the thinnest thing on it.

**Dropped or demoted, pending the client's answer:** the equal-weight four-division home page. The client's own instruction is roofing first and a wall between roofing and the existing solar marketing. The other divisions become a short "also from Caymar" block or a link to their own sites, not a quarter of the home page each. Nine action labels become one. The second phone number stops appearing beside the roofing one on roofing pages. The stock-looking imagery goes and nothing replaces it until the client's project photography arrives (generated imagery is flagged under rule 8 and the client has said they want real).

**Requirements on the client's side, each named in the recommendations report with an owner:** the project photography and video; the CCC license number; the Smart Home PRO logo and approved copy; reviews (there are none anywhere, and the client's customer list "is to follow"); a decision on the lead endpoint with Julio; DNS access through Julio; the Meta Business Manager partner access for the pixel; ownership of GA4 and Search Console.

## 8. Migration risks

| Risk | What breaks | Severity | Mitigation |
|---|---|---|---|
| **DNS move forgets the mail records** | contact@caymarservices.com stops receiving, which is where every website lead is forwarded | High | Copy MX, both SPF and the onmicrosoft TXT, DMARC, and the Google verification TXT before the A record changes. Only the A/CNAME for apex and www move |
| **34 indexed URLs with hreflang pairs** | Google has `/roofing/*`, `/service-areas/*`, `/financing` and all `/es/*` since at least early October. New paths without redirects drop them | Medium | Keep the paths where the page survives; 301 the rest. Keep the `/es/` prefix if Spanish stays, with matching hreflang |
| **The forms post to the old server** | A static site cannot reach `/ajax/leads` on its own origin once the A record moves. Submits fail, and the client's single lead channel goes dark on launch day | High | Decide with Julio before build: cross-origin endpoint on a host he keeps (e.g. `api.caymarservices.com`), or the studio's form capability writing to his database and the inbox. Carry every hidden field either way |
| **The GoDaddy site is still live after cutover** | Two sites answer for a while; the old one keeps its test environment | Low | Nothing to do; the DNS decides. Ask Julio to retire or `noindex` the old host |
| **Plain HTTP works today** | Nothing breaks on move; the new host should 301 http to https and apex to one canonical host, which the old one does not | Low | Vercel does this by default |
| **Session and CSRF** | Not needed by a static site | None | |
| **Spanish** | If the client drops `/es/`, 17 indexed Spanish pages return 404 and the "EN/ES" claim has to come off the hero | Medium | A question in the recommendations report, not a decision we make |
| **The `google-site-verification` TXT** | If left in place, whoever holds that Search Console property keeps it. Fine if it is Julio or James, not fine if it is a previous agency | Low | Ask. Add a new verification for the client's own account rather than remove the old one |
| **Privacy and security surface** | The site collects name, phone, address and insurance-claim status with consent. Nothing is exposed today (no admin, no API listing, no `.env` or `.git` reachable, probed). The lead database is Julio's and outside this engagement | Low | Keep the consent text and the privacy policy's description of what is collected accurate to the new form |

## 9. Unknowns and confidence

**Re-measurements against the website check (2026-10-01).** The site has been changed by its developer since the check was run, and two of the check's findings read differently on 2026-10-15. The check still owns the score and the finding list; this records that they moved.

| Check said (1 Oct) | Crawl found (15 Oct) | Reading |
|---|---|---|
| The sitemap lists one URL, the homepage | The sitemap lists 34 URLs, every one answering 200 | Changed between the two dates. The finding stays as the client read it; the fix is already partly in place |
| The ES button does nothing, `i18n.js` 404s with a console error on every visit | `site.js` now sends the ES button to `data-alternate-es-url` (`/es/`), the whole site is mirrored in Spanish, `i18n.js` now returns 200 but is no longer referenced, and the render recorded zero console errors | Changed between the two dates. The finding stays; the question for the client is whether Spanish pages stay in scope |
| 16 requests, LCP 480ms | 15 requests, no third-party request | Consistent |
| "Project Gallery section shows three photos" | Three tiles, all CSS backgrounds from `client-projects/` | Consistent |
| No analytics, pixel or ads tag | Confirmed on four rendered pages: `gtag_js_loaded false`, `ga_collect_hits 0`, `meta_pixel false` | Consistent |

**Unknown, and what would settle each:**

1. **Which three photographs are genuinely Caymar's.** The page says the three `client-projects/` tiles are "Real Caymar work"; the owner's business is six weeks old and the aerial shows a finished solar-and-roof job. Client confirmation required. Until then every image is a candidate.
2. **Whether `contact@caymarservices.com` receives the form today.** Not testable without submitting. Client confirmation required (one lead so far, by their account).
3. **Who holds the Search Console property** behind the verification TXT. Client confirmation required.
4. **The CCC roofing license number.** "To follow" on the questionnaire. The site shows only CGC1533497, a general contractor license. A roofing site in Florida should show the roofing one.
5. **Whether Julio's lead endpoint can be kept** by a new front end, or whether the studio's form capability replaces it. Needs Julio, who was not on the call.
6. **The old site's exact language and framework.** MEDIUM confidence on PHP; irrelevant to the rebuild since nothing is being migrated from it except content and the lead contract.
7. **Priority cities, roof types, commercial work, crew capacity, manufacturer certifications.** All "to follow" on the questionnaire. The county pages cannot say anything local without the first; the services page cannot name materials without the second.

**Confidence in the rest.** The stack, hosting, DNS, email, integrations, forms, URL inventory and image provenance split are HIGH and directly observed. The dependency map's lead-chain is HIGH on the website side and rests on the client's own description beyond it. The complexity rating is **low**: no backend to migrate, no accounts, no payments, no feeds; the only two things that need care are the DNS mail records and the lead endpoint.
