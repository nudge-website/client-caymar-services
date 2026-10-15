<!-- The Website audit, to templates/audits/AUDIT-TEMPLATE.md (standard v1.2).
     That file is the authority: PART B's rules, PART C's structure, the WEBSITE
     module in PART D, and the PART E checklist the gate runs. This file is its
     PART G with the parts the studio already measured filled in, so the stage
     writes prose rather than retyping a scorecard it produced an hour ago.

     Length: 6 to 10 pages. Every section starts on a new page except 2, which
     follows 1, and 6, which follows 5. -->
# Website audit and recommendations

Prepared for:: James, Caymar Inc. (Caymar Roofing)
Prepared by:: Nudge
What we reviewed:: https://www.caymarservices.com/, reviewed October 1, 2026
Date:: 15 October 2026
Your website check:: http://184.72.215.18/r/565847f8c5c03076a225/
Standard:: AUDIT-TEMPLATE v1.2

:::grade
Grade:: C
Points:: 59
Headline:: One tap gets a homeowner to your request form, but nothing on the page proves you're any good, and nothing tells you if an ad ever worked.
:::

#### What's in this document

:::contents
1 | The short version
2 | Score by category
3 | Findings
4 | Channel deep dive
5 | What's already working
6 | Quick wins this week
7 | Recommendations
8 | What we need from you
9 | What to expect and the plan
10 | Questions for you, sources and method
:::

<!-- pagebreak -->
## 1. The short version

**Your goal:** Build Caymar Roofing from scratch into a business that wins insurance and retail replacement jobs across seven Central Florida counties, "roofing first, then solar and the other divisions over time", with a website that feeds every lead to your call centre. (Your onboarding call, and the questionnaire you returned.)

**In short:** Your site is fast and the form works in one tap. What it does not do is give a homeowner a reason to pick you: not one review, not one photograph that is provably your roof, nobody behind the company, and nothing measuring whether a visit came from an ad. We build a new front end from scratch, roofing-first in the same navy and gold, one action on every page, analytics and your Meta pixel counting from the first hour, live four weeks after your photographs reach us; the form hands every lead to Julio's system, and what happens to a lead after that stays his.

> {amber} **Scope**
>  In: a roofing-first site on caymarservices.com, a new front end built from scratch: home, a page per roofing service and per county, financing, about, contact, the legal pages, and Spanish if you confirm it. The request form keeps every field and every lead still reaches your call centre. Analytics, Search Console and the Meta pixel in your name. The site goes live and the same check is run again. After launch, design changes, content updates and the dated posts are ours, which needs access to the repository and the hosting (section 8); if you would rather Julio makes them, we hand him the repository and everything in it and nothing waits on us.
>  Not included: the ads, the Business Profile verification (yours), Julio's CRM and lead management (the form hands each lead to his system and we do not touch what happens after), email campaigns, the solar marketing on your other site, and photography. Section 9 says which categories a website cannot move alone.

:::stats
C 59/100 | grade | ink
9 | findings, 2 high priority | red
7 | already working | teal
14 | needed from you, 6 block us | amber
4 | weeks to live | ink
:::

## 2. Score by category

The nine website categories and their weights. The overall score is their weighted sum, and it is the same scorer we re-run on the finished site.

:::scorecard
design | Website Design | 13 | 55 | One palette and type everywhere; a dead language button and a bar over a phone number.
performance | Speed & Performance | 11 | 90 | 15 requests, 0.3 MB, half a second to the first screen. Kept.
copy | Website Copy | 7 | 75 | Short and about the homeowner's roof. No price, time, material or warranty.
booking | Booking & User Experience | 25 | 85 | A real form in one tap. Nine labels on that one action.
seo | SEO, Local & AI Search | 15 | 50 | Good title and business details; a one-page sitemap on 1 October, nothing dated.
trust | Reviews, Ratings & Trust | 11 | 40 | A licence number everywhere, not a single review.
accessibility | Accessibility | 4 | 50 | Every field labelled; gold labels unreadable, 31 of 45 tap targets too small.
retention | Repeat Customers & Follow-up | 5 | 15 | One full request form and nothing lighter.
tracking | Tracking & Analytics | 9 | 10 | No analytics, no pixel, no ads tag. Nothing is listening.
:::

