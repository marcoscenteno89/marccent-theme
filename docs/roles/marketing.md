# Role: Marketing (go-to-market)

Status: guideline (docs only). Sites are inactive (PRODUCT-LINE.md section 3). Outreach, sales and the 90-day clock start on Day 1, January 10, 2027 (Marcos, 2026-12-23, provisional; section 14). Decided by Marcos on 2026-12-13: no exception before Day 1. Decided by Marcos on 2026-12-13: no niche; two tracks, local and remote (section 5). Sources: the business plan (2026-11-09) and the low-budget marketing plan, both kept by Marcos.

**Summary:** Marketing finds small businesses that need a site, sends each one a free speed report and a concept mock-up, and turns the replies into signed care plans. It sells one offer to small businesses through two tracks: local (in person) and remote (email and partners). Paid ads wait until a site converts.

## 1. Purpose and scope

Purpose: fill the pipeline for the first non-family paying client, then for each of Marcos's next five sites.

In scope: positioning, offers, tracks, channels, lead flow, outreach scripts, the free report, the partner program, case studies, listings, measurement, the 90-day plan.

Out of scope: contracts, prices and billing (business-admin.md), page copy (content-writer.md), the site build (developer.md), keyword and title work (seo.md).

## 2. Inputs and outputs

| Input | From | Must contain |
|---|---|---|
| Track budget and fixed-cost rule | Marcos | Decision in section 15, item 1 |
| Approved prices and offer | Business admin, after Marcos | Prices in section 4 that are approved; no others |
| Launch date and before/after data | Devops, Developer | Dates and PageSpeed scores |
| Final case-study text | Content writer | Approved wording |

| Output | To | Check |
|---|---|---|
| Qualified lead, with the lead record (section 7) | Business admin | Record has every field in section 7, including the track |
| Offer wording | Content writer | Only approved prices |
| Local data (name, address, phone) | SEO | Same as every listing (section 12) |

## 3. Positioning

The sentence used everywhere (email, visit, post, listing):

> "I move your slow, outdated site to a fast new one for a low setup fee, then keep it fast, safe and updated every month."

Rules:
- Sell an outcome (a fast site, more calls) to small businesses. There is no niche (decided 2026-12-13). Never sell on price.
- Sell the care plan as the product. Never sell hosting alone.
- Do not sell plugins, the theme, Django or Next work. They are not sold until the business plan's gate is met (10 to 20 live client sites run for 6 months or more).
- Every number in outreach is measured by you, on the day you send it, and the date is written next to it. Never write a result you did not measure.

## 4. Offers

| Offer | What the client gets | Price | Status |
|---|---|---|---|
| Site migration plus 12-month care plan | Their existing site moved to a fast Marccent site, kept on a care plan | Setup fee `[VALUE: Marcos to decide]` (business plan range: about $500 to $1,500 with the plan) | Open |
| New site plus care plan | A new site from the template and a kit, content, launch. Which kit is open (section 15, item 2) | Setup `[VALUE: Marcos to decide]` (range $1,500 to $3,500, or lower with a 12-month plan) | Open |
| Care plan | Hosting, SSL, backups, updates, uptime checks, edits | `[VALUE: Marcos to decide]` a month, in 2 or 3 tiers (range $79 to $199) | Open |
| Add-on work | Extra pages, local SEO setup, Google Business Profile setup | `[VALUE: Marcos to decide]` an hour (range $75 to $125) | Open |

Rule: a price in this table is published only after Marcos approves it in writing (business-admin.md section 3). Until then, outreach says "a price after a short call" and sends no number.

## 5. Tracks, not niches

Decided by Marcos on 2026-12-13: no niche. Any small business that fits the offer is a prospect. Marketing runs two tracks. Each track has its own lead source, outreach, report, proof and budget. Both tracks share the offer, the prices, the lead record and the contract.

Rules:
- Each lead is on exactly one track. The lead record field `track` says which (section 7).
- Each track is judged by its own numbers (section 13).

| | Local track | Remote track |
|---|---|---|
| Who | Small businesses in the area Marcos can visit in person | Small businesses anywhere in the US first; other countries when Marcos decides (section 15, item 8) |
| Lead source | Google Maps search, in person lists (section 5.1) | Export from a Maps scraper by city and category, scored (section 5.2) |
| Outreach | In person or by phone, 10 a week in total (section 9) | Cold email with the report, one follow-up (section 9) |
| Report | Printed one-page report, left in person | PDF in the email |
| Proof | The family sites rc-imp, rimrock and cr-landscape (local businesses) | None until the first remote client signs (section 15, item 3) |
| Share of the $200 monthly cap | Proposal: up to $40 a month (section 15, item 1) | Proposal: up to $60 a month (section 15, item 1) |
| Hours a week | About 3 | About 3 |
| Payoff | First clients in weeks | Slower to start, scales with the list |

