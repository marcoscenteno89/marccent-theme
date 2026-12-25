# Go-to-market plan

Status: **draft; decisions D1, D2, D4 and the clock are set by Marcos (2026-12-13); D3 and D5 to D9 are open**
(section 10). Docs only: no site, code, rule or issue changed by this file.
Written 2026-12-11, updated 2026-12-23 (Day 1 is a date). Sources: the business plan and the low-budget marketing plan (both Claude Docs,
dated 2026-11-09), PRODUCT-LINE.md, SITES.md, the roles in `docs/roles/`, and the sources in section 11.

## 0. Read this first

- **Day 1 is January 10, 2027 (Marcos, 2026-12-23: "for now lets try a date 1-10-27").** The date is provisional: only
  Marcos moves it. It replaces the release that Day 1 used to wait for. The 90 days end on April 9, 2027.
- **Nothing is sold on a live Marccent site yet, and before Day 1 nothing is sent or sold.** PRODUCT-LINE.md
  stage 7 says "none live yet", and every site is inactive until Day 1 (PRODUCT-LINE.md section 3, item 5). Both plans assume a site is live
  in weeks 1 to 2. Marcos decided on 2026-12-13 that there is no exception (D1), so that work starts at Day 1 (section 7).
- **The date does not make the system ready.** The theme and wp checks (step C) are queue work with no end date. If they
  are not done on Day 1, marccent-web is built on the newest release tag, or Marcos moves the date.
- **Two numbers in the plans contradict each other.** Monthly cash budget: $20 (marketing plan) vs $100 to $200 (business
  plan) vs "under $100" (marketing plan goal). Marcos decided $200 a month (D4, 2026-12-13). Migration fee: $500
  (marketing plan) vs $1,500 to $3,500 build (business plan). Still open: D3.
- **The revenue table in the business plan does not follow from its own assumption.** Its "Builds that year" column is
  $12,000 for 10 clients, $40,000 for 30 and $40,000 for 50. At $2,000 per build, 10 clients is not $12,000, and 30 and
  50 clients cannot both give the same build count. Recompute it with an explicit "new builds per year" input (section 3).
- **The case studies need public sites.** The family sites (rc-imp, rimrock, cr-landscape) have only `.localhost`
  addresses (SITES.md). A before-and-after PageSpeed score needs a public URL. Until one is public, there are no case studies.
- **The marketing plan's old goal no longer applies** ("by early February 2027", counted from 2026-11-09).
- **Outreach waits for Day 1 too (Marcos, 2026-12-24).** Until then the work is preparation: prospect lists, templates,
  prices and contracts. Nobody is contacted, and no speed report or proposal is sent.
- **No niche, only small business, and two tracks (Marcos, 2026-12-13, D2).** He does not limit the offer to one
  niche, not even for remote clients. The plan runs a local track and a remote track with separate strategies (section 2).

## 1. What is sold

| # | Offer | What the client gets | Status today |
|---|---|---|---|
| 1 | **Care plan** (hosting included) | Hosting, SSL, backups, WordPress and plugin updates, uptime checks, a monthly edit allowance, form entries kept | Sellable only once marccent-web is live (step E) |
| 2 | **Site migration / build** (setup fee) | A site from the template and an industry kit, their content, launch. Always with a 12-month care plan | Sellable after step E |
| 3 | **Add-ons** (hourly or fixed) | Extra pages, local SEO set-up, Google Business Profile, a kit section | After step E |
| - | **Audits and proposals** | A free speed and SEO report, a mock-up, and a written proposal for a plan | From Day 1, before marccent-web is live (D1) |
| later | **The system for other builders** | Theme, plugins and kits for freelancers and agencies | Not before 10 to 20 client sites run for 6+ months (business plan gate) |

Rules that go with the offer (business plan, kept here):
- Never sell hosting alone. Hosting exists only inside a care plan.
- Do not host email. Point clients to Google Workspace or Microsoft 365.
- Clients rent the stack. On leaving the plan they get a site export. Put this in the contract now.
- One stack only: WordPress with Marccent's plugins. Django and Next stay internal until someone pays for them.

