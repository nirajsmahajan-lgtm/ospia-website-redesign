# ospira.ai Website Fix Brief: Design and Content

**Date:** Dec 5, 2026  
**For:** Web/dev team, Design team, Content team  
**Approval:** Imran signs off on every page before it goes live  
**Deadline:** to be set by Imran

---

## 1. Why we are doing this

Ospira is going to market as a company built by hoteliers, for hoteliers, and Hotel Marketing is our easiest way in with new hotels. The current site does not show that. Hotel Marketing is missing, key buttons lead to broken pages, Google cannot read the homepage, and some claims on the site are not verified.

This brief covers four things:

1. Technical fixes (web/dev team)
2. New site structure and page merges (all teams)
3. Homepage rebuild and a new Hotel Marketing page (content and design)
4. Page-by-page content fixes and house rules (content)

Do the work in this order. Section 2 goes first because visitors and Google are hitting errors today.

## 2. Technical fixes (web/dev team, do first)

| # | Issue found | What to do | Done when |
|---|---|---|---|
| T1 | www.ospira.ai shows a security warning. The SSL certificate does not cover the www address. | Issue or extend the certificate to cover both ospira.ai and www.ospira.ai. Redirect www to ospira.ai with a 301. | www.ospira.ai opens with no warning in Chrome, Safari and on mobile, and lands on ospira.ai. |
| T2 | Broken pages. /audit.html, /hotel-marketing, /who-its-for and /website-platform show "Page not found". All three "Discuss Platform / Partner / Complete" buttons and the "Audit Terms" link go to /audit.html. | Point every "Discuss" and "Book a 30-min Audit" button to the audit form. Build the Audit Terms page or remove the link. Build /hotel-marketing.html (Section 5). | Clicking every button and link on every page goes to a real page. No "Page not found" anywhere. |
| T3 | Google cannot read the homepage. The homepage content sits inside a frame loaded by script. What Google sees is an empty page with one hidden heading. | Serve the homepage as a normal HTML page, the same way the inner pages (about.html, banquets.html) already work. No frame. | Viewing the page source of ospira.ai shows the real headline and body text. |
| T4 | Sitemap is wrong. It lists addresses without .html (e.g. /about, /banquets) that do not load, and leaves out the real pages. | Rebuild sitemap.xml with the final page list in Section 3. Resubmit it in Google Search Console. | Every address in the sitemap opens a real page. |
| T5 | Homepage asks for microphone access when it loads. | Find the widget or script that requests the microphone and remove it, or load it only when a visitor clicks to use it. | No permission prompt appears on any page. |
| T6 | Privacy Policy and Terms of Service links go nowhere. | Publish both pages. Content team to provide the text. | Both footer links open real pages. |
| T7 | Old addresses after the merge (Section 3). | Set 301 redirects from /what-ospira-does.html and /how-it-works.html to /platform.html. | Old links land on the new page. |
| T8 | Menu and footer differ from page to page. | Use one shared header and footer on every page, matching Section 3. | The menu is identical on every page. |

## 3. New site structure

### Final menu (same on every page)

Hotel Marketing · Platform · For Hotel Owners · Banquets · Ways to Work With Us · About · Contact · button: Book a 30-min Audit

### Page list

| Page | Address | Action |
|---|---|---|
| Home | / | Rebuild (Section 4) |
| Hotel Marketing | /hotel-marketing.html | New (Section 5) |
| Platform | /platform.html | Merge What Ospira Does + How It Works + current Platform into this one page |
| For Hotel Owners | /hotel-owners.html | Keep. Trim the parts that repeat the Platform page |
| Banquets | /banquets.html | Keep. Content fixes (Section 6) |
| Ways to Work With Us | /ways-to-work.html | Rename of Membership. Redirect /membership.html here |
| About | /about.html | Content fixes (Section 6) |
| Contact | /contact.html | Content fixes (Section 6) |
| Audit Terms | /audit-terms.html | New, short |
| Privacy Policy, Terms of Service | /privacy.html, /terms.html | New |

### How the merge works

Home, What Ospira Does, How It Works, Platform and For Hotel Owners all tell the same story today (connect, watch, 6:30 AM brief). After the merge:

- Home gives the short version and sends people on.
- Platform holds the full product story: what Ospira watches, how it connects, the Morning Signal, the 13 watch areas and the product tour. Take the best sections from the three source pages. Do not stack them one after another.
- For Hotel Owners speaks only to the owner: portfolio view, profit drift, which hotel needs help first.

## 4. Homepage rebuild (content and design)

Sections in this order, top to bottom.

### 4.1 Hero

**Eyebrow:** OSPIRA · Hospitality Command Center

**Headline (verbatim, used once on the page):** By hoteliers, for hoteliers. Not just another tech, digital or consultancy.

