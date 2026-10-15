# Website check: caymarservices.com (before)

Source: http://184.72.215.18/r/565847f8c5c03076a225/
Checked October 1, 2026, captured 2026-10-15T08:50:29.904Z.
Grade C, 59 of 100.

> One tap gets a homeowner to your request form, but nothing on the page proves you're any good, and nothing tells you if an ad ever worked.

## Scorecard

| # | Category | Weight | Score | Costing | Working |
|---|---|---|---|---|---|
| 01 | Website Design | 13% | 55 | 2 | 1 |
| 02 | Speed & Performance | 11% | 90 | 0 | 1 |
| 03 | Website Copy | 7% | 75 | 0 | 1 |
| 04 | Booking & User Experience | 25% | 85 | 0 | 1 |
| 05 | SEO, Local & AI Search | 15% | 50 | 2 | 1 |
| 06 | Reviews, Ratings & Trust | 11% | 40 | 1 | 1 |
| 07 | Accessibility | 4% | 50 | 2 | 1 |
| 08 | Repeat Customers & Follow-up | 5% | 15 | 1 | 0 |
| 09 | Tracking & Analytics | 9% | 10 | 1 | 0 |

## Acceptance criteria

Every "fixed, this looks like" line in the report. These are what the new
site is checked against at verify, one by one, with evidence.

### Website Design

- [ ] An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead.
      _was:_ The 'ES' button in the header doesn't switch the page to Spanish. Clicking it does nothing.
- [ ] Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number.
      _was:_ On a phone, the Call Now / Free Estimate bar pinned to the bottom of the screen sits on top of the second phone number line in the hero, so that specific line can't be tapped.

### SEO, Local & AI Search

- [ ] Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild.
      _was:_ The sitemap file, the list Google uses to find your pages, only lists the homepage.
- [ ] A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to.
      _was:_ There is no blog, project update, or dated post anywhere on the site, just the one homepage.

### Reviews, Ratings & Trust

- [ ] A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone.
      _was:_ There isn't a single review, star rating, or customer quote anywhere on the site.

### Accessibility

- [ ] Darkening that gold label colour, or adding a darker background behind it, is a one-line style change.
      _was:_ Several section labels are hard to read against their background. The worst case, the gold 'MORE FROM CAYMAR' text, measured a contrast ratio of 2.07 to 1 against its background, where plain readable text generally needs at least 4.5 to 1.
- [ ] The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size.
      _was:_ 31 of the 45 tappable elements on the phone layout are smaller than a comfortable thumb target.

### Repeat Customers & Follow-up

- [ ] Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good.
      _was:_ There's no email signup, newsletter, or lighter follow-up offer anywhere on the site for someone who isn't ready to request an estimate today.

### Tracking & Analytics

- [ ] Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable.
      _was:_ Nothing on the homepage recorded a single analytics or advertising tag firing. No Google Analytics, no Meta pixel, no Google Ads tag.

## Findings in full

### Website Design (55, worth 13 of 100)

_Does this look like a business worth paying for, on the phone people actually hold?_

**COSTING. The 'ES' button in the header doesn't switch the page to Spanish. Clicking it does nothing.**

Clicked the language button on a fresh page load: the headline, body text and button label all stayed in English and the page address didn't change. The script that would handle the translation (i18n.js) returns a 404 from the server instead of loading, which also throws a console error on every visit.

Observed at https://www.caymarservices.com/ on 2026-10-01.

The hero text advertises 'EN/ES Bilingual service' right under the headline, and a Spanish-speaking homeowner who taps the button to check gets nothing back. For storm-damage work in Florida, that's a real slice of the people searching for help.

Fixed, this looks like: An afternoon for whoever manages the site: point the language switch at a working script, or remove the button if Spanish service is handled over the phone instead.

**COSTING. On a phone, the Call Now / Free Estimate bar pinned to the bottom of the screen sits on top of the second phone number line in the hero, so that specific line can't be tapped.**

On a 390-pixel-wide phone screen, tapping the centre of the 'Caymar Roofing 407-272-9966' text (positioned 773 pixels down) hits the fixed bottom bar instead of the phone link underneath it.

Observed at https://www.caymarservices.com/ on 2026-10-01.

It isn't a dead end, since the same number is one tap away on the bar itself, but it's the kind of small detail a cautious visitor notices and then wonders what else on the page doesn't quite work.

Fixed, this looks like: Start the sticky bar a little lower on the screen, or drop that second repeated phone line from the hero since the bar already covers the same number.

**WORKING. The navy-and-gold branding, logo and typography stay consistent across every section, and the mobile menu opens cleanly with all eight sections reachable.**

Opened the mobile menu and tapped through all 8 items (Home, Roofing, Services, Solar, Solution Services, Financing, About, Contact); every one lands on the right section. The page uses one heading font, one body font, and the same navy-and-gold palette throughout.

Observed at https://www.caymarservices.com/ on 2026-10-01.

A site that looks the same from section to section reads as one real company, even though four separate divisions are running through it.

### Speed & Performance (90, worth 11 of 100)

_How long does someone wait before they see anything?_

**WORKING. The homepage shows up in under half a second on a phone and weighs well under half a megabyte.**