### 5.1 Local track

1. List 30 nearby businesses that would benefit most: businesses with a slow site, an old site, or no website. Use Google Maps and the scoring in section 7. Check each one's score in PageSpeed Insights before the visit.
2. Visit or call 10 a week in total across both tracks, as set in section 14. Use the 60-second script (section 9).
3. Leave the printed report (section 8). Record the stage (section 7).
4. Join the local chamber of commerce or a BNI group. Dues are a cash cost to confirm before joining; count them in the local share of the cap.

Local cash: flyers and printing (50 copies about $15, once). Travel is not counted as cash, but it counts in the hours.

### 5.2 Remote track

1. Export businesses from a Maps scraper by city and category (pay per result, a few dollars per thousand). A category is required to run the export, so the list is chosen by the score in section 7, not by industry (section 15, item 4).
2. Score each lead (section 7). Keep only leads with a score above the threshold Marcos sets (section 15, item 4).
3. Run PageSpeed Insights, build the mock-up, and send the cold email (section 8 and section 9). Every email includes the opt-out and the postal address (business-admin.md section 14).
4. One follow-up at day 5. Then stop, unless the business replies.

Remote cash: scraper export (a few dollars per thousand results), an email sending tool (free tier to confirm). The paid ad test ($50 to $100, month 3 only) belongs to this track, and it fits the cap only if fixed costs leave room (section 15, item 1).

## 6. Channels, ranked

Ranked by payoff per hour at this budget. Cash per month stays under the $200 monthly cap Marcos set on 2026-12-13, shared across both tracks and the fixed costs (section 15, item 1).

| Rank | Track | Channel | Cash a month | Hours a week | Payoff |
|---|---|---|---|---|---|
| 1 | Local | In-person visits and calls with the printed report (section 5.1) | $0 (flyers about $15 once) | 3 | First clients in weeks |
| 2 | Shared | Referrals from family-site owners and clients (section 10) | $0 | 0.5 | Highest close rate |
| 3 | Remote | Cold email with the report and mock-up (section 5.2) | $0 to $30 (scraper export) | 3 | Steady once the list is running |
| 4 | Remote | Ad-marketer referral partners (section 10) | $0 | 0.5 | Steady leads later |
| 5 | Local | Google Business Profile for the business, and the chamber directory (section 12) | $0 | 1, once | Local search, over months |
| 5 | Remote | Clutch, UpCity, Bark and LinkedIn listings (section 12) | $0 | 1, once | Remote leads, over months |
| 6 | Shared | Before-and-after case studies on marccent-web.com (section 11) | $0 | 1 | Makes 1 to 3 clients convert |
| 7 | Shared | One short post a week (before and after, a speed tip) on LinkedIn and Facebook, in English and Spanish | $0 | 1 | Trust, slow |
| 8 | Remote | Paid ads: $50 to $100 on Google Local Services or a Facebook boost | $0 to $100 | 0.5 | Test in month 3 only, and only if the site already books calls from free traffic and the cap allows |
| Last | Shared | Five CodePen demos linking to marccent.com | $0 | Spare time | Reaches developers, not clients. Waits |

## 7. Lead flow

Stages, in order. Each lead has one stage at a time.

1. **Found**: the business is on the list.
2. **Report sent**: the report (section 8) was sent or given in person. Record the date.
3. **Replied**: any reply, including "stop".
4. **Call booked**: a time is set.
5. **Proposal sent**: the approved price sheet was used (section 4).
6. **Signed**: the contract is signed and the first payment is made (business-admin.md section 8).
7. **Onboarded**: handed to business admin, then to developer.md.

Lead record fields: business name, business type (free text), track (local or remote), city, state or region, country, source channel, website URL, PageSpeed score before (mobile and desktop, with the date), contact name, contact channel, current stage, next action date, notes.

Rules:
- Update the record the same day as every contact.
- One follow-up, five days after the report. Then stop, unless the business replies.
- Anyone who says "stop" is marked "do not contact" and is not written to again.
- Score the list before you send (internal tool, not a product feature). Give more weight to: no website, a slow site, no HTTPS, a copyright year that is several years old, a site built on Wix or a builder. Give more weight to a business with 20 or more reviews and no website link (a business with money and customers, and an obvious problem). Score both tracks the same way, so the lists can be compared.

