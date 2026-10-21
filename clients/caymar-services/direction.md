---
slug: "caymar-services"
signed_off_on: ""
name: "Licensed, in writing"
read: "A calm, navy and gold roofing site that answers a wary homeowner's two questions, what does my roof need and who pays, before it asks for anything."
design_read: "Reading this as: a local trades site for Central Florida homeowners after a storm or near the end of a roof, with a serious, calm, classic language, leaning toward Swiss rational discipline in the client's own navy and gold."
dials:
  variance: 4
  motion: 3
  density: 4
theme: light
stack: astro
grammar: multi-page
pattern: "Trades contractor home (site library), with the who pays switch after the jobs"
pattern_source: studio-overlay
typography:
  heading: "Libre Franklin"
  body: "Public Sans"
  character: "Swiss rational sans with very strong hierarchy"
  font_override: true
  font_override_reason: "The design system returned EB Garamond and Lato, its law firm pairing. Taste 4.1 allows a serif only for editorial, luxury or heritage briefs with a stated reason, and a roofer is none of those; EB Garamond was also the last serif this studio shipped (alder-inn). Libre Franklin is the American gothic of signs and newspapers, serious and classic without dressing a contractor as a lawyer, and Public Sans is plain-spoken body type built for public information. Both are on Google Fonts and self hosted through fontsource."
palette:
  family: "authority navy + trust gold, on slate white"
  source: "brand"
variation:
  theme_paradigm: "Pristine Light Mode"
  background: "Pure solid field with soft ambient gradient depth"
  hero_architecture: "Massive Image-First Hero with restrained text"
  section_system: "Swiss grid discipline"
  signature_components:
    - "Off-Grid Editorial Layout"
    - "Layered Image Crop Frames"
    - "Vertical Rhythm Lines"
    - "Pristine Gapless Bento Grid"
  motion_languages:
    - "cinematic fade-through energy"
    - "smooth accordion expansion energy"
fingerprint:
  pattern: "Library trades home with the promise in the middle: hero, jobs, who pays, work, credentials, process, areas, checklist, request, divisions"
  nav: "Opaque white bar with a hairline, 72px on one line from 1024px (wordmark, four links, phone, gold primary); below that a 104px masthead with a navy call button and the links on a second row"
  hero: "Full bleed photograph of the house the client built, with a solid navy copy panel overlapping its lower edge off the grid, gold primary and the call link"
  sections: "Ruled index, segmented switch, layered photo frames, navy licence band in oversized gold type, rhythm-line timeline, county list beside the office, email band, form split"
  close: "Every page ends at the full request form on white beside a navy column of what happens next and the one phone number, at #request"
  signature: "Who pays: a three way switch (insurance claim, financing, cash) that fades through to that route's path with Caymar, built from native radios and no JavaScript"
---

# Direction: Caymar Roofing

## What this direction is

Licensed, in writing: a calm, navy and gold roofing site that answers a wary
homeowner's two questions, what does my roof need and who pays, before it asks
for anything.

It speaks to a Central Florida homeowner on a phone, often straight from an ad
after a named storm, who is afraid of being taken in by a roofer who vanishes or
a claim that goes wrong. What it does that a default roofing site does not: it
puts the money question in the middle of the home page as something you can
operate (the who pays switch), and it sets the licence number as the biggest
type after the headline, because that is what a careful person looks for.

## Design read

Reading this as: a local trades site for Central Florida homeowners after a
storm or near the end of a roof, with a serious, calm, classic language, leaning
toward Swiss rational discipline in the client's own navy and gold.

Calm because the visitor arrives anxious and a loud site reads as a storm
chaser. Classic and Swiss because the content is facts (licences, counties, a
form with sixteen fields) and a strict grid makes facts look checked.

## Dials and why

| Dial | Value | Reason from brief |
|------|-------|-------------------|
| variance | 4 | local-service, trust-first preset is 4-6; range editorial takes 1 off; redesign-overhaul treats visuals as greenfield. A wary audience wants a page that looks orderly. |
| motion | 3 | preset 3-5, editorial takes 1 off. experience_level 3. Hover, focus, the switch and the questions only; no scroll reveals, so the ad visitor on a phone never waits for content to arrive. |
| density | 4 | preset 3-4, editorial would take 1 off; put back by 1 because the brief reads "rich over minimal on proof" and every section carries a fact a homeowner checks. |

