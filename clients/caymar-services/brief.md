---
client: "Caymar Services"
slug: "caymar-services"
site_type: local-service
category: trades-contractor
industry: "Residential roofing contractor, Central Florida (Caymar Roofing, a division of Caymar Inc.)"
mode: redesign-overhaul
delegation: none
positioning: "Caymar Roofing replaces and repairs residential and commercial roofs across seven Central Florida counties, for homeowners whose roof is ageing or was hit by a storm and who need someone they can trust with the insurance claim or the financing."
promise: "One free inspection tells you what your roof actually needs and how it gets paid for, whether that is an insurance claim, financing or cash, from a licensed and insured Florida contractor."
audience: "Central Florida homeowners with an ageing roof or fresh storm and hail damage. They fear being taken advantage of after a storm, by a roofer who vanishes or by a claim that goes wrong, and they want to know what it will take and who pays before they commit. Most arrive on a phone from a Meta ad after a named storm, or from local search for their county."
actions:
  - { key: inspection, label: "Get a Free Roof Inspection", target: "#request", intent: "request an inspection or estimate", primary: true }
  - { key: call, label: "Call Caymar Roofing", target: "tel:+14072729966", intent: "speak to someone now" }
  - { key: checklist, label: "Get the Storm-Damage Checklist", target: "#checklist", intent: "stay in touch before they are ready" }
pages: [home, roofing, roof-replacement, roof-repair, roof-inspections, storm-damage, service-areas, orange-county, seminole-county, osceola-county, volusia-county, lake-county, polk-county, flagler-county, financing, about, contact, privacy-policy, terms-of-use]
proof:
  - "Florida certified general contractor licence CGC1533497 (the old site, every page; the client's questionnaire)"
  - "Florida CCC roofing licence CCC1333559, linked to its DBPR record (James, on Caymar's live site, 2026-11-10)"
  - "Fully insured (questionnaire). Carrier and cover not given, so the words only, no amount"
  - "1 year workmanship warranty (questionnaire). Final wording to follow"
  - "Service area: Orange, Seminole, Osceola, Volusia, Lake, Polk and Flagler counties (old site and questionnaire)"
  - "Residential and commercial roofs, no mobile homes (James, on Caymar's live site, 2026-11-04; was houses only in the questionnaire)"
  - "Financing through Smart Home PRO, logo and approved materials permitted, no rates, terms or amounts (questionnaire)"
  - "Phone 407-272-9966, address 1290 Tropic Park Dr, Sanford, FL 32773, email contact@caymarservices.com (questionnaire and old site)"
  - "unverified, not for publication: follow-up within 24 hours and appointment within 24 hours (questionnaire). Publishable only once the client commits to it in writing"
  - "not for publication: typical job about $20,000 (questionnaire, internal)"
  - "No reviews, ratings or quotes exist yet (check and crawl agree)"
vibe: [serious, calm, classic, real, local]
references: []
client_reference:
  url: "https://www.caymarservices.com/"
  name: "Caymar's own current site"
  likes: "It's a house that we put on roof on. We built that house"
  seeded: false
  takes: [palette, image_treatment, hero_architecture]
source_site:
  url: "https://www.caymarservices.com/"
  harvested: "2026-10-15"
  pages: 17
  assets: 10
  stale: ["Home Solutions / Case Financing as the lender (the call); the questionnaire corrected it to Smart Home PRO", "Five businesses on kmartservices.com (the call); the site is caymarservices.com with four divisions"]
assets:
  manifest: assets/manifest.json
  images: 10
  logo: "768x768 webp on the old site (favicon and og:image), not harvested. Julio holds the logo file and brand assets"
  palette: "Navy and gold, from the old site, kept (the report committed to it and the check lists it as working)"
  fonts: "Not supplied. The old site's typography is consistent; the family is chosen at sample"
  photos: "Ten harvested images. Only 001 (aerial, metal roof with solar) and, by the client's answer, 005 (the tan house the home hero shows) are roofs the client says are theirs. 003 and 008 are interiors labelled as Caymar's. The rest read as stock. No crew, no James, no before and after, no storm damage"
  footage: "None received. Client says photos and videos of real projects will follow"
  brand_doc: "None"
  existing_url: "https://www.caymarservices.com/"
  ai_generation: "no"