Booking is a quarter of the score and already your best category. Tracking and Repeat Customers are the cheapest to move. Reviews is the one a website cannot move alone, because there are none to show yet.

<!-- pagebreak -->
## 3. Findings

What it is costing you today. The website check you were sent on 1 October carries the evidence behind every row; two rows moved between that check and our crawl on 15 October and say so.

:::findings
High | Tracking & Analytics | F-01. Nothing on the homepage recorded a single analytics or advertising tag firing. No Google Analytics, no Meta pixel, no Google Ads tag. | Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable.
High | Reviews, Ratings & Trust | F-02. There isn't a single review, star rating, or customer quote anywhere on the site. | A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone.
Medium | Repeat Customers & Follow-up | F-03. There's no email signup, newsletter, or lighter follow-up offer anywhere on the site for someone who isn't ready to request an estimate today. | Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good.
Medium | SEO, Local & AI Search | F-04. The sitemap file, the list Google uses to find your pages, only lists the homepage. (On 15 October it listed 34 pages; your developer has been at work.) | Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild.
Medium | SEO, Local & AI Search | F-05. There is no blog, project update, or dated post anywhere on the site, just the one homepage. | A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to.
Medium | Website Design | F-06. The 'ES' button in the header doesn't switch the page to Spanish. Clicking it does nothing. (On 15 October it opened a full Spanish copy of the site at /es/.) | An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead.
Low | Website Design | F-07. On a phone, the Call Now / Free Estimate bar pinned to the bottom of the screen sits on top of the second phone number line in the hero, so that specific line can't be tapped. | Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number.
Low | Accessibility | F-08. Several section labels are hard to read against their background. The worst case, the gold 'MORE FROM CAYMAR' text, measured a contrast ratio of 2.07 to 1 against its background, where plain readable text generally needs at least 4.5 to 1. | Darkening that gold label colour, or adding a darker background behind it, is a one-line style change.
Low | Accessibility | F-09. 31 of the 45 tappable elements on the phone layout are smaller than a comfortable thumb target. | The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size.
:::

F-01 and F-02 are high because they cost money today: ads nobody can credit, and a homeowner comparing three roofers with no reason to pick the one with no reviews. F-04 and F-06 stay because they are what you were shown; the finished site is checked against every line above.

<!-- pagebreak -->
## 4. Channel deep dive

### 4.1 Conversion path walkthrough

A Seminole County homeowner on a phone, the week after a storm, from a Meta ad. Walked on 15 October.

| Step | What the customer sees | What goes wrong | Finding |
|---|---|---|---|
| 1. First screen | "Roofing first. The right Caymar team for what comes next." Two phone numbers, a licence, "04 Specialized divisions" | The headline is about how your company is organised, not their roof; two numbers make them guess which to call | F-07 |
| 2. Scrolls | Four equal division cards, then three more showcases for the other divisions | **The screen that loses the most people.** A storm-damage homeowner is shown a call centre and a solar panel before a roof, and proof is nowhere | F-02 |
| 3. Looks for proof | "Real Caymar work": one aerial roof, a kitchen, a bathroom. About: two sentences on "dedicated divisions" | One roof, no town or date. No name, no face, no reviews | F-02, F-05 |
| 4. Decides to act | Nine button labels have gone past, all to the same form | A cautious visitor wonders which is theirs. The form itself works and we keep it | F-09, F-03 |
| 5. Afterwards | Nothing | No pixel, no analytics: the ad that brought them is never credited | F-01 |

The fix for step 2 is a roofing site, with the other divisions in one line near the bottom.

### 4.2 Page plan

The pages a Central Florida roofer needs, whether or not the site has them today. Your developer's instinct to give every service and county a page was right; we keep that structure with real content on each.

| Page | What it is for | What it must carry |
|---|---|---|
| Home | Prove competence and coverage fast, then take the request | The promise, the action, the roofing number, the seven counties, reviews near the top, real roofs, the licences, how it works |
| Roof replacement, repair, inspections: a page each | The job you want most, the leak before it becomes one, the free first step | The work step by step, materials, how long, the warranty, what drives the price, what the homeowner gets in writing, the action |
| Storm damage and insurance claims | Where your ads land after a named storm | The first 48 hours, what you document, how a claim works with you, a dated post per storm, the action |
| Service areas, a page per county | Local search | Named towns in each county, the jobs done there as they accumulate, the action |
| Financing | Make the retail job possible | Smart Home PRO by logo, "this is not a credit application", no rates or amounts, the lender's portal |
| About | Who is behind a company that started in September | James and the team by name and photograph, the licences, insurance, the warranty. No previous company |
| Contact | Act in under a minute | The action at the top, the roofing number as tap to call, address, email, what happens in the next 24 hours |
| Projects, Reviews, legal, Spanish | The work and the customers argue for you | Built when three photographed roofs and six reviews exist. Privacy and Terms carry over. Every page at /es/ if you confirm it |