## 2. Customers and positioning

**Sentence to use everywhere** (marketing plan): "I move your slow, outdated site to a fast new one for a low setup
fee, then keep it fast, safe and updated every month."

**Two tracks, no niche (decided 2026-12-13, D2).** The offer is for small businesses in any trade. Two strategies run
side by side, and they share the offer, the care plan and the stack:

| | Local track | Remote track |
|---|---|---|
| Who | Small businesses within reach of the owner (in person or by phone) | Small businesses in the US and abroad (email and video call); English, and Spanish later |
| Lead list | A map search in the owner's area, scored by speed and missing site | A map or scraper search by country or state, scored the same way; a cold-email list |
| First contact | A visit or call with a printed one-page report and a mock-up | A cold email with the speed report and a mock-up link (D8 first) |
| Proof | The family sites, once public (rc-imp, rimrock, cr-landscape) | The same case studies, with the client's country and time zone noted |
| Channels | Chamber, BNI, Google Business Profile, flyers, referrals | Ad-marketer partners, LinkedIn, listings (Clutch, UpCity, Bark), Spanish posts later |
| Money and terms | The same contract and invoice; in-person visit cost noted | USD by card with autopay; one contract for every country; GDPR for EU clients; tax check (section 11) |
| Weekly target | 10 audits a week (D7, open: the figure is per track) | 10 audits a week by email (D7, open) |

**Where the one-niche assumptions split in two.** The earlier drafts assumed one niche. These parts are made once per
track, not once for all:
- the lead list (section 9, item 4);
- the case studies: one set of proof per track (section 6);
- the report template: one template with two wrappers, a printed page for the local track and an email with a link for the remote track;
- the pitch sentence (section 2, first line): add "in person" or "by email" for each track;
- the weekly sheet: one sheet per track (section 7);
- the pages on marccent-web: one set per track (section 6).

**Where the first clients come from, in order** (marketing plan ranking, kept):
1. Free speed report plus an AI mock-up sent to prospects. This is the hook: the result is shown before they pay.
2. Referrals from the family sites and from every client (2 names each).
3. Ad-marketer partners on a referral fee (10% to 20% of the care plan for 12 months, per the business plan).
4. Free listings: Google Business Profile, Bing Places, chamber and BNI directories, Clutch.
5. Case studies on the offer site, once the public sites exist.
6. Social posts, then paid ads (only after the site converts a visitor into a call).
7. CodePen demos (developers, not clients; last).

**Positioning against the alternatives.** The buyer compares a Marccent site with a Wix or Squarespace plan (about $17 to
$40 a month, approximate) and with a DIY WordPress theme. The pitch is speed, local search and a person who makes the
edits. Never price. Cheap builders abroad will always be cheaper (business plan, global section).

**Not verified:** how much these buyers pay today for a site in each trade. The plans say "check two or three local
competitors before you publish" (business plan). Nobody has done it yet.

## 3. Pricing (hypotheses, not decided)

Hypotheses from the business plan, US small-business ranges from general knowledge, not researched:

| Line | Hypothesis | Check before publishing |
|---|---|---|
| Care plan | $79 to $199 a month in 2 or 3 tiers; $129 is the middle example | Two or three local competitors; the support hours per client (section 7) |
| Site build | $1,500 to $3,500 one time, or lower with a 12-month plan | The hours the three family migrations actually take |
| Migration | Marketing plan: $500 fixed or tiers by page count, plus $500 to $1,500 for the work the AI does not do | Same as above (D3, open) |
| Add-ons | $75 to $125 an hour or fixed packages | Same as above |

**Revenue model, rebuilt (illustrative, to replace the business plan table).** Input: new builds per year. Output:
recurring care-plan revenue at $129 a month, one build at $2,000 each. Example: 20 new clients a year adds 20 builds
($40,000 in year one) and, if all stay, 20 × $129 × 12 = $30,960 of care-plan revenue a year from the start of the year.
The table must be rebuilt in one place with its inputs written next to it before anyone uses it.

## 4. Channels

Each claim below is either checked in section 11 or marked "not verified".

