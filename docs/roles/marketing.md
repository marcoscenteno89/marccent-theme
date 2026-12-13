# Role: Marketing (go-to-market)

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Decided by Marcos on 2026-12-13: no freeze exception before 1.0. Outreach, sales and the 90-day clock start on Day 1, the 1.0.0 release (section 14). Sources: the business plan (2026-11-09) and the low-budget marketing plan, both kept by Marcos.

**Summary:** Marketing finds businesses that need a site, sends each one a free speed report and a concept mock-up, and turns the replies into signed care plans. It sells one offer, in two niches, first locally and then across the US; paid ads wait until a site converts.

## 1. Purpose and scope

Purpose: fill the pipeline for the first non-family paying client, then for each of Marcos's next five sites.

In scope: positioning, offers, niches, channels, lead flow, outreach scripts, the free report, the partner program, case studies, listings, measurement, the 90-day plan.

Out of scope: contracts, prices and billing (business-admin.md), page copy (content-writer.md), the site build (developer.md), keyword and title work (seo.md).

## 2. Inputs and outputs

| Input | From | Must contain |
|---|---|---|
| Two niches | Marcos | Decision in section 5 |
| Approved prices and offer | Business admin, after Marcos | Prices in section 4 that are approved; no others |
| Launch date and before/after data | Devops, Developer | Dates and PageSpeed scores |
| Final case-study text | Content writer | Approved wording |

| Output | To | Check |
|---|---|---|
| Qualified lead, with the lead record (section 7) | Business admin | Record has every field in section 7 |
| Offer wording | Content writer | Only approved prices |
| Local data (name, address, phone) | SEO | Same as every listing (section 12) |

## 3. Positioning

The sentence used everywhere (email, visit, post, listing):

> "I move your slow, outdated site to a fast new one for a low setup fee, then keep it fast, safe and updated every month."

Rules:
- Sell an outcome (a fast site, more calls) to one niche. Never sell on price.
- Sell the care plan as the product. Never sell hosting alone.
- Do not sell plugins, the theme, Django or Next work. They are not sold until the business plan's gate is met (10 to 20 live client sites run for 6 months or more).
- Every number in outreach is measured by you, on the day you send it, and the date is written next to it. Never write a result you did not measure.

## 4. Offers

| Offer | What the client gets | Price | Status |
|---|---|---|---|
| Site migration plus 12-month care plan | Their existing site moved to a fast Marccent site, kept on a care plan | Setup fee `[VALUE: Marcos to decide]` (business plan range: about $500 to $1,500 with the plan) | Open |
| New site plus care plan | A new site from the template and an industry kit, content, launch | Setup `[VALUE: Marcos to decide]` (range $1,500 to $3,500, or lower with a 12-month plan) | Open |
| Care plan | Hosting, SSL, backups, updates, uptime checks, edits | `[VALUE: Marcos to decide]` a month, in 2 or 3 tiers (range $79 to $199) | Open |
| Add-on work | Extra pages, local SEO setup, Google Business Profile setup | `[VALUE: Marcos to decide]` an hour (range $75 to $125) | Open |

Rule: a price in this table is published only after Marcos approves it in writing (business-admin.md section 3). Until then, outreach says "a price after a short call" and sends no number.

## 5. Niches

Pick two. Each niche needs three case studies before a third niche is added.

Candidates, from the business plan: local trades, landscaping, contractors, salons, restaurants, clinics. The family sites rc-imp, rimrock and cr-landscape are local service businesses, so they are the proof for the first niches.

Decision needed. Give to: Marcos. Recommendation: landscaping and trades, because the family sites already show that work. The reason is that the proof exists, and the business plan said these niches fit best. Marcos decides.

## 6. Channels, ranked

Ranked by payoff per hour at this budget. Cash per month stays under the $200 monthly cap Marcos set on 2026-12-13 (section 15, item 1).

| Rank | Channel | Cash a month | Hours a week | Payoff |
|---|---|---|---|---|
| 1 | Free speed report plus concept mock-up, sent by email and given in person on local visits (section 8) | $0 (flyers about $15 once) | 3 | First clients in weeks |
| 2 | Referrals from family-site owners and clients (section 10) | $0 | 0.5 | Highest close rate |
| 3 | Ad-marketer referral partners (section 10) | $0 | 0.5 | Steady leads later |
| 4 | Free listings: Google Business Profile for Marccent, Bing Places, Clutch, UpCity, Bark, LinkedIn, chamber directory (section 12) | $0 | 1, once | Local search, over months |
| 5 | Before-and-after case studies on marccent-web.com (section 11) | $0 | 1 | Makes 1 to 3 clients convert |
| 6 | One short post a week (before and after, a speed tip) on LinkedIn and Facebook, in English and Spanish | $0 | 1 | Trust, slow |
| 7 | Paid ads: $50 to $100 on Google Local Services or a Facebook boost | $0 to $100 | 0.5 | Test in month 3 only, and only if the site already books calls from free traffic |
| Last | Five CodePen demos linking to marccent.com | $0 | Spare time | Reaches developers, not clients. Waits |