## Design system

`design-system/caymar-services/MASTER.md`, generated as "Legal Services", which
returned the "Authority navy + trust gold" palette: the only system palette
whose two hues are the client's. A first run as Hyperlocal Services returned
green and orange and was discarded (re-run with `--force`).

- **Accepted:** every colour role except two (background #F8FAFC, foreground
  #0F172A, card #FFFFFF, muted #E9EEF5, muted foreground #475569, border
  #CBD5E1, secondary #1E40AF, ring), the spacing scale at density 4, the subtle
  scroll and hover timings (200 to 250ms), the AVOID list.
- **Overridden, by the client:** primary #1E3A8A becomes the client's navy
  #0B1F3A and accent #B45309 becomes the client's gold #D4A72C, both from the
  old site's `app.css` and both on the brief's must_not_change list. Gold is a
  fill only (navy on gold 7.4:1); gold as text on a light ground is gold-ink
  #8A6A12 (4.8:1), which answers the check's accessibility line about the gold
  label. Destructive darkened one step to #B91C1C for error text on white.
- **Overridden, by taste:** the fonts (below); the MASTER button's
  `transition: all` (lint bans it); the card hover lift (cards here are not
  clickable, so they do not move).
- **Not used:** the GSAP scroll reveal. At motion 3 there are no scroll reveals.
- Tokens live once in `site/src/styles/tokens.css`. One radius, 4px, for every
  control and frame. Off-black #0F172A, never #000.

## Typography decision

Libre Franklin (headings, 650 to 800) with Public Sans (body, 400 to 600). Swiss
rational character: hierarchy from weight and colour, not from scale alone.
`font_override: true`, reason in the frontmatter. Serif discipline: no serif at
all; not Fraunces, not Instrument Serif, and not the system's EB Garamond.
Self hosted through `@fontsource-variable/*`, no Google Fonts link.

## Variation commitments

- Theme paradigm: Pristine Light Mode (slate white page, navy bands for weight).
- Background: Pure solid field with soft ambient depth (flat fields, one tinted
  shadow on framed things, no texture).
- Typography: Swiss rational sans with very strong hierarchy.
- Hero: Massive Image-First Hero with restrained text (the client's own house,
  their reference pick).
- Section system: Swiss grid discipline (one 1200px grid, ruled lists, hairline
  tables).
- Signature components: Off-Grid Editorial Layout (the hero panel overlapping
  the photograph), Layered Image Crop Frames (photographs set off a navy or gold
  plate), Vertical Rhythm Lines (the process timeline), Pristine Gapless Bento
  Grid (what an inspection checks).
- Motion: cinematic fade-through (the who pays panels), smooth accordion
  expansion (the questions).

## Signature move

**Who pays.** On the home page at `#paid`, under the headline "Three ways a roof
gets paid for.", a segmented control of
three options: Insurance claim, Financing, Cash (Phosphor shield-check, bank,
money). Each option is a native radio (`name="paid-route"`, the first checked),
its label styled as a segment; the chosen segment is navy with gold icon. Below
it three panels stacked in one grid cell (so the section never changes height),
each with the route name, who pays in one bold line, a sentence on who it suits,
the three step path with Caymar on a ticked vertical line, and that route's small
print across the foot. The chosen panel fades through: opacity 0 to 1 and a 6px
rise over 240ms, others `visibility: hidden` after the fade. Arrow keys move
between options; focus draws a ring on the segment. Reduced motion makes the
swap instant. No JavaScript. Content in `src/content/items/route-*.yaml`; the
financing panel carries the client's wording and no rate, term or amount.

## Fingerprint gate

| Dimension | This direction |
|---|---|
| pattern | Library trades home, with the who pays switch after the jobs |
| nav | Opaque white bar, hairline, one line from 1024px, masthead below |
| hero | Full bleed client photograph, navy panel off the grid |
| sections | Ruled index, switch, layered frames, licence band, timeline, county split, email band, form split |
| close | The full request form at #request on every page |
| signature | Who pays switch, no JavaScript |

The cross client registry (`registry/FINGERPRINTS.md`) was removed on
2026-10-02, so there is no row to compare against. Result: all six filled.

## Page specs

Motion at dial 3 everywhere: hover and focus states (180ms), no scroll reveals.
"Stand in" is the labelled frame of `components/ui/StandIn.astro`, never
shipped. Every page takes `layouts/Base.astro` and ends with the shared request
section at `#request`. Paths are the indexed ones from the brief; the sample
serves its two depth pages at `/storm-damage/` and `/roof-inspections/` and
build moves them under `/roofing/` with no other change.

### home
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | hero | full bleed photo, navy panel off grid | promise headline, 20 word lede, Get a Free Roof Inspection, Call Caymar Roofing | 005 (the house, client's reference) | none |
| 2 | reviews | quote strip | 4 or 5 real reviews with names and stars, only once they exist (check criterion); renders nothing until `reviews/` has entries | none | none |
| 3 | jobs | ruled index | the four services by the homeowner's job, each with what drives the price; links to their pages | none (Phosphor) | arrow nudge on hover |
| 4 | paid | segmented switch | insurance, financing, cash: who pays, the path, the small print | none | fade-through 240ms |
| 5 | work | layered frames | finished roofs with job and town captions below | 001, then `--tag roof` from the crew's photographs; stand ins until then | none |
| 6 | credentials | navy licence band | CGC licence in oversized gold, insured, warranty, houses only; CCC licence when its number arrives | none | none |
| 7 | process | rhythm-line timeline | first call to final inspection, unnumbered, inspection free | none | none |
| 8 | areas | county split | seven counties linking to their pages, the Sanford office, priority towns when sent | none | none |
| 9 | checklist | signup band | the storm-damage checklist email box | none | button fill on hover |
| 10 | request | form split | the full request form, what happens next, the phone | none | none |
| 11 | divisions | one line | the other Caymar divisions, no links | none | none |

### roofing
At `/roofing/`, the services hub.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, framed photo | who the four services are for, the action, licence | `--tag roof --orientation landscape` (crew photographs); 001 until then | none |
| 2 | services | ruled index (home jobs component, page variant) | the four services, what each involves, what drives the price, link | none | arrow nudge |
| 3 | choose | ruled fact table | the honest comparison: when repair, when replace, when nothing | none | none |
| 4 | paid | navy path band | the three ways it gets paid, linking to financing and storm damage | none | none |
| 5 | request | form split | the form | none | none |

### roof-replacement
At `/roofing/roof-replacement/`. Ogilvy long copy is correct here.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, framed photo | the job, the action, licence | `--tag roof --tag replacement` from the crew; stand in until then | none |
| 2 | steps | rhythm-line timeline | the work step by step, tear off to final inspection, how long | none | none |
| 3 | materials | gapless bento | the materials offered, once Caymar names them | `--tag shingle`, `--tag tile`, `--tag metal`; stand ins | none |
| 4 | price | ruled fact table | what drives the price, what the homeowner gets in writing, the warranty | none | none |
| 5 | paid | segmented switch (shared) | insurance, financing, cash | none | fade-through |
| 6 | questions | accordion | real questions | none | accordion |
| 7 | request | form split | the form | none | none |

### roof-repair
At `/roofing/roof-repair/`. The replacement structure, with an honest answer.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, framed photo | the leak, the action, licence | `--tag repair`; stand in | none |
| 2 | steps | rhythm-line timeline | finding the leak, the repair, how long | none | none |
| 3 | honest | navy statement | when a repair is the honest answer and when it is not | none | none |
| 4 | price | ruled fact table | what drives the price, what is in writing, the warranty | none | none |
| 5 | questions | accordion | real questions | none | accordion |
| 6 | request | form split | the form | none | none |

### roof-inspections
At `/roofing/roof-inspections/` (sample: `/roof-inspections/`). Built.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, gold-framed square photo | free inspection and a straight answer, the action, licence | 001 | none |
| 2 | checked | gapless bento, 3 by 2 | the six things checked | none (Phosphor) | none |
| 3 | terms | ruled fact table | cost, commitment, time on site, who comes | none | none |
| 4 | receive | split with photo frame | what they keep afterwards | `--tag report`; stand in | none |
| 5 | honest | navy statement | if the roof is fine, we say so | none | none |
| 6 | request | form split | the form | none | none |

### storm-damage
At `/roofing/storm-damage/` (sample: `/storm-damage/`). Built. Where the ads land.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | navy type head | storm hit the roof, the action, the call, licence | none, by design | none |
| 2 | first | ruled check list | the first 48 hours | none (Phosphor) | none |
| 3 | documents | split with photo frame | what Caymar documents | `--tag storm --tag damage`; stand in | none |
| 4 | claim | navy path band | how a claim works with them, not-an-adjuster line | none | none |
| 5 | posts | dated list | the dated storm posts, newest first, from the first post at launch | each post's own photograph | none |
| 6 | questions | accordion | questions after a storm | none | accordion |
| 7 | checklist | signup band | the checklist box | none | button fill |
| 8 | request | form split | the form | none | none |

### service-areas
At `/service-areas/`.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | navy type head | seven counties, the action | none | none |
| 2 | counties | county split | the seven, each a link to its page, with its towns once sent | none | none |
| 3 | office | ruled fact table | the Sanford office, houses only | none | none |
| 4 | request | form split | the form | none | none |

### orange-county
The county template, at `/service-areas/orange-county/`. Every county page below
takes the same spec with its own words, so none reads as a copy of another once
the towns and jobs arrive.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, framed photo | roofing in the county, the action, licence | a job photographed in the county; stand in | none |
| 2 | towns | ruled index | the towns Caymar works in there (from the client) | none | none |
| 3 | jobs | layered frames | jobs done there, as they accumulate | `--tag <county>` | none |
| 4 | services | ruled index (home jobs component) | the four services | none | arrow nudge |
| 5 | request | form split | the form | none | none |

### seminole-county
County template (see orange-county), at `/service-areas/seminole-county/`. The office county: the office block joins the head.

### osceola-county
County template (see orange-county), at `/service-areas/osceola-county/`.

### volusia-county
County template (see orange-county), at `/service-areas/volusia-county/`.

### lake-county
County template (see orange-county), at `/service-areas/lake-county/`.

### polk-county
County template (see orange-county), at `/service-areas/polk-county/`.

### flagler-county
County template (see orange-county), at `/service-areas/flagler-county/`.

### financing
At `/financing/`.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head | paying over time, the action | Smart Home PRO logo (approved materials) | none |
| 2 | notice | navy statement | "This is not a credit application", subject to credit approval | none | none |
| 3 | steps | rhythm-line timeline | tell us, we call, we review, the lender's secure portal | none | none |
| 4 | request | form split | the same form, Financing preselected in "How would you like to pay?" (the Lender Referral tag) | none | none |

### about
At `/about/`.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | opening | off-grid editorial | who started Caymar Roofing in September 2026 and why; no previous company, no unapproved track record | James, photographed; stand in | none |
| 2 | people | layered frames | James and the team by name, role, one human detail | `--faces` from the client's photographs; stand ins | none |
| 3 | standard | ruled fact table | how they work, stated so a visitor could check it | none | none |
| 4 | credentials | navy licence band (home component) | licences, insured, warranty | none | none |
| 5 | request | form split | the form | none | none |

### contact
At `/contact/`.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | request | form split, at the top | the action and the full form first, nothing above it | none | none |
| 2 | reach | county split | the phone as tap to call, address, email | none | none |
| 3 | next | rhythm-line timeline | what happens next, with the call back time once committed | none | none |

### privacy-policy
At `/privacy-policy/`. A single reading column (65ch), h2 per heading, the old
site's wording carried over unchanged (brief must_not_change), last updated line
at the top. No action panel beyond the shared footer.

### terms-of-use
At `/terms-of-use/`. As privacy-policy: one reading column, the old wording
unchanged.

## Anti-patterns for this build

From the system's AVOID list: outdated design, hidden credentials, AI purple or
pink gradients, emoji icons, missing pointer cursors, layout-shifting hovers,
text under 4.5:1, instant state changes, invisible focus.

The taste bans that bite hardest here:
- No stock or generated imagery (the client's own rule): a labelled stand in, never a picture that pretends.
- No number without a source in brief.proof: no years in business, no jobs counted, no "24 hours" until it is in writing, no rates or amounts near financing.
- No em or en dashes anywhere.
- No two labels for one action; the phone is 407-272-9966 and nothing else.
- No small gold text on a light ground; gold is a fill.
- No three identical cards in a row; no eyebrows; no section numbers or "Step 1" labels; no scroll cues; no decorative dots.
- No `filter` animation, no `transition: all`, no scroll listeners.
- No hamburger: the links fit, and a menu you open is a step between the visitor and the form.

## Open decision

None.