**Sub:** We have run hotels, revenue desks and distribution for decades. Now we help hotels grow direct business and see what needs attention, before it costs them.

**Buttons:** Book a 30-min Audit (primary) · Explore Hotel Marketing (secondary)

Remove from the homepage: "Most hotels find out on the 8th. By then, it cost them on the 22nd." This line is retired and must not appear anywhere on the site.

### 4.2 Hotel Marketing (new block, first section after the hero)

**Headline:** Your guests already chose you once. Why pay an OTA to bring them back?

**Body:** We run your hotel's marketing end to end: brand, digital, distribution and reputation. We are measured on enquiries and bookings, not likes. And you get Ospira to track the results yourself, every morning.

**Three short points:**

- Run by people who have sat on the hotelier's side of the desk
- Direct bookings at the center of everything we do
- Results you can see daily, reviewed with you every month

**Button:** Explore Hotel Marketing → /hotel-marketing.html

**Design:** this is the most important block after the hero. Give it full width and a strong visual, not a small card.

### 4.3 The Morning Signal (platform summary)

Keep the existing "What Ospira actually finds" Morning Signal mockup. It is the best visual on the site.

Shorten the "5 disconnected portals" section to one compact visual, or move it to the Platform page.

**Headline:** See what needs attention. Before it affects performance.

**Button:** See the Platform → /platform.html

### 4.4 Banquets teaser

**Headline:** Stop renting event leads. Own your demand.

One line on the 90-second WhatsApp response and lead routing.

**Button:** Ospira for Banquets → /banquets.html

### 4.5 Ways to work with us

Keep the three models (Platform / Partner / Complete).

Every button opens the audit form (fixes T2).

### 4.6 Who we are (credibility strip)

**Line:** 100+ years of combined hospitality experience across revenue, distribution, operations and technology.

Four leadership faces with one line each, linking to About.

No client names or logos in this strip.

### 4.7 Audit form

Keep the current form and wording. Footer as in Section 6.

## 5. New page: Hotel Marketing (/hotel-marketing.html)

### 5.1 Hero

**Eyebrow:** OSPIRA Hotel Marketing

**Headline:** From a remarkable property to a remarkable brand.

**Sub:** Your hotel's partner for brand, digital and distribution. One team runs it all, so your story is the same on Instagram as it is on Booking.com.

**Button:** Book a 30-min Audit

### 5.2 The problem

**Headline:** Your guests already chose you once. Why pay an OTA to bring them back?

**Body:** Most hotels have strong guest loyalty but weak direct channels. Commission goes out on guests who already know the hotel, enquiries wait too long for a reply, and marketing is judged on reach instead of bookings. We fix that.

### 5.3 What we do (seven cards, one line each)

1. Branding and content: positioning, identity, brand story and shoot direction.
2. Digital: website content, search, Google Business Profile and enquiry flow.
3. Distribution and revenue: OTAs, curated luxury platforms and travel trade, plus rate strategy, packages and channel mix.
4. Social media: setup and full management.
5. PR and influencers: media outreach and creator programs.
6. Performance marketing: Google and Meta campaigns.
7. Reputation: reviews, responses and ratings.

### 5.4 Why Ospira

We are hoteliers, not just marketers. We have run revenue, distribution, loyalty and operations from inside hotels.

Direct bookings at the center. Every channel is built to bring guests back to you, not to a portal.

Measured on what matters. Enquiries and bookings, not impressions.

You see it yourself. Every Hotel Marketing client gets Ospira to track enquiries, bookings, listings and reviews daily.

A limited number of hotels at a time. Senior attention on every account. Do not publish a number.

### 5.5 How we work

From pre-opening to post-launch: we can start before you open and stay with you after.

Live view and monthly reviews: daily results in Ospira, a results review with you every month.

### 5.6 Who we work with

Independent and boutique hotels, resorts, nature and wildlife lodges, pre-opening hotels and growing hotel groups.

### 5.7 The Audit, Hotel Marketing edition

**Headline:** See how your hotel looks to a guest, before they book.

**Body:** In 30 minutes we review your enquiry response, Google Business Profile, OTA listings, reviews and website, and give you a one-page direct booking plan.

**Button:** Book a 30-min Audit

### 5.8 Do not include on this page

Client names, third-party logos, pricing, performance figures or the word "pilot" or "trial".

## 6. Page-by-page content fixes