Local in-person work (part of rank 1): list 30 nearby businesses that would benefit most (contractors, landscapers, salons, restaurants, clinics with slow or no sites). Visit or call 10 a week with the report and the mock-up. Join the local chamber of commerce or a BNI group.

## 7. Lead flow

Stages, in order. Each lead has one stage at a time.

1. **Found**: the business is on the list.
2. **Report sent**: the report (section 8) was sent or given in person. Record the date.
3. **Replied**: any reply, including "stop".
4. **Call booked**: a time is set.
5. **Proposal sent**: the approved price sheet was used (section 4).
6. **Signed**: the contract is signed and the first payment is made (business-admin.md section 8).
7. **Onboarded**: handed to business admin, then to developer.md.

Lead record fields: business name, city, state or region, country, niche, source channel, website URL, PageSpeed score before (mobile and desktop, with the date), contact name, contact channel, current stage, next action date, notes.

Rules:
- Update the record the same day as every contact.
- One follow-up, five days after the report. Then stop, unless the business replies.
- Anyone who says "stop" is marked "do not contact" and is not written to again.
- Score the list before you send (internal tool, not a product feature). Give more weight to: no website, a slow site, no HTTPS, a copyright year that is several years old, a site built on Wix or a builder. Give more weight to a business with 20 or more reviews and no website link (a business with money and customers, and an obvious problem).

Tools for finding leads. Costs are approximate, from the business plan. Check the current price and terms before use.
- Google Maps search: free.
- Meta Ad Library and Google Ads Transparency Center: free. Shows businesses that pay for ads and where the ad sends people.
- PageSpeed Insights: free.
- Wappalyzer or BuiltWith: free extension, paid plans.
- Outscraper or Apify Google Maps scraper: pay per result (a few dollars per thousand).
- Hunter.io: free tier, for a domain's contact email.

## 8. The free speed report and mock-up

Steps:
1. Run PageSpeed Insights on the business's home page. Save the mobile and the desktop score and the date.
2. Write three problems that the report itself shows. Do not guess a problem.
3. Build a concept mock-up of their home page. Use only their public business name, address and phone number, and photos they published. Write new text. Do not copy their text.
4. Label the mock-up on the image itself: "Concept mock-up. Not a site we built for you."
5. Add one line with the price range or "a price after a short call", and one call to action. Use only approved prices (section 4).

Report fields: score mobile and desktop with date, the three problems, the mock-up image, the offer line, the call to action, the opt-out line (section 9).

Must not:
- Claim traffic, ranking or revenue gains.
- Say a competitor is failing or name one.
- Use their logo or brand as if they had a partnership.
- Show a result that was not measured.

## 9. Outreach scripts

Placeholders are in braces. Replace every one. If a value is missing, do not send.

**Cold email (US businesses)**

Subject: Your {city} site scores {mobile_score} out of 100 on phones

Hi {first_name},

I ran a free speed check on {site_url} on {check_date}. On a phone it scores {mobile_score} out of 100 on Google's PageSpeed Insights. The main issues are {problem_1}, {problem_2} and {problem_3}.

I made a concept of a faster home page for {business_name}. It is attached and it is not a commitment. If you want it built and kept fast with a monthly care plan, reply and I will send a price. If not, reply "stop" and I will not write again.

{sender_name}
{business_name}
{postal_address}

Every cold email must include a working opt-out ("reply stop") and a real postal address. CONFIRM the current US rules with a lawyer (business-admin.md section 14).

**Local visit (about 60 seconds)**

"Hi, I'm {sender_name}. I build websites for {niche} businesses here. I checked yours. On a phone it takes {load_seconds} seconds to load. Can I leave you a one-page report?"

Use the measured number. If you did not measure it, do not say it.

**Follow-up (day 5, one time only)**

"Hi {first_name}, did you see the report for {site_url}? I'm happy to answer one question by reply."

**Client referral request (family owners and clients)**

"Do you know two owners who have been meaning to update their site? If you send me a name and they sign, you get {referral_reward}."

The reward is set in section 10. Until Marcos decides it, do not name a reward.

**Ad-marketer partner pitch**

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
- Keep a partner record: name, company, referral date, client, signed date, payment due date and amount.
- Start with the referral program now. It needs nothing new.

What is missing for white-label pages. The following are new features, so they wait for 1.0 and are filed as `after 1.0` issues:
- Saving ad click data (UTM tags, gclid, fbclid) with each form entry.
- A conversion event when a form is sent.
- Tracking codes per page.
- A/B tests.

Do not sell white-label pages until these work. A marketer drops a builder fast the first time conversions do not track. Already in place: tracking codes (GTM, Google Analytics, Meta pixel) and Consent Mode v2 in marccent-wp, and forms with entries, webhooks and spam checks in Marccent Blocks.

## 11. Case studies