Tools for finding leads. Costs are approximate, from the business plan. Check the current price and terms before use.
- Google Maps search: free.
- Meta Ad Library and Google Ads Transparency Center: free. Shows businesses that pay for ads and where the ad sends people.
- PageSpeed Insights: free.
- Wappalyzer or BuiltWith: free extension, paid plans.
- Outscraper or Apify Google Maps scraper: pay per result (a few dollars per thousand). Remote track.
- Hunter.io: free tier, for a domain's contact email. Remote track.

## 8. The free speed report and mock-up

Steps:
1. Run PageSpeed Insights on the business's home page. Save the mobile and the desktop score and the date.
2. Write three problems that the report itself shows. Do not guess a problem.
3. Build a concept mock-up of their home page. Use only their public business name, address and phone number, and photos they published. Write new text. Do not copy their text.
4. Label the mock-up on the image itself: "Concept mock-up. Not a site we built for you."
5. Add one line with the price range or "a price after a short call", and one call to action. Use only approved prices (section 4).

Delivery: local track prints the one-page report and leaves it in person. Remote track sends it as a PDF in the email.

Report fields: score mobile and desktop with date, the three problems, the mock-up image, the offer line, the call to action, the opt-out line on remote reports (section 9).

Must not:
- Claim traffic, ranking or revenue gains.
- Say a competitor is failing or name one.
- Use their logo or brand as if they had a partnership.
- Show a result that was not measured.

## 9. Outreach scripts

Placeholders are in braces. Replace every one. If a value is missing, do not send.

**Cold email (remote track, US businesses)**

Subject: Your {city} site scores {mobile_score} out of 100 on phones

Hi {first_name},

I ran a free speed check on {site_url} on {check_date}. On a phone it scores {mobile_score} out of 100 on Google's PageSpeed Insights. The main issues are {problem_1}, {problem_2} and {problem_3}.

I made a concept of a faster home page for {business_name}. It is attached and it is not a commitment. If you want it built and kept fast with a monthly care plan, reply and I will send a price. If not, reply "stop" and I will not write again.

{sender_name}
{business_name}
{postal_address}

Every cold email must include a working opt-out ("reply stop") and a real postal address. CONFIRM the current US rules with a lawyer (business-admin.md section 14).

**Local visit (local track, about 60 seconds)**

"Hi, I'm {sender_name}. I build websites for small businesses here. I checked yours. On a phone it takes {load_seconds} seconds to load. Can I leave you a one-page report?"

Use the measured number. If you did not measure it, do not say it.

**Follow-up (day 5, one time only, both tracks)**

"Hi {first_name}, did you see the report for {site_url}? I'm happy to answer one question by reply."

**Client referral request (family owners and clients)**

"Do you know two owners who have been meaning to update their site? If you send me a name and they sign, you get {referral_reward}."

The reward is set in section 10. Until Marcos decides it, do not name a reward.

**Ad-marketer partner pitch (remote track)**

"I build fast landing pages and keep them working, including form tracking. If one of your clients needs a site, I will take it at my normal price. You get {partner_share} of the care plan for 12 months. We agree the terms in writing before the first referral."

The share is set in section 10. The tracking claim is true only for what exists today (section 10, "What is missing").

## 10. Referral and partner program

| Program | How it works | Terms | Status |
|---|---|---|---|
| Client referral | A client or family owner names a business that signs | Reward `[VALUE: Marcos to decide]` (proposed: one free month on the plan) | Open |
| Ad-marketer referral | The marketer sends a client who buys a build and care plan | `[VALUE: Marcos to decide]` (range 10% to 20% of the care plan for 12 months, or a one-time fee per signed client) | Open |
| White-label landing pages | You build and host pages under the marketer's name, for their ad clients | Retainer `[VALUE: Marcos to decide]` (range $300 to $800 a month for a set number of pages and edits) | Later, see below |

Rules:
- Every partner signs a one-page referral agreement before the first referral. The text is owned by business-admin.md (section 14).
- Keep a partner record: name, company, referral date, client, signed date, payment due date and amount. Each referred client is recorded with its track (remote, unless Marcos decides otherwise).
- Start with the referral program now. It needs nothing new.