One action on every page, one label: **Get a Free Roof Inspection**, what your hero already says and what a storm-damage homeowner is asking for. The roofing number beside it as the second way in, "Call Caymar Roofing" everywhere. No third label.

<!-- pagebreak -->
## 5. What's already working

7 things are doing their job. We say so because they are what the rebuild keeps.

:::wins
Website Design | The navy-and-gold branding, logo and typography stay consistent across every section, and the mobile menu opens cleanly with all eight sections reachable.
Speed & Performance | The homepage shows up in under half a second on a phone and weighs well under half a megabyte.
Website Copy | The writing is short and leads with the homeowner's problem ('Need help with your roof?') more than it talks about the company.
Booking & User Experience | The hero's main button takes a visitor straight to the real request-an-estimate form in one tap, not to a separate page first.
SEO, Local & AI Search | The page title and description are specific, and the code includes your phone numbers and street address in a format Google can read directly.
Reviews, Ratings & Trust | Your Florida contractor license number and both phone numbers appear the same way in the header, the hero, the request section and the footer.
Accessibility | All 18 fields on the request form have real, readable labels.
:::

Two more, which the check did not score: your request form already captures the campaign, the ad click and the landing page and hands them to your database, and your privacy policy and terms were written for this business rather than copied from a template. Both carry over.

## 6. Quick wins this week

Changes we can make on what you have today, before the main work. Julio has the repository. With access to it we make these ourselves this week; without it, we send him the code and the wording and they are his to merge, and the rebuild does not wait on either.

| Quick win | Fixes | Owner |
|---|---|---|
| Add the Google Analytics tag and the Meta pixel to every page, with a conversion event on the form's confirmation. Your form code already calls the pixel on success; it only needs the pixel to exist | F-01 | [TOGETHER] |
| Darken the gold eyebrow labels, or set them on the navy, so they read in sunlight | F-08 | [TOGETHER] |
| Drop the second phone number line from the hero on phones, since the sticky bar already carries the roofing number | F-07 | [TOGETHER] |
| Put four real reviews under the hero as soon as you have four. Until the Google Business Profile exists, these can be quotes with a first name and a town | F-02 | [YOU] |

The sitemap (F-04) and the language button (F-06) have already been fixed on the live site since the check; nothing to do this week beyond keeping them that way.

<!-- pagebreak -->
## 7. Recommendations

### At a glance

| ID | Recommendation | Impact | Priority | Effort | Owner | When |
|---|---|---|---|---|---|---|
| R-01 | Install analytics, Search Console and the Meta pixel in your name, counting calls and form submissions | High | High | S | Together | Week 1 |
| R-02 | Put real reviews on the site and start the habit that produces them | High | High | M | Together | Weeks 1 to 4, then ongoing |
| R-03 | Rebuild the site roofing-first: one action, one phone number per page, real content on every service and county page, and a dated post per storm | High | High | L | Nudge | Weeks 1 to 4 |
| R-04 | Carry the lead chain and the 34 indexed addresses across the move intact | High | High | S | Together | Week 3 |
| R-05 | Add a lighter way in for the homeowner who is not ready: the storm-damage checklist for an email address | Medium | Medium | S | Together | Week 3 |
| R-06 | Keep Spanish properly, every page at /es/, or take the claim off the hero | Medium | Medium | M | Together | Week 2 |