Measured largest contentful paint on a simulated phone three separate times: 456ms, 480ms and 544ms (median 480ms). The whole homepage load was 16 requests and about 0.3 MB.

Observed at https://www.caymarservices.com/ on 2026-10-01.

A slow first screen is the fastest way to lose someone comparing three roofers on their phone after a storm. This page will not be why they leave.

### Website Copy (75, worth 7 of 100)

_Does the writing talk about them, or about you?_

**WORKING. The writing is short and leads with the homeowner's problem ('Need help with your roof?') more than it talks about the company.**

Measured the homepage copy: sentences average 11 words, and 'you/your' outnumbers 'we/our' by roughly 1.7 to 1 across the page.

Observed at https://www.caymarservices.com/ on 2026-10-01.

Short, plain sentences read fast on a phone, and language aimed at the reader is what keeps someone reading past the first line.

### Booking & User Experience (85, worth 25 of 100)

_Can someone on a phone book you right now, in under 10 seconds?_

**WORKING. The hero's main button takes a visitor straight to the real request-an-estimate form in one tap, not to a separate page first.**

Tapping 'Get a Free Roof Inspection' (and 'Schedule a Free Inspection' further down the page) jumps directly to the full request form in the same page load, with its own contact details restated above it.

Observed at https://www.caymarservices.com/#contact on 2026-10-01.

Every extra step between finding you and sending a request is a chance for someone to close the tab and call the next name on their list.

### SEO, Local & AI Search (50, worth 15 of 100)

_Can Google and ChatGPT tell what you do and where you are?_

**COSTING. The sitemap file, the list Google uses to find your pages, only lists the homepage.**

Fetched the sitemap directly: it contains exactly one <url> entry, the homepage. The financing, privacy policy and terms pages all load normally when checked directly, but none of them is in the list.

Observed at https://caymarservices.com/sitemap.xml on 2026-10-01.

A page Google doesn't know about from your sitemap can take far longer to show up in search, and any new pages for Services or Solar will have the same problem until this is fixed.

Fixed, this looks like: Most site builders have a setting to auto-include every public page in the sitemap. Turning that on is usually a five-minute fix, not a rebuild.

**COSTING. There is no blog, project update, or dated post anywhere on the site, just the one homepage.**

Checked the sitemap (one URL, the homepage) and the rendered homepage for any linked post or update pages; found none. The Project Gallery section shows three photos but no dates or written case studies attached to them.

Observed at https://www.caymarservices.com/ on 2026-10-01.

After a named storm, homeowners search for roofers who look active right now. A site with zero dated posts can't show up for anything time-sensitive, even though storm response is the opening line of the homepage.

Fixed, this looks like: A short dated post after storm events, even four or five sentences and a photo, gives Google and visitors something recent to point to.

**WORKING. The page title and description are specific, and the code includes your phone numbers and street address in a format Google can read directly.**

The page title reads 'Caymar Inc. | Roofing, Construction, Solar & Business Solutions', the meta description names what the company does, and a structured business-details block in the code lists the address (1290 Tropic Park, FL 32773) and both phone numbers.

Observed at https://www.caymarservices.com/ on 2026-10-01.

This is the baseline Google needs to know who you are and where you work, and a lot of small business sites skip it entirely.

### Reviews, Ratings & Trust (40, worth 11 of 100)

_Does anyone else vouch for you where a customer can see it?_

**COSTING. There isn't a single review, star rating, or customer quote anywhere on the site.**

Read the full rendered homepage text and searched it for review, rating and testimonial language. The only appearance of the word 'Reviews' is as a dropdown option, 'Google Reviews', on the 'How did you hear about us?' field in the request form, not as anything displayed to a visitor.

Observed at https://www.caymarservices.com/ on 2026-10-01.

A homeowner picking a roofer after a storm is choosing between three or four companies that all say similar things about themselves. What breaks the tie is what past customers said, and right now that's not shown anywhere.

Fixed, this looks like: A short strip of 4 or 5 real reviews with names and star ratings, placed near the top of the page, gives a visitor a reason to trust you before they ever pick up the phone.

**WORKING. Your Florida contractor license number and both phone numbers appear the same way in the header, the hero, the request section and the footer.**

FL License CGC1533497 and both numbers (407-300-2554 for Caymar Inc., 407-272-9966 for Caymar Roofing) match across the top of the page, the contact block, and the footer.

Observed at https://www.caymarservices.com/ on 2026-10-01.

A license number people can actually check is one of the few trust signals that doesn't depend on a single good review. Getting it right everywhere a cautious homeowner looks is what makes it count.

### Accessibility (50, worth 4 of 100)

_Can everyone use this site, including on a small screen?_

**COSTING. Several section labels are hard to read against their background. The worst case, the gold 'MORE FROM CAYMAR' text, measured a contrast ratio of 2.07 to 1 against its background, where plain readable text generally needs at least 4.5 to 1.**

Sampled 112 text-and-background colour pairs across the page; 20 of them fall below a readable contrast ratio, with 'MORE FROM CAYMAR' the worst case at 2.07 to 1.