Source: the family sites rc-imp, rimrock and cr-landscape. Each is a before-and-after case study. Family sites pay upkeep only and are portfolio, not revenue (business plan).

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
- Profiles: Google Business Profile for Marccent, Bing Places, Clutch, UpCity, Bark, LinkedIn, the chamber of commerce directory. All free.
- Google Business Profile: read Google's current guidelines first. A home address may be hidden from the public. If so, set the service area instead of the address.
- Update each profile's link to marccent-web.com once, and keep the same wording on each.

## 13. Measurement

Track five numbers each week in one sheet, plus the source of each lead:
1. Reports sent.
2. Replies.
3. Calls booked.
4. Proposals sent.
5. Clients signed.

Targets for the first 90 days (from the marketing plan): 100 reports, 10 replies, 5 calls, 2 clients.

Weekly review (our proposal, Marcos decides): if a niche gets no reply after 30 reports, stop it and move the time to the other niche. Keep ten reports a week.

## 14. The 90-day launch plan

Day 1 is the 1.0.0 release, decided by Marcos on 2026-12-13. The 90-day clock starts on Day 1. No outreach, sales, listings or site launch happens before Day 1, because there is no freeze exception before 1.0.

Before Day 1 (preparation only: nothing is sent, published or built for a client):
- Lead lists: the 30 local and 30 US prospects per niche, researched and scored (section 7). Nobody is contacted.
- Report template and mock-up process, written and tested on Marcos's own data only (section 8). Nothing is sent.
- Case-study drafts from the family sites, kept private until Day 1 and owner permission (section 11).
- Billing set up: check PayPal Business subscriptions, draft the contract and invoice templates (business-admin.md sections 5, 9 and 10). Nothing is sent to a client.
- Referral and partner wording, drafted (section 10). Nothing is sent.

Days 1 to 14: marccent-web.com and Site 1.
- marccent-web.com goes live with the migration offer, the approved plan prices, the family sites as portfolio, and a contact form with a booking link. The site is built under the freeze rules, so this runs on Day 1 at the earliest.
- Site 1, the first of Marcos's five sites (name pending from Marcos).
- Sign the contract and take the first payment (business-admin.md, section 8).
- Listings and profiles go live with marccent-web.com (section 12).
- The first local visits and the first reports start on Day 1 (section 6).
- Referral requests to family owners start on Day 1 (section 10).
- Developer builds the site (developer.md). QA tests it (qa.md). Devops launches it (devops.md).
- Turn the result into a case study, with the owner's permission.

Days 15 to 42 (weeks 3 to 6): outreach.
- List 30 local and 30 US prospects in the two niches.
- Send 10 reports a week. Follow up once after 5 days.
- Ask family contacts for referrals.
- Contact five ad marketers. Aim for two partners.

Days 43 to 90 (weeks 7 to 12): repeat and measure.
- Keep 10 reports a week. Drop a niche under section 13.
- Turn the first paid migration into case study four.
- Test $50 to $100 in paid ads only if the site books calls from free traffic.
- Spanish landing page, if Marcos speaks Spanish. Decided by Marcos on 2026-12-13: weeks 7 to 12 (section 15, item 2).

Gate at Day 90: two signed clients (the target). If there are fewer than two, stop and review the plan with Marcos. Do not add a channel without a review.

## 15. Known conflicts and open decisions

The conflicts between the two source plans are settled by Marcos on 2026-12-13 (cards), except item 4.

1. **Monthly cash: decided.** The monthly cash cap is $200. The business plan's fixed costs (domain, business email, backups, uptime monitoring, invoicing tool, contract template) can exceed the $100 the marketing plan used, so the cap is $200.
2. **Spanish page timing: decided.** Weeks 7 to 12, after Day 1 (section 14).
3. **The 90-day clock: decided.** The clock starts on the 1.0 release, which is Day 1 (section 14). The first draft's date (early February 2027, counted from 2026-11-09) is withdrawn.
4. **Migration price: open.** The business plan gives about $500 to $1,500 with the plan. The setup-fee decision is open (business-admin.md section 3). No migration price is published until Marcos decides.
5. **No freeze exception before 1.0: decided.** Outreach and sales wait for Day 1. Preparation is allowed only as listed in section 14.

Open decisions (Marcos):
1. Two niches (section 5).
2. Migration setup fee: one fixed price or tiers (section 4).
3. Care-plan tiers and prices (section 4).
4. Referral reward and partner share (section 10).
5. Whether marccent-web.com may go live before Day 1. The decision above says no exception, so the default is no. Give to: Marcos, only if he wants an exception.
6. The name of Site 1, the first of the five sites.

## 16. Hand-offs

| To | What | When |
|---|---|---|
| Content writer | The offer wording, the case-study proof, the words clients use | After Marcos approves the offer |
| SEO | Local data (name, address, phone) and the service pages the offer needs | Before the site build |
| Business admin | The lead record and the signed quote | When a lead signs |
| Developer | The signed scope and the site brief | After the first payment |

## 17. Rules that apply

- Read the lead's own words before you reply. Do not send a template to someone who has already answered.
- A claim that is not measured is not sent.
- A price that is not approved is not sent.
- Marketing adds no feature to the theme. A need for a feature is an `after 1.0` issue in marccent-theme.
- Keep a record of every contact (section 7).