:::cards
R-01 | Install analytics, Search Console and the Meta pixel in your name, counting calls and form submissions
Impact · Priority · Effort:: High · High · S
The issue:: F-01. Zero tags fired on four rendered pages on 15 October. About $30 a day on Meta with no way to credit a lead to a campaign, and your form already reports a lead to a pixel that is not there.
What it impacts:: Tracking & Analytics, 9 points, and every channel after it.
How it fixes the issue:: GA4 and Search Console with James as owner and Nudge as manager, the Meta pixel through partner access, a conversion counted on the form's confirmation and on phone taps, the campaign fields kept so the database and the pixel agree.
How we implement it:: 1. [YOU] Grant Meta partner access and name the Google account that owns GA4 and Search Console. 2. [NUDGE] Create the properties, install the tags on the current site this week and on the new site at build. 3. [TOGETHER] One test submission shows as one lead in Meta, one event in GA4 and one row in Julio's database.
What we need from you:: Meta partner access and the owning Google account, by 22 October.
How we'll know it worked:: Done when a test lead appears in all three places. Measured by leads by source at every review.

R-02 | Put real reviews on the site and start the habit that produces them
Impact · Priority · Effort:: High · High · M
The issue:: F-02. Not one review, rating or quote on 34 pages. A homeowner choosing between three roofers after a storm has nothing to break the tie with.
What it impacts:: Reviews, Ratings & Trust, 11 points, and Booking: proof before the form is what turns a visit into a request.
How it fixes the issue:: Four or five real reviews with a name, a town and a rating near the top of the home page, each service page carrying the one that mentions it, and a Google Business Profile for Caymar Roofing so they have somewhere public to live.
How we implement it:: 1. [YOU] Send every review you have and the customer list you said is to follow. 2. [NUDGE] Build the review strip and create the Business Profile, Caymar as owner, Nudge as manager, for you to verify. 3. [TOGETHER] Agree the ask: a text from the call centre the day the job is signed off.
What we need from you:: The reviews and the customer list, by 29 October; the Business Profile verified when it is created.
How we'll know it worked:: Done when four real reviews are on the home page at launch. Measured by review count at the 30 and 90 day reviews.

R-03 | Rebuild the site roofing-first: one action, one phone number per page, real content on every service and county page, and a dated post per storm
Impact · Priority · Effort:: High · High · L
The issue:: F-05, F-07, F-08, F-09, and the walkthrough in 4.1. A roofing visitor is shown a call centre and a solar panel before a roof, one action under nine labels, two phone numbers, pages of 180 to 230 words with no price, time, material or warranty, and nothing dated.
What it impacts:: Booking & User Experience, the quarter of the score, with Design, Copy, SEO and Accessibility. It is what the ads land on.
How it fixes the issue:: A roofing site in your navy and gold, built from scratch as a new front end rather than patched onto the current one: the promise and the action on the first screen, proof before the form, a real page per service and county, a dated post after each named storm, tap targets sized for a thumb, readable labels, and the other divisions in one line near the bottom so they do not compete with your solar marketing. The front end is ours to build and, after launch, ours to change: design, content updates and posts. The CRM and lead management are Julio's and we do not touch them.
How we implement it:: 1. [NUDGE] Build the design as a working front end of the home page and the two pages that carry the promise, in week 1. 2. [YOU] Open it on your phone and tell us whether it is right. 3. [NUDGE] Write and build every remaining page, every number traced to you, the first storm post at launch. 4. [YOU] After each named storm, one message and one photograph; we post within a day. 5. [TOGETHER] Review the finished site on a preview address before it goes public. 6. [NUDGE] Hand Julio the front end repository at launch, with the form's hand-off to his system written down, so the lead side is his from day one and the design side stays ours.
What we need from you:: Your project photography, the CCC licence number, confirmation of the three photographs the site calls yours, the Smart Home PRO logo and wording, and the six answers in section 10, by 22 October. Access to the repository and the hosting for the changes after launch, or your word that Julio makes them from the handover.
How we'll know it worked:: Done when every page carries the one action, every number traces to you and the site passes our pre-launch check at phone width. Measured by the share of visits that reach the form at the 30 day review.