must_not_change:
  - "The paths Google has indexed: /roofing, /roofing/roof-replacement, /roofing/roof-repair, /roofing/roof-inspections, /roofing/storm-damage, /service-areas, /service-areas/<county>-county for all seven, /financing, /privacy-policy, /terms-of-use. Kept where the page survives, 301 otherwise"
  - "/es/ and its hreflang pairs: every page in Spanish at /es/<the English path>, built 2026-11-23 on the operator's instruction"
  - "Every field of the request form and the source data it passes (campaign, ad click, landing page), and the hand-off to Julio's database and the inbox"
  - "The navy and gold, the CGC licence shown the same way everywhere, the one tap from the hero button to the real form"
  - "Mail records on the domain (Microsoft 365) untouched at launch"
  - "Privacy policy and terms wording, written for this business, carried over"
  - "The financing wording: 'This is not a credit application', 'subject to credit approval', the application completed on the lender's secure portal"
constraints:
  - "Never reference James's previous roofing company: not its name, its revenue or its history, anywhere on the site (questionnaire)"
  - "Any claim about experience or track record goes to the client for approval before it is used (questionnaire)"
  - "No financing rates, terms or payment amounts, anywhere (questionnaire)"
  - "Real people, real projects, real customers. No stock or AI-looking imagery (questionnaire)"
  - "Roofing first. The other divisions get one line near the bottom of the home page, and nothing competes with the solar marketing on caymarsolutionservices.com and @caymarsolar (questionnaire; report section 10 question 3)"
  - "Residential and commercial roofs, no mobile homes (James, on Caymar's live site, 2026-11-04; was houses only in the questionnaire)"
  - "One phone number per page: 407-272-9966, Caymar Roofing (questionnaire; report R-03)"
  - "Financing referrals go through the same lead process as every other lead, tagged Lender Referral (questionnaire)"
experience_level: 3
range: editorial
launch_date: ""
approved: false

in_scope:
  - "A roofing-first site on caymarservices.com, a new front end built from scratch: home, a page per roofing service and per county, financing, about, contact, the legal pages, and Spanish if confirmed"
  - "The request form keeps every field and hands each lead to Julio's system and the inbox, so every lead still reaches the call centre"
  - "Analytics, Search Console and the Meta pixel in the client's name"
  - "The site goes live and the same website check is run again"
  - "After launch, design changes, content updates and the dated posts are ours, with access to the repository and the hosting; if the client prefers, Julio makes them from the handover"
  - "The front end repository handed to Julio at launch, with the form's hand-off to his system written down"
out_of_scope:
  - "The ads"
  - "The Google Business Profile verification, which is the client's"
  - "Julio's CRM and lead management: the form hands each lead to his system and nothing after that point is ours"
  - "Email campaigns"
  - "The solar marketing on caymarsolutionservices.com"
  - "Photography"
dependencies:
  - "Project photography: real roofs, the crew, James, finished jobs"
  - "Confirmation of the three photographs the current site calls Real Caymar work"
  - "The Smart Home PRO logo and approved wording"
  - "Julio on a call about where form submissions go, then DNS access through him. If the call slips, the form is built against the fallback in R-04"
  - "The answers to the six questions in section 10 of the report"
  - "Meta Business Manager partner access, and the Google account that owns GA4 and Search Console"
  - "Access to the website repository and the hosting through Julio, or the client's word that he makes the changes after launch from the handover"
  - "Every review they have, and the customer list for review requests"
  - "The go-ahead to create the Google Business Profile for Caymar Roofing"
  - "The mailing tool for the checklist, or the go-ahead to set one up"
  - "Priority cities and neighbourhoods, roof types, manufacturer certifications, insurance carrier and the warranty wording"
  - "A Spanish reader on their team for week 3, if Spanish stays in scope"
  - "Approval of any line about experience or track record before it is used"