| Channel | Cost | Facts to know | Status |
|---|---|---|---|
| Prospect search (Google Maps, scraper such as Outscraper or Apify) | Free to a few dollars per thousand results | A map search finds businesses with reviews and no website link | Ready once a niche is chosen |
| PageSpeed Insights (free, API) | Free | Gives lab scores; the report is a claim, so only state what it measured | Ready |
| Ad Library (Meta) and Google Ads Transparency Center | Free | Shows businesses already paying for ads and where the ad sends people | Ready |
| Cold email | Low | US: CAN-SPAM rules apply (section 11). Use a real sender address, a postal address and a working opt-out. Non-US prospects: local rules (GDPR for EU contacts) | Needs Marcos's check (D8, open) |
| Ad-marketer partners | 10% to 20% of care plan | The marketer needs fast pages and conversion tracking that holds. Tracking tags exist (Consent Mode v2 and GTM in marccent-wp). UTM and click-ID capture with each form entry does not, and is not built yet | Partners can be researched now and contacted from Day 1; white-label pages wait until it is built |
| Google Business Profile, Bing Places, Clutch, UpCity, Bark | Free listings; some paid lead products | Bark and Clutch terms not verified here. Google Local Services Ads has category and verification rules, not verified here | Free listings from Day 1; paid ones only after the site converts |
| LinkedIn and Facebook posts | Free | Marketing plan: one post a week, English and Spanish. Remote track: LinkedIn; local track: Facebook | After the first case study |

## 5. Launch sequence, from Day 1 (January 10, 2027)

Today's state (PRODUCT-LINE.md, "The order", 2026-11-10): step 1 (theme gate: `npm test` passes, every theme line ticked,
release tagged) and step 2 (wp gate: `npm run status`, `npm run conformance`, kitchen sink shows every component) are
not both passed. They no longer set Day 1: the date does (Marcos, 2026-12-23).

| Step | What happens | Who can start it | Gate |
|---|---|---|---|
| A. Now | Decisions D3 and D5 to D9; pricing check; contract and invoice template; PayPal subscription check; prospect lists; speed-report template (PageSpeed Insights, no Marccent site) | Marcos, with Hub docs | Decisions written in section 10 |
| B. From Day 1 until step E | Audits and proposals only: 10 speed reports a week; referrals; partner search; listings that point at a contact page or booking link that is not a Marccent site. No care plan is signed | Marcos | Day 1 (January 10, 2027) |
| C. Theme and wp gates pass | Theme release tagged; Blocks, Content and marccent-wp on it; kitchen sink checked | Agent queue (Code) and Chrome (checks) | PRODUCT-LINE.md "The order" steps 1 and 2 |
| D. Day 1 | Site work starts, on the newest release tag | Marcos (asks for the site); Developer (site) | January 10, 2027 |
| E. marccent-web live | The business site: offer, plan prices, portfolio, contact form, booking link. Hosting decided first (devops, section 0 of devops.md) | Developer, SEO, Devops; Chrome checks the live pages | Devops checklist in `docs/roles/devops.md` |
| F. First non-family client | Sign on the care plan, first build, first case study | Marcos | Contract and invoice ready (step A) |
| G. Family sites public | rc-imp, rimrock and cr-landscape go live (or stay private), so their before-and-after scores can be published | Devops, with the owners' OK | Each site's devops checklist |

**Where this differs from the plans.** The business plan says to "sign clients on what exists today". Marcos decided
on 2026-12-13 (D1) that only audits and proposals come before a live site, and on 2026-12-24 that they wait for Day 1
too. A client signs for a care plan only after step E, when marccent-web is live.

## 6. Content and SEO