R-04 | Carry the lead chain and the 34 indexed addresses across the move intact
Impact · Priority · Effort:: High · High · S
The issue:: F-04, and the move itself. Your form posts to a server at GoDaddy and lands in Julio's database with its source; your email runs on Microsoft 365 behind the same DNS; Google has 34 addresses, English and Spanish paired. A move that forgets any of the three loses leads, email or rankings on launch day.
What it impacts:: Booking and Tracking directly, SEO over the following weeks.
How it fixes the issue:: The new form keeps every field and hands each lead to Julio's system and the inbox by a route agreed before build; the mail records are copied before the address changes; every current address survives or redirects; the sitemap lists every page from day one. The line is drawn at the hand-off: the form and everything in front of it is ours, the endpoint, the database and the CRM are Julio's, and we do not touch his side. If the route is not agreed by the end of week 1, the build does not stop: the form posts to a destination we run that forwards to the inbox, and it is pointed at Julio's endpoint the day he names it.
How we implement it:: 1. [TOGETHER] A call with Julio in week 1 to decide where submissions go. 2. [NUDGE] Build the form and the redirect map against it, or against the fallback above if the call has not happened. 3. [YOU] Julio delegates DNS and points the domain on launch day, mail records untouched. 4. [NUDGE] Every address checked the same day, a test lead sent, the sitemap submitted, the front end repository handed to Julio.
What we need from you:: Julio on a call in week 1, and DNS access through him by week 3. The call does not hold the build; the DNS access holds the launch date.
How we'll know it worked:: Done when a test lead reaches the database and the inbox and every old address answers. Measured by Search Console coverage at the 30 day review.

R-05 | Add a lighter way in for the homeowner who is not ready: the storm-damage checklist for an email address
Impact · Priority · Effort:: Medium · Medium · S
The issue:: F-03. The only thing a visitor can do is fill in a form that wants their phone number. Most people on a roofing site are not dealing with a leak that day, and they leave with no way back.
What it impacts:: Repeat Customers & Follow-up, 5 points, and the ads: a cheaper first step keeps more of a campaign's visitors.
How it fixes the issue:: One line on the home and storm pages, "not ready yet? Get our free storm-damage checklist", with an email field, delivering a one-page checklist to a list the call centre can follow up, consent recorded.
How we implement it:: 1. [NUDGE] Write the checklist and build the box. 2. [YOU] Name the mailing tool, or let us set one up in your name. 3. [TOGETHER] Agree the one follow-up email, so the box has something behind it from day one.
What we need from you:: The mailing tool, or the go-ahead to set one up, by 29 October.
How we'll know it worked:: Done when a test address receives the checklist. Measured by sign-ups against requests at the 30 day review.

R-06 | Keep Spanish properly, every page at /es/, or take the claim off the hero
Impact · Priority · Effort:: Medium · Medium · M
The issue:: F-06. On 1 October the ES button did nothing while the hero promised bilingual service. On 15 October a full Spanish site existed at /es/. The question is whether the new site carries it, because a Spanish mirror is a second site to keep current.
What it impacts:: Design, and the storm-damage homeowners who search in Spanish, whom your call centre already serves.
How it fixes the issue:: Every page in both languages, the switch landing on the same page in the other language, the Spanish form posting the language flag your database reads, the pairs declared to Google. Or, if Spanish is a phone-only service, no button and no claim.
How we implement it:: 1. [YOU] Answer question 2 in section 10. 2. [NUDGE] Build both languages, or neither, from the same content. 3. [TOGETHER] A Spanish speaker on your team reads it before launch.
What we need from you:: The decision by 22 October, and a Spanish reader in week 3.
How we'll know it worked:: Done when every English page has its Spanish pair. Measured by Spanish-language visits and requests at the 30 day review.
:::

<!-- pagebreak -->
## 8. What we need from you

Every [YOU] step from the cards above, with a date and what it unlocks. Nothing here is a surprise later.

:::asks
Yes | Project photography: real roofs, the crew, James, finished jobs | The home page hero, the projects page, the about page. R-03. By 22 October. Until it arrives, those sections carry labelled stand-ins and the site does not go live with them
Yes | Confirmation of the three photographs the current site calls "Real Caymar work" | Whether any current image can be reused. R-03. By 22 October
Yes | The Florida CCC roofing licence number | The roofing pages. The site shows only the general contractor number today. R-03. By 22 October
Yes | The Smart Home PRO logo and approved wording | The financing page. R-03. By 22 October
Yes | Julio on a call about where form submissions go, then DNS access through him | The form's hand-off to his system and the launch. R-04. Call in week 1, DNS by 5 November. If the call slips, the form is built against the fallback in R-04 and the build carries on
Yes | The answers to the six questions in section 10, Spanish and the divisions first | The page list and the hero. R-03, R-06. By 22 October
:::