assumptions:
  - "Positioning, promise and audience are derived from the call, the questionnaire and question 2 of the form, not stated by the client"
  - "The action is Get a Free Roof Inspection, the report's proposal; the client has not yet answered question 6 of section 10 (the alternative is Get a Free Estimate)"
  - "Spanish is in (operator's instruction, 2026-11-23: an English to Spanish switch in the bar and every page translated). Every page has a Spanish twin at /es/, the bar's ES / EN button goes to the same page in the other language, and the request form sends the same English values to the lead record. The translation was machine drafted and wants a Spanish reader on Caymar's team before launch"
  - "The other divisions get one line near the bottom of the home page (section 10 question 3, unanswered)"
  - "The house in their own site's home hero (harvest 005) is Caymar's work, from their reference answer. The audit had read it as stock; which picture they meant is still to confirm"
  - "The brand character is our reading, because the five pairs were not answered: premium over affordable, calm over energetic, rich over minimal on proof, serious over playful, classic over trendy"
  - "No generated imagery anywhere, from their wish for real people and real projects; sections without a real photograph carry a labelled stand-in in previews and never go live with it"
  - "Projects and Reviews pages wait until three photographed roofs and six real reviews exist (report section 4.2)"
  - "The form posts to the fallback in R-04 until Julio names his endpoint"
risks:
  - "Photography is the launch blocker: without real roofs the home, about and projects sections cannot go live (report section 8)"
  - "The CCC licence number and the warranty wording carry the roofing pages' credibility; without them only the CGC licence shows"
  - "DNS access through Julio holds the launch date"
  - "Seven county pages with no priority cities or local jobs risk reading as templated again until the towns arrive"
capabilities:
  domain: "caymarservices.com"
  domain_final: "caymarservices.com"
  admin: false
  editable: []
  filters: []
  forms:
    - { key: request, route: /api/request/, to: "", spam: turnstile }
    - { key: checklist, route: /api/checklist/, to: "", spam: turnstile }
  feeds: []
  embeds:
    - { name: "Google Analytics 4", purpose: "visits by source and the request conversion, in the client's own account", load: defer }
    - { name: "Meta pixel", purpose: "credit each request to the ad that brought it, fired on the form confirmation", load: defer }
  video: none
check:
  url: "http://184.72.215.18/r/565847f8c5c03076a225/"
  score: "59"
  checked: "2026-10-01"
  we_fix: [design, performance, copy, booking, seo, accessibility]
  needs_client: [copy, booking, seo, trust, retention, tracking]
  not_ours: []
---

# Brief: Caymar Services

## Positioning

Caymar Roofing replaces and repairs residential and commercial roofs across seven
Central Florida counties, for homeowners whose roof is ageing or was hit by a
storm and who need someone they can trust with the insurance claim or the
financing.

The segment is psychological: the homeowner who has just been hit, or knows the
roof is near its end, and is wary of storm chasers. From the call: "Target both
retail (cash/financing) and insurance roofing jobs; prefers full replacements over
repairs", "emphasis on storm damage and insurance-related roofing opportunities".
From the form, in their words: "Owners who own their homes, have aging roofs, or
have roof damage from storms and hail."

Caymar is a new business (started September 2026). The site does not lean on
years in business or a track record: the client has barred any reference to the
owner's previous company, and every experience claim goes to them for approval.
Credibility comes from the licences, insurance, warranty, the named team and
real photographed roofs instead.

## The promise

One free inspection tells you what your roof actually needs and how it gets paid
for, whether that is an insurance claim, financing or cash, from a licensed and
insured Florida contractor.