What is missing for white-label pages. The following are new features, filed as `feature` issues with a priority:
- Saving ad click data (UTM tags, gclid, fbclid) with each form entry.
- A conversion event when a form is sent.
- Tracking codes per page.
- A/B tests.

Do not sell white-label pages until these work. A marketer drops a builder fast the first time conversions do not track. Already in place: tracking codes (GTM, Google Analytics, Meta pixel) and Consent Mode v2 in marccent-wp, and forms with entries, webhooks and spam checks in Marccent Blocks.

## 11. Case studies

Source: the family sites rc-imp, rimrock and cr-landscape. Each is a before-and-after case study. They are local-business proof, so they support the local track. Family sites pay upkeep only and are portfolio, not revenue (business plan).

The remote track needs its own case studies, from its first signed clients. Until then it has no proof of its own (section 15, item 3).

Each case study has:
- The URL, before and after, and the PageSpeed mobile and desktop scores, each with its date.
- Two screenshots (mobile and desktop).
- One short paragraph of what changed. Only things that are true and that were done.
- A testimonial, only if the owner wrote it or approved the exact wording in writing.

Rules:
- Ask each owner's written permission before publishing their name, logo or site.
- No claim without a measured number and its date.
- The first paid migration becomes case study four, after the client agrees in writing.

## 12. Listings and profiles

- One name, one address, one phone number, the same on every profile and on the site. The site's structured data uses the same values ([seo.md](seo.md), section 2.9).
- Local track: Google Business Profile for Marccent, the chamber of commerce directory, Bing Places. All free.
- Remote track: Clutch, UpCity, Bark, LinkedIn. All free to start. Check each platform's current terms.
- Google Business Profile: read Google's current guidelines first. A home address may be hidden from the public. If so, set the service area instead of the address.
- Update each profile's link to marccent-web.com once, and keep the same wording on each.

## 13. Measurement

Track five numbers each week per track, in one sheet, plus the source of each lead:
1. Reports sent.
2. Replies.
3. Calls booked.
4. Proposals sent.
5. Clients signed.

Targets for the first 90 days (from the marketing plan), in total for both tracks: 100 reports, 10 replies, 5 calls, 2 clients. Targets per track are not set yet (section 15, item 5).

Weekly review (our proposal, Marcos decides): if a track gets no reply after 30 reports, pause that track and send its numbers to Marcos. Do not add a track or a new list source without Marcos's decision.

## 14. The 90-day launch plan

Day 1 is January 10, 2027, set by Marcos on 2026-12-23 ("for now lets try a date 1-10-27"). Only Marcos moves it. The 90-day clock starts on Day 1 and ends on April 9, 2027. No outreach, sales, listings or site launch happens before Day 1 (Marcos, 2026-12-13).

Before Day 1 (preparation only: nothing is sent, published or built for a client):
- Lead lists: 30 local prospects (local track) and 30 US prospects (remote track), researched and scored (section 7). Nobody is contacted.
- Report template and mock-up process, written and tested on Marcos's own data only (section 8). Nothing is sent.
- Case-study drafts from the family sites, kept private until Day 1 and owner permission (section 11).
- Billing set up: check PayPal Business subscriptions, draft the contract and invoice templates (business-admin.md sections 5, 9 and 10). Nothing is sent to a client.
- Referral and partner wording, drafted (section 10). Nothing is sent.

Days 1 to 14: marccent-web.com and Site 1.
- marccent-web.com goes live with the migration offer, the approved plan prices, the family sites as portfolio, and a contact form with a booking link. The site build starts on Day 1 at the earliest.
- Site 1, the first of Marcos's five sites (name pending from Marcos).
- Sign the contract and take the first payment (business-admin.md, section 8).
- Listings and profiles go live with marccent-web.com (section 12).
- The first local visits and the first remote reports start on Day 1 (section 5).
- Referral requests to family owners start on Day 1 (section 10).
- Developer builds the site (developer.md). QA tests it (qa.md). Devops launches it (devops.md).
- Turn the result into a case study, with the owner's permission.

Days 15 to 42 (weeks 3 to 6): outreach.
- Send 10 reports a week in total, across both tracks. The default split is 5 local and 5 remote. Marcos decides the split (section 15, item 1).
- Follow up once after 5 days.
- Ask family contacts for referrals.
- Contact five ad marketers. Aim for two partners.

Days 43 to 90 (weeks 7 to 12): repeat and measure.
- Keep 10 reports a week. Review a track under section 13.
- Turn the first paid migration into case study four.
- Test $50 to $100 in paid ads only if the site books calls from free traffic and the cap allows (section 15, item 1).
- Spanish landing page, if Marcos speaks Spanish. Decided by Marcos on 2026-12-13: weeks 7 to 12 (section 15, item 2).