Observed at https://www.caymarservices.com/ on 2026-10-01.

For visitors with low vision, or anyone checking their phone outdoors in bright sun, those labels are close to invisible. It's a small thing, but it reads as unfinished.

Fixed, this looks like: Darkening that gold label colour, or adding a darker background behind it, is a one-line style change.

**COSTING. 31 of the 45 tappable elements on the phone layout are smaller than a comfortable thumb target.**

Measured every tappable element on the 390-pixel-wide phone layout: 31 of 45 are below the size generally considered comfortable to tap accurately without zooming in.

Observed at https://www.caymarservices.com/ on 2026-10-01.

Small, closely-spaced links are what make someone miss the one they meant to tap, especially for an older homeowner on a phone right after storm damage.

Fixed, this looks like: The main call-to-action buttons already look fine. This is mostly the smaller text links, like the 'Explore' arrows and the footer menu, which could use a slightly larger tap area even if the visible text stays the same size.

**WORKING. All 18 fields on the request form have real, readable labels.**

Checked every input on the request form: 0 of 18 are missing an accessible label.

Observed at https://www.caymarservices.com/#contact on 2026-10-01.

People using a screen reader, or whose phone autofills forms, can actually complete this one. A form that silently fails for them is a request you never see.

### Repeat Customers & Follow-up (15, worth 5 of 100)

_What happens to the people who aren't ready to book today?_

**COSTING. There's no email signup, newsletter, or lighter follow-up offer anywhere on the site for someone who isn't ready to request an estimate today.**

Read the full rendered homepage text end to end: the only way to interact with the site is the one full request-an-estimate form, which requires a first name and phone number. No lighter option, like an email-only signup, appears anywhere.

Observed at https://www.caymarservices.com/ on 2026-10-01.

Most people who land on a roofing site aren't dealing with an active leak that day. Right now, anyone who isn't ready to hand over their phone number just leaves, with no way for Caymar to reach them again when they are ready.

Fixed, this looks like: Something as small as 'not ready yet? Get our free storm-damage checklist' with just an email field gives a way to follow up later instead of losing them for good.

### Tracking & Analytics (10, worth 9 of 100)

_If you spent $500 on ads tomorrow, could you tell if it worked?_

**COSTING. Nothing on the homepage recorded a single analytics or advertising tag firing. No Google Analytics, no Meta pixel, no Google Ads tag.**

Logged every network request the homepage made on load: all 16 requests went to Caymar's own domain for its own CSS, JS and images. None matched Google Analytics, Google Tag Manager, Meta/Facebook Pixel, Google Ads, or any other recognizable tracking script.

Observed at https://www.caymarservices.com/ on 2026-10-01.

If you ever run an ad or a promotion, there's currently no way to know whether a visitor who called or filled out the form came from it. That's money spent with no way to tell what worked.

Fixed, this looks like: Installing analytics and a basic call/form conversion tag is usually a same-day job, and it's what makes every dollar spent later measurable.

## What it is costing

What this is costing you. Let’s work it out together We can measure your website. We can’t see your traffic, your close rate or what a customer is worth to you, so we haven’t guessed. Tell us and the number below works itself out. People landing on your website in a month Their Google Analytics, or their best guess Of those, how many enquire or book Out of every 100 visitors % Of the people who enquire, how many become customers Out of every 100 enquiries % What a customer is worth on their first visit Average spend, before repeat business $ How much of that we'd expect fixing this to recover ours Our estimate rather than a measurement, and the only number here that's ours. Deliberately conservative. Change it if you disagree. % Fill in the four boxes above and this fills itself in. We’d rather leave this blank than put a made-up traffic number on your screen. Every other tool that shows you “you’re losing $34,000 a year” on the first screen invented it.

## How it was worked out

How we worked this out This lands in the C band (55 to 69) because booking and speed are close to full marks on their own: the page is fast, and the main button goes straight to a real, properly-labeled form in one tap. But trust, tracking and follow-up are close to empty. There isn't a single review on the site, nothing records when an ad or a visit turns into a call, and there's no way to reach someone who isn't ready to request an estimate today. Those three gaps carry enough weight to cancel out the strong categories. What counts towards the grade Website Design 13% Speed & Performance 11% Website Copy 7% Booking & User Experience 25% SEO, Local & AI Search 15% Reviews, Ratings & Trust 11% Accessibility 4% Repeat Customers & Follow-up 5% Tracking & Analytics 9% Whether someone can book carries the most weight, because that is the only thing on this page that turns into money. Why points alone don’t decide it A handful of things put a ceiling on the grade no matter how well everything else scores: no visible way to book on a phone, no way to book without calling, a dead link in the booking path, or a page that takes over four seconds to appear. Otherwise a site can be technically spotless and score highly while nobody can actually book it. Every ceiling that applied to you is named at the top of this page. Everything we ran, and what happened 6 checks in 14.1 seconds · 100% of the site measured Check Result Took Notes homepage Ran 288ms robots.txt Ran 626ms sitemap.xml Ran 768ms llms.txt Ran 766ms exists=false cadence Ran 0ms no post sitemap found browser Ran 13706ms 17 requests, 2 errors, LCP 480ms