- **SEO plugin: Rank Math**, not Yoast (Marcos, 2026-12-01; `docs/roles/seo.md` section 5). Title 60 characters, meta
  description 160 characters (Marcos's decision, `docs/roles/seo.md` section 2.3 and 2.4). The seo.md role documents
  Yoast's names as the model; the plugin in use is Rank Math.
- **Pages on marccent-web** (first build, after Day 1): home (offer and call to action), prices, one set of pages per track (section 2),
  portfolio (case studies), speed audit (lead page for the report), contact and booking, and the Spanish page (weeks 7
  to 12 from Day 1, decided 2026-12-13).
- **Local data**: one name, address and phone number, the same on every profile and on the site (`docs/roles/marketing.md`).
- **Case studies**: one page per client, with the before-and-after PageSpeed score, mobile screenshots and a testimonial.
  Only with the client's written permission (Marcos decides the permission wording, D9, open).
- **Titles and descriptions**: each page has a unique title and description (seo.md checklist).
- **Language**: English first. Spanish from weeks 7 to 12 from Day 1; keep both on the same URL structure (`/es/`).

## 7. Metrics and the 30/60/90 plan

Day 1 is January 10, 2027 (Marcos, 2026-12-23, provisional). The 30/60/90 windows count from Day 1. Work before Day 1
is preparation only, and is in the first row.

**Weekly numbers** (one sheet, five rows, from the marketing plan): reports sent, replies, calls booked, proposals sent,
clients signed, one sheet per track (section 2). The sheet starts on Day 1.

**Targets (hypotheses to test, from the marketing plan):** 100 reports, 10 replies, 5 calls and 2 clients in the first
90 days from Day 1. These are totals for now; set them per track once D7 is decided.

**Business number:** support hours per client per month, against the edit allowance in the plan. If it goes over, raise
the price or tighten the plan (business plan).

| Window | Goal | Done when |
|---|---|---|
| Before Day 1 (until January 9) | Decisions D3 and D5 to D9 made; pricing and contract checked; prospect list of 30 per track; speed-report template; hosting decided. Nobody is contacted | Decisions written in section 10; prospect lists and templates ready |
| Days 1 to 30 (January 10 to February 8) | marccent-web built and live (step E); booking link live; 10 audits a week; proposals; referral asks sent to family-site owners; listings live; 2 ad-marketer conversations | marccent-web live with a contact form; 20 or more replies logged |
| Days 31 to 60 (February 9 to March 10) | First client signed and first build (step F); case studies once one family site is public (step G) | First client on a care plan; support hours logged |
| Days 61 to 90 (March 11 to April 9) | 2 or 3 more clients or proposals; ad-marketer partners on referral; Spanish page in weeks 7 to 12 (February 21 to April 3) | Support hours per client against the edit allowance; the weekly sheet shows which niche gets replies |

If a track gets no replies after 30 days, change its lead list and channel before dropping it.

## 8. Risks

1. **Building instead of selling.** The marketing plan names this risk. Audits and proposals do not need a site, so they start on Day 1 and do not wait for marccent-web.
2. **Selling on a stack that is not released.** A client signed on unfinished work means fixes land on a live client. No client signs before step E (D1, 2026-12-13), and a site uses only a release tag (`docs/roles/devops.md`). Since 2026-12-23 the date, not a final release, starts step E, so this risk is higher than before.
3. **Support load eats the margin.** Track support hours from the first client, from day one.
4. **Price competition from global builders** once the offer goes global. Sell an outcome for a small business, not a price.
5. **Mock-ups count as site work.** Mock-ups of a prospect's homepage built on Marccent are site work. Until Day 1 they must be made another way (D6, open).
6. **Claims.** A speed report must say what it measured. "Your site is slow" is a claim; the score and the date are the evidence.
7. **Family sites are not public.** No case study until one is public (section 0).
8. **Cold-email compliance** in the US and the EU (section 11).
9. **Payments.** PayPal subscriptions for the care plan are not verified for Marcos's account (section 11).
10. **A one-person business.** Hosting, support and sales all sit with one person. Hosting decision (D5, open) and a support-time limit (section 7) reduce it.
11. **Two tracks on one person.** The local and remote tracks compete for the same 10 audits a week and the same hours. Recommendation, not decided: run one track at a time in the first 30 days of Day 1 unless the weekly sheet shows both getting replies.

## 8a. Affiliate hosting (after launch; a side add-on, not a product)

Decided by Marcos, 2026-12-14 (his words: "affiliate" is more accurate, and it is "only a side hustle on the side if they
happen to land in my website").

- **Who it is for:** design-only buyers who skip the care plan and still need hosting. We recommend one or two hosts. The
  host owns the customer and the support.
- **How it pays:** an affiliate link. The commission is set by the host's program: check the host's program before
  writing any rate on the site. No rate is assumed in this plan.
- **Conditions:** recommend only hosts that run the Marccent WordPress setup well, tested by us before we recommend them.
  Disclose the commission in the contract and on the site.
- **Not allowed:** reselling hosting, a standalone hosting product, or any hosting offer without a care plan (business plan:
  never sell hosting alone).
- **When:** after marccent-web is live and at least one client is on a plan. It is not part of the launch.
- **Open:** which hosts. This is part of D5 (hosting), which stays open.

## 9. Task list, by who does it

"Give to:" names who does each task. Hub writes docs and issues; the agent queue (Code agents) changes code; Chrome checks
the browser; Marcos does everything that needs his accounts, money, customers or a decision.

| # | Task | Give to | When |
|---|---|---|---|
| 1 | Decide D3 and D5 to D9 (section 10; D1, D2 and D4 are decided) | Marcos | Now |
| 2 | Check PayPal Business subscriptions work for the care plan (tiers, cancellation, invoices) | Marcos | Now, within 7 days |
| 3 | Contract and invoice templates, with an accountant's check on tax for foreign clients | Marcos | Now, within 30 days |
| 4 | Build 30 prospects per track, local and remote (Maps scraper, scoring sheet) | Marcos | Now, within 14 days |
| 5 | Speed-report and mock-up template for each track (local printed page, remote email), not using a Marccent site until D6 is decided | Marcos (tool choice) | Now, within 14 days |
| 6 | Send 10 audits (speed reports) a week per track (D7 open); log one weekly sheet per track | Marcos | From Day 1 |
| 7 | Ask family-site owners for testimonials and 2 referrals each | Marcos | From Day 1 |
| 8 | Ask whether each family site may go public, and when (for case studies) | Marcos, then Devops | Now, within 30 days |
| 9 | Write `docs/roles/marketing.md` in full (the stub has no procedure) | Hub (docs PR) | After D2, D3 and D5 to D9 |
| 10 | Write the feature issues for ad-click capture on forms, conversion event on submit, per-page tracking codes and A/B tests. Each goes in the repo that owns it, with a priority | Hub (issues), only after Marcos says go | After Marcos says go |
| 11 | Theme gate and wp gate (step C) | Code in marccent-theme, marccent-blocks, marccent-wp; Chrome for the browser checks | Queue work, ordered by issue priority and "Blocked by" |
| 12 | Hosting decision (the devops open decision) | Marcos | Now, within 30 days |
| 13 | Confirm or move Day 1 (step D) | Marcos | Before January 10, 2027 |
| 14 | Build marccent-web (step E) | Code in marccent-wp (or the site's own repo), with the Developer and SEO role docs | Day 1 to 30 |
| 15 | Check marccent-web's live pages: forms, booking link, speed, Rank Math titles | Chrome | After step E |
| 16 | Revise section 3's revenue table with an explicit "builds per year" input | Hub (docs PR) | Now |
| 17 | Re-check the facts in section 11 before the first public page | Hub (docs PR) | Before step E |
| 18 | Spanish page on marccent-web for the remote track: the text (reviewed) and the page build | Marcos (text, reviewed); Code in marccent-wp (page, after step E) | Weeks 7 to 12 from Day 1 |

Items 10 and 14 need Marcos's word first.

## 10. Decisions for Marcos

Each decision has a recommendation and the reason. Each is either a rule (it changes PRODUCT-LINE.md, AGENTS.md or
WORKING.md, and needs a written OK and a Decisions line) or a one-off. D1 and D4 and the clock were decided by Marcos
by cards on 2026-12-13, and D2 in his own words the same day; the rest are open.

- **D1. Sell before Day 1?** DECIDED 2026-12-13: no exception. Audits and proposals wait for Day 1 too (Marcos, 2026-12-24);
  marccent-web is built after Day 1 (step E). No rule changes.
- **D2. First niche.** DECIDED 2026-12-13 (Marcos, in his own words): no niche other than small business, even for remote
  clients. Two separate strategies, a local track and a remote track (section 2). Its one-niche assumptions are split in
  section 2. **One-off.**
- **D3. Migration and build price.** OPEN. Options: one fixed number ($500 from the marketing plan, or $1,500 from the business
  plan's low end); page-count tiers. **Recommendation: no price until the three family migrations are timed.** Then set a
  fixed fee plus a 12-month plan. **One-off.**
- **D4. Monthly cash budget before the first client.** DECIDED 2026-12-13: $200 a month cap. (The earlier draft
  recommended $100; Marcos chose $200.) Covers the domain, business email, flyers, listings and the paid test, if any.
  **One-off.**
- **D5. Hosting.** OPEN. Options: one small VPS running the `wp` stack (the business plan's cost $20 to $40 for one site);
  managed WordPress hosting. **Recommendation: managed hosting until about 10 sites.** One person runs every site, and
  the fewer servers to patch and back up, the less support time. The care plan price must cover the hosting cost either way.
  **Rule-free, devops decision.**
- **D6. Mock-ups before Day 1.** OPEN. Options: (a) mock-ups built with Marccent (site work); (b) mock-ups made with a
  general design tool from screenshots of the prospect's site. **Recommendation: (b) until Day 1.** **One-off, but
  (a) would need a rule exception.**
- **D7. Speed reports per week.** OPEN. The business plan says 20 a week; the marketing plan says 10 a week in its channels
  table and schedule. **Recommendation: 10 a week**, which matches the 100-reports target over 10 weeks. **One-off.**
- **D8. Cold-email compliance check.** OPEN. Recommendation: a one-hour check with an accountant or lawyer on CAN-SPAM and,
  before any EU prospect, GDPR, and a standard opt-out line. **One-off.**
- **D9. Case-study and testimonial wording.** OPEN. Options: an agreement per client, with the scores and photos they allow.
  **Recommendation: a one-page permission form per client, signed before anything is published.** The marketing stub says
  Marcos decides this. **One-off.**
- **Clock (decided 2026-12-23, provisional).** The 90-day clock starts on January 10, 2027 (Day 1). Spanish page in weeks 7 to 12 from Day 1.

Also open from the older plans (not new): the migration offer as headline (business plan, yes), tiers and prices, and
whether the business plan's "Rank Math Pro on client sites" cost is included in the budget (it is listed in section 7 of the
business plan; check the price).

## 11. Sources and what is not verified

Opened or checked:
- docs/PRODUCT-LINE.md sections 1, 3, 4 and "The order" (stage 7).
- docs/SITES.md (site statuses, addresses).
- docs/roles/seo.md (Rank Math decision; title 60 and description 160), docs/roles/devops.md (hosting is Marcos's open decision),
  docs/roles/marketing.md (stub).
- Business plan and marketing plan (Claude Docs: https://claude.ai/artifact/RVrySA7GSZaBebE3aRZWwt and
  https://claude.ai/artifact/36ugpwSHkgcVr8Z44TLfrc).

Found in search, not read in full:
- PayPal recurring payments: https://www.paypal.com/us/business/accept-payments/checkout/recurring . Whether it covers
  a care plan billed monthly in USD for Marcos's account is **not verified**; check in PayPal.
- WordPress plugin directory rules (GPL, trialware, human-readable code): https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/ .
  Relevant to the "system for other builders" line only; not needed before then.

Not verified here (from general knowledge, check before use):
- CAN-SPAM requirements for commercial email (sender address, postal address, opt-out, no false headers). The US Federal Trade Commission publishes a business guide on this.
- GDPR rules for EU prospects.
- Current prices for Bark, Clutch, UpCity, Google Local Services Ads and the scraper tools.
- Competitor prices in any niche.
- Affiliate hosting: the host programs' terms and commission rates (section 8a). Not checked here; check each program.
- `docs/PATTERN-LIBRARY.md` (the coordinator's note mentions PR #501) is not in this checkout; `docs/PATTERNS.md` exists and is the file read for patterns.
- The latest release tag is not checked in this file. Read `docs/RELEASES.md` and the tags before step E.
