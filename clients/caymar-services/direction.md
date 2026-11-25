---
slug: "caymar-services"
signed_off_on: ""
name: "Storm black, in writing"
read: "A bold, black and orange roofing site in tall condensed capitals that answers a wary homeowner's two questions, what does my roof need and who pays, before it asks for anything."
design_read: "Reading this as: a local trades site for Central Florida homeowners after a storm or near the end of a roof, in a loud, confident, square edged language taken from the client's Bold reference (Janney Roofing), chosen by Caymar on 2026-10-28."
client_choice:
  date: "2026-10-28"
  option: "janney"
  staged_at: "https://caymar-option-janney.vercel.app/"
  replaces: "Licensed, in writing (navy and gold, Libre Franklin and Public Sans)"
dials:
  variance: 5
  motion: 6
  density: 4
theme: light
stack: astro
grammar: multi-page
pattern: "Trades contractor home (site library), process and licence straight under the hero, the who pays switch after the jobs"
pattern_source: studio-overlay
typography:
  heading: "Oswald"
  body: "Archivo"
  character: "Condensed industrial capitals over a plain grotesque"
  font_override: true
  font_override_reason: "Set by the client's pick of the Janney option: tall condensed capitals are the reference's attitude. Oswald for everything that shouts, Archivo for reading. Both self hosted through fontsource."
palette:
  family: "Caymar navy + gold, on white and light grey (since 2026-11-23; was storm black + signal orange)"
  source: "client"
  source_url: "https://www.caymarservices.com/assets/css/option1-caymar-brand.css?v=9"
variation:
  theme_paradigm: "Hard banded light and dark"
  background: "Pure solid fields, hard section changes between black, white and concrete grey"
  hero_architecture: "Black ground, photograph bleeding in from the right, huge condensed headline"
  section_system: "Square edged grid with numbered black tabs"
  signature_components:
    - "Numbered Tab Strip"
    - "Layered Image Crop Frames"
    - "Black Licence Band in oversized type"
    - "Pristine Gapless Bento Grid"
  motion_languages:
    - "cinematic fade-through energy"
    - "smooth accordion expansion energy"
    - "staggered scroll reveal and drawn line illustration (operator's change, 2026-11-23)"
fingerprint:
  pattern: "Library trades home with the promise in the middle: hero, process, credentials, jobs, who pays, work, areas, checklist, request, divisions"
  nav: "Solid black bar with a 3px orange rule under it, 72px on one line from 1024px (wordmark, links, the call as an orange outlined box, the primary as the orange fill); below that, since 2026-11-25, one 72px line too (wordmark, language, a 48px call button, the primary from 640px, and a 48px menu button whose panel under the bar stacks the links). Since 2026-11-23 the actions start with a 48px language switch (ES on English pages, EN on Spanish ones), a white hairline box beside the two orange buttons. Since 2026-11-23 the wordmark is Caymar's own gold logo (brand asset caymar-logo, navy ground removed), also in the footer, and its C mark is the favicon"
  hero: "Black ground, the client's house photograph dissolving into the black under the type, the headline in huge condensed capitals with its last clause in orange, and (operator's change, 2026-11-23, after gravityroof.com) a short request form on a white sheet with an orange top edge beside the copy, below it on a phone; the full form still closes the page"
  sections: "Numbered tab strip, black licence band, ruled index, segmented switch, layered photo frames, county grid, email band, form split"
  close: "Every page ends at the full request form beside a black column of what happens next and the one phone number, at #request"
  signature: "Who pays: a three way switch (insurance claim, financing, cash) that fades through to that route's path with Caymar, built from native radios and no JavaScript"
---

# Direction: Caymar Roofing

## What this direction is

Storm black, in writing: a bold, black and orange roofing site that answers a
wary homeowner's two questions, what does my roof need and who pays, before it
asks for anything.