Supported by: the free inspection the current hero already offers; the CGC
licence and "fully insured" (questionnaire); Smart Home PRO financing
(questionnaire); insurance work as a stated focus (call). Secondary benefits,
not the promise: a 1 year workmanship warranty, and a call back within 24 hours
(not publishable until the client commits to it in writing).

## The visitor

- **Believes:** after a storm, roofers appear from nowhere and some are not
  honest; an insurance claim is complicated; a new roof is a large bill.
- **Fears:** a roofer who takes the deposit and disappears, a claim denied for
  a mistake made on day one, being pushed into a full replacement they do not
  need, a finance offer with hidden terms.
- **Wants:** to know quickly what is wrong, what it will take, who pays, and
  that the company is licensed, insured and local.
- **Arrives from:** Meta ads on a phone, mostly after a named storm (about $30
  a day today); local search by county; later, the Google Business Profile.
  Some search in Spanish (the call centre already serves them).

## The action

- **Primary: Get a Free Roof Inspection**, target `#request`: the request form,
  which closes every page, and which the hero button reaches in one tap (a check
  "keep" line). The contact page carries the form at the top. Every field of the
  current form is kept. Evidence: report section 4.2 and section 10 question 6;
  the current hero says "free roof inspection" and the client's ads target storm
  homeowners, who are asking for exactly that. Not yet confirmed by the client.
- **Call Caymar Roofing**, `tel:+14072729966`, beside the primary everywhere as
  the second way in. One number only.
- **Get the Storm-Damage Checklist**, an email box on the home and storm damage
  pages only, for the visitor who is not ready (R-05, check criterion for Repeat
  Customers). It is a small form, never a button competing with the primary.

Financing interest is not a separate action: it goes through the same request
form, tagged Lender Referral, and the lender's own portal is reached only after
the call centre has spoken to them, as the current site and the questionnaire
both describe. No other label for any of these appears anywhere.

## Proof inventory

| Item | Source | Status |
|---|---|---|
| FL certified general contractor licence CGC1533497 | old site, every page; questionnaire | confirmed by client |
| FL CCC roofing licence CCC1333559 | James, Caymar's live site, 2026-11-10 | confirmed; shown in the credentials band, linked to its DBPR record |
| Fully insured | questionnaire | confirmed; no carrier or cover amount, so no figure |
| 1 year workmanship warranty | questionnaire | confirmed; written terms on request (Caymar's live wording, 2026-11-04) |
| Seven counties: Orange, Seminole, Osceola, Volusia, Lake, Polk, Flagler | old site, questionnaire | confirmed |
| Residential and commercial roofs, no mobile homes | James, Caymar's live site, 2026-11-04 | confirmed; replaces houses only |
| Smart Home PRO financing, logo and approved materials permitted | questionnaire | confirmed; materials to follow; no rates, terms or amounts |
| 407-272-9966, 1290 Tropic Park Dr, Sanford, FL 32773, contact@caymarservices.com | questionnaire, old site | confirmed |
| Lead follow-up and appointment within 24 hours | questionnaire | unverified for publication; needs a written commitment |
| Typical job about $20,000 | questionnaire | internal, never published |
| Reviews, ratings, quotes | none exist | the review strip is built empty of claims and filled only from real reviews |
| Years in business, jobs completed, any track record | none | not used; client approval required for any such line |

No number appears on the site that is not in this table.

## Pages and purpose

| Page | Purpose | Must contain |
|------|---------|--------------|
| home | Prove competence and coverage fast, then take the request | The promise, Get a Free Roof Inspection, the roofing number, the seven counties, the review strip near the top once reviews exist, real roofs, the licences, how it works, the checklist box, one line naming the other divisions near the bottom |
| roofing | The services hub at the indexed /roofing path | The four roofing services by the job the homeowner has, what drives the price, the action |
| roof-replacement | The job they want most | The work step by step, materials, how long, the warranty, what drives the price, what the homeowner gets in writing, the action |
| roof-repair | The leak before it becomes a replacement | The same structure as replacement, and when a repair is the honest answer |
| roof-inspections | The free first step | What is checked, how long it takes, what they receive afterwards, that it is free, the action |
| storm-damage | Where the ads land after a named storm | The first 48 hours, what Caymar documents, how a claim works with them, the dated storm posts, the checklist box, the action |
| service-areas | The county index at the indexed path | The seven counties, each linking to its page |
| orange-county, seminole-county, osceola-county, volusia-county, lake-county, polk-county, flagler-county | Local search, at /service-areas/<county>-county/ | Named towns in the county (when priority cities arrive), jobs done there as they accumulate, the services, the action |
| financing | Make the retail job possible | Smart Home PRO by logo, "This is not a credit application", subject to credit approval, the lender's secure portal later, no rates or amounts, the action |
| about | Who is behind a company that started in September | James and the team by name and photograph, the licences, insurance, the warranty. No previous company, no unapproved track record |
| contact | Act in under a minute | The action and the form at the top, the roofing number as tap to call, address, email, what happens next |
| privacy-policy | Carry over | The current wording, written for this business |
| terms-of-use | Carry over | The current wording |

The sample builds home and the two pages that carry the promise: storm-damage
(where the ads land) and roof-inspections (the free first step the action names).

Deferred, by the report's own conditions: projects (at three photographed
roofs), reviews (at six real reviews), the Spanish pair at /es/ (if confirmed),
and the dated storm posts list, which begins with the first post at launch.
`library.py check`: the library's `services` is the `roofing` hub plus its four
service pages; `work` is the deferred projects page.