:::asks
Soon | Meta Business Manager partner access, and the Google account that owns GA4 and Search Console | R-01. By 22 October, so tracking counts from the first hour of the new site
Soon | Access to the website repository and the hosting, through Julio, or your word that he makes the changes after launch from the handover | The quick wins in section 6 this week, and every design change, content update and post after launch. R-03. By 29 October. Either answer works; what we want to avoid is a change waiting on whoever is away that week
Soon | Every review you have, and the customer list for review requests | R-02. By 29 October
Soon | The go-ahead to create the Google Business Profile for Caymar Roofing, with you as owner | R-02. By 29 October; you verify it when it is created
Soon | The mailing tool for the checklist, or the go-ahead to set one up | R-05. By 29 October
Soon | Priority cities and neighbourhoods, roof types, manufacturer certifications, insurance carrier and the warranty wording | The county and service pages, and the about page. R-03. By 29 October; the pages are written without them until then
Soon | A Spanish reader on your team for week 3 | R-06. If Spanish stays in scope
Soon | Approval of any line about experience or track record before it is used, as you asked | R-03. Within two days of us sending each one
:::

<!-- pagebreak -->
## 9. What to expect and the plan

**What we commit to:** every high and medium priority finding above fixed on the finished site, F-01 to F-06, each with the thing that proves it, and the three low ones with them, before the site goes public. We do not promise a grade: we re-run the same check on the finished site, so the second number comes from the same scorer as the first.

### What moves with our work, and what needs you

| Category | Moves with our work | Needs you | What it needs |
|---|---|---|---|
| Website Design | Yes | No | Nothing. This is ours |
| Speed & Performance | Yes | No | Nothing. Already fast, and kept |
| Website Copy | Yes | A little | The facts only you hold: the licence, the warranty, materials, what drives the price |
| Booking & User Experience | Yes | Yes | Julio's endpoint for the form to hand leads to. The form is ours; the CRM and what happens to a lead after it arrives are his |
| SEO, Local & AI Search | Yes | A little | Priority cities for the county pages, and the Business Profile |
| Reviews, Ratings & Trust | Partly | Yes | We can show reviews. We cannot make them exist. Asking every customer after sign-off is yours, and the highest return thing on this table |
| Accessibility | Yes | No | Nothing. This is ours |
| Repeat Customers & Follow-up | No | Yes | A mailing tool and one email worth sending |
| Tracking & Analytics | Partly | Yes | The accounts in your name and Meta partner access. We set them up; we do not own them |

### Review points

| Review point | When | What we look at |
|---|---|---|
| 7 days | 7 days after launch | One test lead in Meta, in GA4 and in Julio's database. Every old address answering. The check re-run and both numbers recorded |
| 30 days | 30 days after launch | Visits by source, requests by source, which service page gets read, Spanish share, Search Console coverage of the new pages |
| 90 days | 90 days after launch | Leads by county and by campaign against the ad spend, reviews on the profile, whether the projects page has three jobs yet, what to build next |

### The plan

A line starting with `-` is something we will do, and names the recommendation it delivers. A line starting with `+` is something we will test. Month 1 is the website build, which is what this engagement covers. The months after it are the website's part of the quarterly plan Nudge is returning to you separately, written out so you can see it before agreeing to it.

:::timeline
Week 1 | Your photographs, the licence number, the Smart Home PRO materials and the six answers reach us. The call with Julio. Analytics and the pixel go on the current site. We build the design as a working site.
Week 2 | You open it on your phone and tell us whether it is right. We write every page from your questionnaire and the facts you confirm.
Week 3 | We build the remaining pages, the Spanish pair if confirmed, the checklist box, the updates page. The redirect map and the form route are tested. You review the whole site on a preview address.
Week 4 | We fix what you raise, Julio points the domain, every address is checked the same day, a test lead goes through, the front end repository is handed to Julio, and the same check is run again.
:::