**Chosen by the client on 2026-10-28.** Caymar's form named their own site
rather than one of the four inspirations, so four options were built on the
same words and photographs, one per inspiration, and staged for them to see.
They picked the one after their "Bold" reference, Janney Roofing
(caymar-option-janney.vercel.app). It replaces the first direction, "Licensed,
in writing" (navy and gold, Libre Franklin and Public Sans). Their brief listed
the old navy and gold as must not change; this pick is their decision on that
and overrides it (precedence: the client decides). The words, the pages, the
actions and the photographs did not change.

It speaks to a Central Florida homeowner on a phone, often straight from an ad
after a named storm, who is afraid of being taken in by a roofer who vanishes or
a claim that goes wrong. It still puts the money question in the middle of the
home page as something you can operate (the who pays switch), and sets the
licence number as the biggest type after the headline.

## Design read

Reading this as: a local trades site with a loud, confident, square edged
language. Black grounds, one orange, tall condensed capitals, numbered black
tabs and hard changes between black, white and a warm concrete grey. Nothing of
Janney's is copied but the attitude.

## Dials and why

| Dial | Value | Reason |
|------|-------|--------|
| variance | 5 | up one from 4: hard banding and the off grid hero photograph are part of the reference's attitude. |
| motion | 6 | Raised from 3 at the operator's request on 2026-11-23 ("cool transitions, animations, illustrations"): page to page view transitions, every block after the hero rising in on scroll (photographs wipe open), numbered tabs and kicker rules drawing in, a gold sheen on buttons, a gold reading bar along the top, the hero photograph settling closer, a hairline roof illustration drawing itself behind the hero copy, and a blueprint of roof lines over every navy band. Transform, opacity, clip-path and stroke offset only; nothing moves for reduced motion and nothing is hidden without JavaScript. |
| density | 4 | unchanged. Every section carries a fact a homeowner checks. |

## Design system

Tokens live once in `site/src/styles/tokens.css`, rewritten for this option.
The old role names (navy, gold, gold-ink, navy-soft) are kept as aliases of the
new colours, so a component that asks for "navy" gets black and "gold" gets
orange. `design-system/caymar-services/MASTER.md` describes this system; the
generated navy and gold one it replaced was removed.

**Palette changed 2026-11-23, operator's request:** "change color scheme to
the one on this website", caymarservices.com. Its brand stylesheet sets navy
#0B1F3A and gold #D4A72C, so the layout, type and shapes below are unchanged
and every "black" in this file now reads navy and every "orange" reads gold.
The token role names (black, orange, orange-ink) were kept, so no component
changed but the home hero's photo fade, which was written in raw black.

- Navy #0B1F3A (grounds), panels #102D4A and #163A63 on navy, deep #07162B.
- Gold #D4A72C as a fill and as text on navy (7.4:1), hover #E3BE55. On light
  grounds gold text is the ink #87640F (5.4:1 on white, 5.0:1 on #F4F6F8).
  Navy type on the gold, never white.
- Steel #C5D1DF for secondary text on navy (9.1:1 on #102D4A), #F4F6F8 as the
  light alternate ground, muted text #526071 (5.9:1 on it), borders #DFE4EA.

The black and orange values it replaced, for the record: black #0E0E0E, char
#161616 and #222222, orange #F07C1B (ink #B84A08), steel #B8B8B8, concrete
#F3F2EF, muted #555555.
- Square edges: one radius, 0px.

## Typography decision

Oswald Variable (headings, set in capitals) with Archivo Variable (body).
Condensed industrial character: hierarchy from size and case. No serif.
Self hosted through `@fontsource-variable/*`, no Google Fonts link.

## Variation commitments

- Theme paradigm: hard banded light and dark.
- Background: pure solid fields, no gradient but the hero photograph's fade.
- Typography: condensed industrial capitals over a plain grotesque.
- Hero: black ground, photograph bleeding in from the right.
- Section system: square edged grid, numbered black tabs.
- Signature components: the numbered tab strip (the process, straight under
  the hero), layered image crop frames, the black licence band in oversized
  type, the gapless bento of what an inspection checks.
- Motion: cinematic fade-through (the who pays panels), smooth accordion
  expansion (the questions).