## Assets received

From `node scripts/brand-assets.mjs list caymar-services` (10 of 10, all harvested):

| id | size | shows | provenance |
|---|---|---|---|
| 001 | 1100x688 | aerial, white metal roof with solar panels and a pool | labelled Caymar's on the old site; the only roof among the three; confirm |
| 002 | 1200x800 | call centre staff in headsets | reads as stock; not used |
| 003 | 900x579 | remodelled bathroom | labelled Caymar's; not roofing, not used on the roofing site |
| 004 | 1400x1000 | woman in a headset at a laptop | reads as stock; not used |
| 005 | 1600x900 | large tan house, palms, fountain | the old home hero. The client's reference answer says "We built that house"; the audit read it as stock. Treated as theirs, to confirm |
| 006 | 1200x900 | workers on scaffolding re-roofing a house | reads as stock; not used |
| 007 | 1200x900 | modern house, flat roof panels | solar, reads as stock; not used |
| 008 | 1200x900 | kitchen, marble island | labelled Caymar's; not roofing |
| 009 | 1200x900 | workers in hard hats, wheelbarrow | reads as stock; not used |
| 010 | 1400x1000 | bright kitchen | reads as stock; not used |

Usable on the roofing site: 005 (hero) and 001, both pending confirmation. No
generated imagery (`ai_generation: no`), so every other image slot is a labelled
stand-in in previews and nothing ships with one:

- home: recent work, the people strip
- roof-replacement, roof-repair, roof-inspections: the work photographs
- storm-damage: storm damage and documentation photographs
- about: James and the team
- county pages: local jobs

No logo file yet (Julio has it); the sample uses the old site's 768x768 mark if
it can be fetched, otherwise a type-set wordmark marked as a stand-in.

## Constraints and non-negotiables

The list in the frontmatter is the client's own, from the questionnaire. The
form's must-have and must-avoid boxes were left blank, so nothing was added
from them; the blank is not read as "nothing else", and the derived items are
under assumptions where they can be struck out. Also binding: rule 4 on every
number, and no rates, terms or amounts near the financing.

## Scope, as the client was shown it