Gate at Day 90: two signed clients (the target). If there are fewer than two, stop and review the plan with Marcos. Do not add a track or a channel without a review.

## 15. Decisions, conflicts and open items

Settled by Marcos on 2026-12-13 (cards; item 3 on 2026-12-23):
1. **Monthly cash cap: $200.** This is decided. How it is split is open (item 1 below).
2. **Spanish page: weeks 7 to 12**, after Day 1 (section 14).
3. **The 90-day clock starts on January 10, 2027**, which is Day 1 (section 14; Marcos, 2026-12-23, provisional). The first draft's date (early February 2027, counted from 2026-11-09) is withdrawn.
4. **No exception before Day 1.** Outreach and sales wait for Day 1. Preparation is allowed only as listed in section 14.
5. **No niche.** Two tracks, local and remote (section 5). The earlier recommendation of landscaping and trades is withdrawn. The two-niche plan no longer applies, and the rules that depended on it are rewritten in sections 5, 6, 7, 9, 13 and 14.

Conflicts that the new decisions create. Each needs Marcos's decision. Give to: Marcos.

1. **The cap does not leave room for both tracks.** The business plan budgets $100 to $200 a month for fixed costs before the first client (domain, business email, backups, uptime monitoring, invoicing tool, contract template). The cap is $200 in total. If fixed costs are $150, about $50 is left for both tracks, and the month-3 paid test ($50 to $100) does not fit. Recommendation: fixed costs come first, then the rest is split 40% local and 60% remote. Decision: does the cap include fixed costs, and how is the rest split?
2. **Industry kits assume a niche.** Section 4 offers a site "from the template and a kit", and the business plan says kits are the product's real advantage. Industry kits are chosen by industry, which no longer matches "no niche". Recommendation: sell "a kit" in outreach without naming an industry, and keep industry kits as a later product decision. Decision: which kit is used for a client's site.
3. **The remote track has no proof.** The three case studies (section 11) are local-business sites. The remote track has no case study until its first client signs. Recommendation: no remote outreach claim of results until then.
4. **The scraper list has no industry filter.** A Maps export needs a category term, and with no niche the list is picked by the score in section 7 and by review count. Recommendation: accept a score-based list, and set the score threshold. Decision: the threshold and the categories used for the export.
5. **Targets per track are not set.** The 90-day targets are for both tracks together. Recommendation: split the two-client target as one local and one remote, to be checked on Day 90. Decision: the per-track targets.
6. **Migration price: open.** The business plan gives about $500 to $1,500 with the plan. The setup-fee decision is open (business-admin.md section 3). No migration price is published until Marcos decides.
7. **Spanish page rationale.** The business plan's reason for a Spanish page was a segment (US Hispanic-owned businesses), not a niche. The decision keeps the page in weeks 7 to 12. The rationale is recorded here so that it is not read as a niche.
8. **Remote track geography.** The remote track is US first. The business plan and the earlier decision say global later. Decision: when the remote track goes beyond the US.

Open decisions (Marcos):
1. The cap: fixed costs and the local/remote split (item 1 above).
2. The kit used for a new site (item 2 above).
3. Migration setup fee: one fixed price or tiers (section 4).
4. Care-plan tiers and prices (section 4).
5. Referral reward and partner share (section 10).
6. Whether marccent-web.com may go live before Day 1. The decision above says no exception, so the default is no. Give to: Marcos, only if he wants an exception.
7. The name of Site 1, the first of the five sites.
8. When the remote track goes beyond the US (item 8 above).
9. The scraper threshold and categories (item 4 above).
10. The per-track targets (item 5 above).

## 16. Hand-offs

| To | What | When |
|---|---|---|
| Content writer | The offer wording, the case-study proof, the words clients use | After Marcos approves the offer |
| SEO | Local data (name, address, phone) and the service pages the offer needs | Before the site build |
| Business admin | The lead record, with its track, and the signed quote | When a lead signs |
| Developer | The signed scope and the site brief | After the first payment |

## 17. Rules that apply

- Read the lead's own words before you reply. Do not send a template to someone who has already answered.
- A claim that is not measured is not sent.
- A price that is not approved is not sent.
- Marketing adds no feature to the theme. A need for a feature is a `feature` issue in marccent-theme, with a priority.
- Keep a record of every contact (section 7), with its track.