| Page | Fix |
|---|---|
| All pages | Change "Organisation & Architecture" in the menu to "Organization & Architecture" (or drop the label after the menu rebuild). Use one email and one Noida address everywhere (see Section 9). |
| Home | Remove the 8th/22nd line. Change "analyse" to "analyze" in the audit form copy. |
| About | Remove the Ambrosia "84.6% direct" figure and the "84.6% of event enquiries converted" line. Keep "22 hotels" for Orion only if Imran confirms client names can stay on About. Remove the second Noida address (Sector 3). Add Ajai Kumar to leadership once Imran confirms. |
| Banquets | Remove the figures +42%, 2.4x, +18% and +34% and the "65% enquiries after 8 PM" stat. Replace them with plain capability lines (e.g. "Faster tour booking", "Protects prime dates"). Replace "Torrent Pharma" in the example client card with a made-up name such as "Corporate client: annual leadership dinner". |
| Platform (merged) | Remove the contradiction: the site says "26 dashboards" here and "zero dashboards" elsewhere. Use: "One brief every morning, with 26 dashboards behind it when you want to dig in." Change "Explore all 12 modules" to "Explore the platform". Never use "modules": say "watch areas". Use "13 watch areas" everywhere. Drop "The 4 Watch Areas" heading from the old How It Works copy; call those four "where margin quietly leaks". |
| For Hotel Owners | Remove sections repeated on Platform. Keep the portfolio and owner-specific content. Fix the broken line breaks in the headline ("witha", "ofwhat"). |
| Ways to Work With Us (was Membership) | Rename the page and menu item. Fix the line breaks in the headlines ("fitshow", "workwith", "findin"). Point every button to the audit form. |
| Contact | Change the page title "Request a Hospitality AI Demo" and "Request a Product Demonstration" to "Book a 30-min Audit". Change "founding team" to "leadership team". |
| Page titles (SEO) | Stop leading with "AI Solutions". Use the titles in Section 8. |

## 7. House rules for all copy and design

### Content

- American English throughout: analyze, organization, center, program. "Center", never "Centre".
- "Ospira" in title case in body copy.
- Say "watch areas", never "modules".
- One call to action across the site: Book a 30-min Audit. Never "demo", "trial" or "pilot".
- No figures or results unless Imran has confirmed them in writing.
- No client names or logos outside the About page, and there only with Imran's approval.
- No superlatives ("India's first", "best"), no competitor names, no "brain" language.
- Confident, positive tone. No "we don't promise" style lines.
- Advisors are not named on the website.
- Avoid em dashes in new copy. Use commas, colons or full stops.

### Design

- Keep the current dark and gold look and the current fonts. Apply them to the new Hotel Marketing page and homepage block.
- Hotel Marketing must be visible on the homepage without scrolling past more than one screen on desktop, and right after the hero on mobile.
- Same header, footer and button styles on every page.
- Check every page on mobile (375 px wide) and desktop before handing over for review.
- No browser permission prompts (microphone, location) on load.

## 8. SEO titles and descriptions

| Page | Title | Meta description |
|---|---|---|
| Home | Ospira: By Hoteliers, For Hoteliers. Hotel Marketing and Command Center | Hotel marketing and a daily command center from people who have run hotels. Grow direct bookings and see what needs attention before it costs you. |
| Hotel Marketing | Hotel Marketing, Branding and Distribution | Ospira |
| Platform | Ospira Platform: Morning Signal, 13 Watch Areas, 411 KPIs | Ospira connects to your existing hotel systems and delivers one clear brief at 6:30 AM, benchmarked to your budget. |
| For Hotel Owners | For Hotel Owners: See Which Hotel Needs Help First | Ospira |
| Banquets | Ospira for Banquets: Own Your Event Demand | Capture, qualify and book wedding and event enquiries directly, with replies in under 90 seconds. |
| Ways to Work With Us | Ways to Work With Ospira: Platform, Partner, Complete | Choose how much Ospira runs: software only, co-managed, or fully run for you. |
| About | About Ospira: Built by Hoteliers, For Hoteliers | Meet the leadership team behind Ospira, with 100+ years of combined hospitality experience. |
| Contact | Book a 30-min Audit | Ospira |

Update llms.txt with the Hotel Marketing service and the new page list.

## 9. Decisions needed from Imran before launch

1. Contact email: one address for the whole site (currently imran@ospira.ai on Home and connect@ospira.ai elsewhere).
2. Noida address: confirm Sector 63 as the only Noida address.
3. About page client proof: keep Orion (22 hotels) and Chaat & Chilli with no figures, or remove all client names.
4. Ajai Kumar: add to leadership now or after his letter is signed.
5. Deadline for each section.

## 10. Sign-off checklist

- www.ospira.ai and ospira.ai both open with no warning
- No "Page not found" from any button or link
- Homepage text visible in page source
- Sitemap matches the final page list and is resubmitted
- No microphone or other permission prompt
- Privacy, Terms and Audit Terms pages live
- 8th/22nd line gone from every page
- Hero line on Home, used once
- Hotel Marketing block on Home, linking to the new page
- All unverified figures and Torrent Pharma removed
- No British spellings, no "modules", no "demo"
- One email and one Noida address everywhere
- Checked on mobile and desktop
- Imran has approved every page