Copied from page 2 of the recommendations report, unchanged since.

**In:** a roofing-first site on caymarservices.com, a new front end built from
scratch: home, a page per roofing service and per county, financing, about,
contact, the legal pages, and Spanish if they confirm it. The request form keeps
every field and every lead still reaches the call centre. Analytics, Search
Console and the Meta pixel in their name. The site goes live and the same check
is run again. After launch, design changes, content updates and the dated posts
are ours, which needs access to the repository and the hosting; if they would
rather Julio makes them, we hand him the repository and nothing waits on us.

**Not included:** the ads, the Business Profile verification (theirs), Julio's
CRM and lead management, email campaigns, the solar marketing on their other
site, and photography.

**What the sign off covers:** the client's sign off of the sample fixes the
layout of every page, the palette, the typeface and the way the site moves. Not
the remaining pages, the final wording, their real photography or the
integrations. Those come after, in the direction they signed off, and are seen
in a working preview.

### The check, and whose each line is

Score 59 of 100, grade C, checked 1 October 2026. No target score is set.

**We fix (the build moves these):**

- Website Design: "An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead."
- Website Design: "Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number."
- SEO: "Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild."
- SEO: "A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to."
- Accessibility: "Darkening that gold label colour, or adding a darker background behind it, is a one-line style change."
- Accessibility: "The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size."
- Keep, all seven: the navy and gold consistent with a clean mobile menu; under half a second and under half a megabyte; short copy that leads with the homeowner's problem; the hero button one tap from the real form; the specific title and description with the address and phone in structured data; the licence number shown the same way everywhere; every form field labelled.

**Needs the client:**

- Reviews, Ratings & Trust: "A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone." We build the strip; the reviews must exist.
- Repeat Customers & Follow-up: "Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good." We build the box; it needs the mailing tool.
- Tracking & Analytics: "Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable." We install; the accounts and Meta partner access are theirs.
- Booking needs Julio's endpoint, Copy needs the licence, warranty and materials facts, SEO needs the priority cities and the Business Profile (report section 9).

**Not ours:** none. Section 9 of the report names no category the engagement
leaves alone.

## Evidence vs assumption

**Stated by the client:** everything in constraints, the proof table's
"confirmed" rows, the customer sentence, and their reference answer.

**Derived, with the evidence:**

- Positioning and promise: the call ("retail and insurance", "full replacements
  over repairs"), the questionnaire ("emphasis on storm damage and insurance"),
  form question 2.
- Audience and arrival: the questionnaire's ad audience and budget, the
  report's walkthrough in 4.1.
- The primary action and its label: report 4.2 and the current hero; the
  client's answer to section 10 question 6 is outstanding.
- Pages: the trades-contractor library (home, services, about, contact, work
  when three jobs are photographed) combined with the report's page plan and
  the 17 indexed English paths. The library's single services page becomes the
  roofing hub and four service pages, and the county pages stay, because the
  report committed to both.
- Category: trades-contractor, the library's entry for roofers.

**Defaults, because the form was not finished:** the form shows 2 of 4
answered and was never formally submitted (last saved 19 October). Question 3
(the five pairs) was skipped, so range `editorial`, experience level 3 and the
vibe words are ours: real photography with captions, calm and serious, classic,
in their navy and gold. Question 4 was left blank, so no new constraints were
added beyond the questionnaire's.

**The reference pick:** they chose their own current site, and what they like is
the house in it ("We built that house"), not a layout. So the pick takes the
palette, the image treatment (their own work, large, at the top) and the hero
architecture of a full photograph of a finished house. It was not seeded into
the library: it is the client's own site, not a reference for another roofer.
The audit's reading of image 005 as stock is overruled by the client on a
matter only they can know, and recorded as an assumption until they say which
picture they meant.

**Not decided by us and left open:** Spanish, the divisions line, the action
label, the form's destination. Each has a default above and none blocks the
sample.