:::plan
Month 1: Launch
- [NUDGE] The site live on caymarservices.com, roofing-first, one action, every finding answered with its proof. R-03, R-04
- [TOGETHER] Analytics, Search Console and the Meta pixel live in your name, a test lead counted in all three places. R-01
- [YOU] Photographs, the CCC licence, the Smart Home PRO materials and the six answers in week 1, the Business Profile verified when it is created. R-02, R-03
- [NUDGE] The front end repository handed to Julio at launch, with the form's hand-off to his system written down. The CRM and lead management stay his. R-04
- [NUDGE] The same website check run again on launch day and both numbers recorded.
- [YOU] Start asking every customer for a review the day the job is signed off. R-02
Month 2: Settle
- [NUDGE] First read of the numbers: visits and requests by source, which service page gets read, how many Spanish visits. R-01
- [NUDGE] Fix what thirty days of real homeowners turned up that four weeks of building could not. Design changes, content updates and posts are ours from here, with the access from section 8; nothing on the lead side is touched. R-03
- [TOGETHER] The checklist's follow-up email written and sent to the first sign-ups. R-05
+ The storm damage page as the ad landing page against the home page, on the same campaign.
Month 3: Improve
- [NUDGE] The projects page built from the first three photographed jobs, with town, work and duration. R-02
- [NUDGE] County pages rewritten around the towns and the jobs the first two months produced. R-03
- [TOGETHER] Review count and rating on the home page from the Business Profile once it has ten. R-02
+ Financing in the first screen against financing on its own page, measured on retail requests.
Months 4 to 6: Grow
- [NUDGE] A dated post after every named storm, within a day of your message, and a monthly report of visits, requests, calls and leads by source. R-01, R-03
- [NUDGE] Pages for the roof types and manufacturer certifications you confirm, as the search data says which are worth having.
- [TOGETHER] The quarterly read: leads by county and campaign against spend, and what the other divisions should get on this site, if anything.
- [YOU] Keep the licence, the warranty, the counties and the phone numbers current. They are what a cautious homeowner checks.
+ Insurance-claim homeowners against retail homeowners as two different first screens.
:::

<!-- pagebreak -->
## 10. Questions for you, sources and method

**Questions for you:**

1. The current site calls three photographs "Real Caymar work": an aerial of a metal roof with solar panels and a pool, a kitchen and a bathroom. Are all three Caymar jobs, and may we use them? The other seven images on the site are unattributed and read as stock, so we have planned on none of them.
2. Does Spanish stay? A full Spanish site exists at /es/ today. If Spanish service is by phone only, we take the button and the "EN/ES" claim off and the site is half the size to keep current.
3. How much of the other three divisions belongs on the roofing site? You asked that roofing marketing not compete with your solar marketing, which runs on caymarsolutionservices.com and @caymarsolar. We have planned one line near the bottom of the home page naming them, and nothing more.
4. For Julio: should the new site's form keep posting to his database as it does today, by a route he keeps running, or should we build the form's destination and feed his database and the inbox from it? Either works, and either way the front end repository is his at launch and the CRM and lead management stay his. If it is not decided by the end of week 1, the form is built against the fallback in R-04 and pointed at his route when he names it.
5. Who verified the Google Search Console property on caymarservices.com? There is a verification record on the domain. If it is you or Julio, we add Nudge as a user; if it is someone else, we set up a fresh one in your name.
6. Is "Get a Free Roof Inspection" the action you want on every page? It is what your hero says today and what a storm-damage homeowner is asking for. The alternative is "Get a Free Estimate", which is what your header says.

> {blue} **Two things to settle.** The notes from your onboarding call mention five businesses on kmartservices.com; the site we reviewed is caymarservices.com with four divisions, and kmartservices.com does not answer. We have worked from the site. And the call named Home Solutions / Case Financing as the lender; your questionnaire corrected that to Smart Home PRO, and the questionnaire is what we have used.

**Sources and method:** Your website check, run 1 October 2026 (6 checks, 100 percent of the site measured). A full crawl of caymarservices.com on 15 October 2026: 34 addresses from the sitemap, every one fetched, headers, DNS, redirects, probe paths. Four pages rendered in real Chrome on 15 October 2026 (home, roofing, Spanish home, financing) to record every request, every console message and whether any analytics fired. A content harvest of the 17 English pages on 15 October 2026 and a read of every page by hand against a content and conversion checklist. Your onboarding call with Karthik, and the questionnaire answers you returned, both as filed by Kushal on 15 October 2026. The four reference sites named on the call, opened and captured on 15 October 2026.

What we could not measure, and why: your traffic, your lead count and your close rate, because no analytics exists; Search Console, because we do not yet have access to the property; whether a form submission reaches contact@caymarservices.com, because we never submit a client's form; anything about Meta ad performance, because partner access has not been granted yet. None of those has been estimated anywhere in this document.