## Signature move

**Who pays.** On the home page at `#paid`, under the headline "Three ways a roof
gets paid for.", a segmented control of three options: Insurance claim,
Financing, Cash. Each option is a native radio (`name="paid-route"`, the first
checked), its label styled as a square segment; the chosen segment is black
with an orange icon. Below it three panels stacked in one grid cell, each with
the route name, who pays, who it suits, the path with Caymar on numbered tabs,
and that route's small print. The chosen panel fades through (opacity and a
6px rise, 240ms). Arrow keys move between options. Reduced motion makes the
swap instant. No JavaScript. Content in `src/content/items/route-*.yaml`.

## Fingerprint gate

| Dimension | This direction |
|---|---|
| pattern | Library trades home, process and licence under the hero, who pays after the jobs |
| nav | Solid black bar, 3px orange rule, one line at every width; below 1024px the links are behind a menu button |
| hero | Black ground, client photograph dissolving into it, huge condensed headline |
| sections | Numbered tabs, licence band, ruled index, switch, layered frames, county grid, email band, form split |
| close | The full request form at #request on every page |
| signature | Who pays switch, no JavaScript |

Result: all six filled.

## Page specs

Where a layout family below says "navy" read black, and "gold" read orange:
the specs were written for the first direction and the tokens alias the old
names onto the new colours.

Motion at dial 3 everywhere: hover and focus states (180ms), no scroll reveals.
"Stand in" is the labelled frame of `components/ui/StandIn.astro`, never
shipped. Every page takes `layouts/Base.astro` and ends with the shared request
section at `#request`. Paths are the indexed ones from the brief; the sample
serves its two depth pages at `/storm-damage/` and `/roof-inspections/` and
build moves them under `/roofing/` with no other change.

### home
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | hero | black ground, photo bleeding in from the right, huge condensed headline | promise headline, 20 word lede, Get a Free Roof Inspection, Call Caymar Roofing | 005 (the house, client's reference) | none |
| 2 | process | numbered tab strip | first call to final inspection, five numbered tabs on one rule, inspection free | none | none |
| 3 | credentials | black licence band | CGC licence in oversized type, insured, warranty, residential and commercial; the CCC licence linked to its DBPR record, and Caymar Roofing's Instagram and Facebook | none | none |
| 4 | reviews | quote strip | 4 or 5 real reviews with names and stars, only once they exist (check criterion); renders nothing until `reviews/` has entries | none | none |
| 5 | jobs | ruled index | the four services by the homeowner's job, each with what drives the price; links to their pages | none (Phosphor) | arrow nudge on hover |
| 6 | paid | segmented switch | insurance, financing, cash: who pays, the path, the small print | none | fade-through 240ms |
| 7 | work | layered frames | finished roofs with job and town captions below | 001, then `--tag roof` from the crew's photographs; stand ins until then | none |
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
| 3 | office | ruled fact table | the Sanford office, residential and commercial | none | none |
| 4 | request | form split | the form | none | none |

### orange-county
The county template, at `/service-areas/orange-county/`. Every county page below
takes the same spec with its own words, so none reads as a copy of another once
the towns and jobs arrive. The towns section is off every county page until
Caymar sends the towns (2026-11-25); it returns as a ruled index after the head.
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | split head, framed photo | roofing in the county, the action, licence | a job photographed in the county; stand in | none |
| 2 | jobs | layered frames | jobs done there, as they accumulate | `--tag <county>` | none |
| 3 | services | ruled index (home jobs component) | the four services | none | arrow nudge |
| 4 | request | form split | the form | none | none |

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
- No light gold text on a light ground: gold as text on white or light grey is the ink #87640F; no white type on the gold.
- No three identical cards in a row; no eyebrows; numbers only on the process and path tabs, where they are an order; no scroll cues; no decorative dots.
- No `filter` animation, no `transition: all`, no scroll listeners.
- No hamburger: the links fit, and a menu you open is a step between the visitor and the form.

## Open decision

None.
