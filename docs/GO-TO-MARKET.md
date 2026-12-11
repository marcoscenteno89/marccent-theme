# Go-to-market plan

Status: **draft for Marcos's decisions** (section 10). Docs only: no site, code, rule or issue changed by this file.
Written 2026-12-11. Sources: the business plan and the low-budget marketing plan (both Claude Docs, dated 2026-11-09),
PRODUCT-LINE.md, SITES.md, the roles in `docs/roles/`, and the sources in section 11.

## 0. Read this first

- **Nothing is sold on a live Marccent site yet.** PRODUCT-LINE.md stage 7 says "none live yet", and every site is
  frozen until 1.0.0 is released (PRODUCT-LINE.md 3.5). Both plans assume a site is live in weeks 1 to 2. That is
  not allowed under the freeze unless Marcos changes the rule (decision D1).
- **The 1.0 gate does not include the four WP sites.** PRODUCT-LINE.md 3.1 (decided 2026-11-13): "1.0 is the core,
  not the sites". 1.0.0 needs the theme on its release and the wp adapters on it, plus the wp test site working. The
  older definition ("theme + marccent.com + four WP sites") is superseded. The sites come after 1.0.0.
- **Two numbers in the plans contradict each other.** Monthly cash budget: $20 (marketing plan) vs $100 to $200 (business
  plan) vs "under $100" (marketing plan goal). Migration fee: $500 (marketing plan) vs $1,500 to $3,500 build (business
  plan). Decisions D4 and D3.
- **The revenue table in the business plan does not follow from its own assumption.** Its "Builds that year" column is
  $12,000 for 10 clients, $40,000 for 30 and $40,000 for 50. At $2,000 per build, 10 clients is not $12,000, and 30 and
  50 clients cannot both give the same build count. Recompute it with an explicit "new builds per year" input (section 3).
- **The case studies need public sites.** The family sites (rc-imp, rimrock, cr-landscape) have only `.localhost`
  addresses (SITES.md). A before-and-after PageSpeed score needs a public URL. Until one is public, there are no case studies.
- **The 90-day clock is stale.** The marketing plan's goal is "by early February 2027", counted from 2026-11-09. Section 7
  restarts the clock from the day Marcos says go.
- **The outreach itself is not frozen.** Finding prospects, sending speed reports and talking to owners does not change
  a site or the core. Only the site build and the site's live address are frozen.

## 1. What is sold

| # | Offer | What the client gets | Status today |
|---|---|---|---|
| 1 | **Care plan** (hosting included) | Hosting, SSL, backups, WordPress and plugin updates, uptime checks, a monthly edit allowance, form entries kept | Sellable only once a site is live on 1.0.0 |
| 2 | **Site migration / build** (setup fee) | A site from the template and an industry kit, their content, launch. Always with a 12-month care plan | Sellable after 1.0.0 |
| 3 | **Add-ons** (hourly or fixed) | Extra pages, local SEO set-up, Google Business Profile, a kit section | After 1.0.0 |
| later | **The system for other builders** | Theme, plugins and kits for freelancers and agencies | Not before 10 to 20 client sites run for 6+ months (business plan gate) |

Rules that go with the offer (business plan, kept here):
- Never sell hosting alone. Hosting exists only inside a care plan.
- Do not host email. Point clients to Google Workspace or Microsoft 365.
- Clients rent the stack. On leaving the plan they get a site export. Put this in the contract now.
- One stack only: WordPress with Marccent's plugins. Django and Next stay internal until someone pays for them.

## 2. Customers and positioning

**Sentence to use everywhere** (marketing plan): "I move your slow, outdated site to a fast new one for a low setup
fee, then keep it fast, safe and updated every month."

**Who first.** One niche first, not two. One niche gives one kit, one set of case studies and one message. The
marketing plan suggests landscaping and trades because the family sites are of that kind. Marcos confirms the niche (D2).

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

**Not verified:** how much these buyers pay today for a site in each niche. The plans say "check two or three local
competitors before you publish" (business plan). Nobody has done it yet.

## 3. Pricing (hypotheses, not decided)

Hypotheses from the business plan, US small-business ranges from general knowledge, not researched:

| Line | Hypothesis | Check before publishing |
|---|---|---|
| Care plan | $79 to $199 a month in 2 or 3 tiers; $129 is the middle example | Two or three local competitors; the support hours per client (section 7) |
| Site build | $1,500 to $3,500 one time, or lower with a 12-month plan | The hours the three family migrations actually take |
| Migration | Marketing plan: $500 fixed or tiers by page count, plus $500 to $1,500 for the work the AI does not do | Same as above (D3) |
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
| Cold email | Low | US: CAN-SPAM rules apply (section 11). Use a real sender address, a postal address and a working opt-out. Non-US prospects: local rules (GDPR for EU contacts) | Needs Marcos's check (D8) |
| Ad-marketer partners | 10% to 20% of care plan | The marketer needs fast pages and conversion tracking that holds. Tracking tags exist (Consent Mode v2 and GTM in marccent-wp). UTM and click-ID capture with each form entry does not, and is an after-1.0 item | Partners can be found now; white-label pages wait for after-1.0 items |
| Google Business Profile, Bing Places, Clutch, UpCity, Bark | Free listings; some paid lead products | Bark and Clutch terms not verified here. Google Local Services Ads has category and verification rules, not verified here | Free listings now; paid ones only after the site converts |
| LinkedIn and Facebook posts | Free | Marketing plan: one post a week, English and Spanish | After the first case study |

## 5. Launch sequence, tied to the 1.0.0 unfreeze

Today's state (PRODUCT-LINE.md, "The order", 2026-11-10): step 1 (theme gate: `npm test` passes, every theme line ticked,
release tagged) and step 2 (wp gate: `npm run status`, `npm run conformance`, kitchen sink shows every component) are
not both passed. Step 3 is the 1.0.0 release.

| Step | What happens | Who can start it | Gate |
|---|---|---|---|
| A. Now (freeze on) | Decisions D1 to D8; pricing check; contract and invoice template; PayPal subscription check; prospect lists; speed-report template (PageSpeed Insights, no Marccent site) | Marcos, with Hub docs | Decisions written in section 10 |
| B. Freeze on | Outreach: 10 reports a week; referrals; partner search; listings that point at a contact page or booking link that is not a Marccent site | Marcos | None: this is not a site or a feature |
| C. Theme and wp gates pass | Theme 1.0.0 tag; Blocks, Content and marccent-wp on it; kitchen sink checked | Agent queue (Code) and Chrome (checks) | PRODUCT-LINE.md "The order" steps 1 and 2 |
| D. 1.0.0 released | The freeze ends. Sites are built or brought up to 1.0 once (3.1) | Devops (release); Developer (site) | Release tagged (docs/RELEASES.md) |
| E. marccent-web live | The business site: offer, plan prices, portfolio, contact form, booking link. Hosting decided first (devops, section 0 of devops.md) | Developer, SEO, Devops; Chrome checks the live pages | Devops checklist in `docs/roles/devops.md` |
| F. First non-family client | Sign on the care plan, first build, first case study | Marcos | Contract and invoice ready (step A) |
| G. Family sites public | rc-imp, rimrock and cr-landscape go live (or stay private), so their before-and-after scores can be published | Devops, with the owners' OK | Each site's devops checklist |

**Where this differs from the plans.** The business plan says to "sign clients on what exists today". Under the rules
that is not possible for a Marccent site: nothing is live and the sites are frozen. What can be sold before step D is
the audit and the proposal. Marcos chooses whether a client may sign before step E (D1).

## 6. Content and SEO

- **SEO plugin: Rank Math**, not Yoast (Marcos, 2026-12-01; `docs/roles/seo.md` section 5). Title 60 characters, meta
  description 160 characters (Marcos's decision, `docs/roles/seo.md` section 2.3 and 2.4). The seo.md role documents
  Yoast's names as the model; the plugin in use is Rank Math.
- **Pages on marccent-web** (first build, after 1.0.0): home (offer and call to action), prices, one page per niche,
  portfolio (case studies), speed audit (lead page for the report), contact and booking, a Spanish page later if the
  owner can write it well.
- **Local data**: one name, address and phone number, the same on every profile and on the site (`docs/roles/marketing.md`).
- **Case studies**: one page per client, with the before-and-after PageSpeed score, mobile screenshots and a testimonial.
  Only with the client's written permission (Marcos decides the permission wording, D9).
- **Titles and descriptions**: each page has a unique title and description (seo.md checklist).
- **Language**: English first. Spanish later; keep both on the same URL structure (`/es/`).

## 7. Metrics and the 30/60/90 plan

Day 0 is the day Marcos says go on this plan. Dates are set from day 0, not from 2026-11-09.

**Weekly numbers** (one sheet, five rows, from the marketing plan): reports sent, replies, calls booked, proposals sent,
clients signed.

**Targets (hypotheses to test, from the marketing plan):** 100 reports, 10 replies, 5 calls and 2 clients in the first 90 days.

**Business number:** support hours per client per month, against the edit allowance in the plan. If it goes over, raise
the price or tighten the plan (business plan).

| Window | Goal | Done when |
|---|---|---|
| Days 0 to 30 | Decisions D1 to D9 made; pricing and contract checked; prospect list of 30 per niche; speed-report template; 10 reports a week started; referral asks sent to family-site owners | Decisions written in section 10; weekly sheet has four weeks of numbers |
| Days 31 to 60 | 10 reports a week; first replies; calls booked; 2 ad-marketer conversations; listings live; theme gate and wp gate passed (step C) | Step C passed; 20 or more replies logged |
| Days 61 to 90 | 1.0.0 released (step D); marccent-web live (step E) if D1 allows it earlier; first proposal to a non-family client | Hosting decided; first proposal sent; the weekly sheet shows which niche gets replies |

If there are no replies after 30 days in a niche, drop it and try the next one.

## 8. Risks

1. **Building instead of selling.** The marketing plan names this risk. Outreach does not need a site, so start it now.
2. **Selling on a stack that is not released.** A client signed on 1.0-rc work means fixes land on a live client. Sign only after step D, or after Marcos's decision D1.
3. **Support load eats the margin.** Track support hours from the first client, from day one.
4. **Price competition from global builders** once the offer goes global. Sell a niche and an outcome, not a price.
5. **Mock-ups count as site work.** Mock-ups of a prospect's homepage built on Marccent are a site under the freeze. Until 1.0.0 they must be made another way (D6).
6. **Claims.** A speed report must say what it measured. "Your site is slow" is a claim; the score and the date are the evidence.
7. **Family sites are not public.** No case study until one is public (section 0).
8. **Cold-email compliance** in the US and the EU (section 11).
9. **Payments.** PayPal subscriptions for the care plan are not verified for Marcos's account (section 11).
10. **A one-person business.** Hosting, support and sales all sit with one person. Hosting decision (D5) and a support-time limit (section 7) reduce it.

## 9. Task list, by who does it

"Give to:" names who does each task. Hub writes docs and issues; the agent queue (Code agents) changes code; Chrome checks
the browser; Marcos does everything that needs his accounts, money, customers or a decision.

| # | Task | Give to | When |
|---|---|---|---|
| 1 | Decide D1 to D9 (section 10) | Marcos | Day 0 |
| 2 | Check PayPal Business subscriptions work for the care plan (tiers, cancellation, invoices) | Marcos | Day 0 to 7 |
| 3 | Contract and invoice templates, with an accountant's check on tax for foreign clients | Marcos | Day 0 to 30 |
| 4 | Choose the niche list and build 30 prospects per niche (Maps scraper, scoring sheet) | Marcos | Day 0 to 14 |
| 5 | Speed-report and mock-up template that does not use a Marccent site (until D6 is decided) | Marcos (tool choice) | Day 0 to 14 |
| 6 | Send 10 speed reports a week; log the weekly sheet | Marcos | From day 7 |
| 7 | Ask family-site owners for testimonials and 2 referrals each | Marcos | Day 0 to 14 |
| 8 | Ask whether each family site may go public, and when (for case studies) | Marcos, then Devops | Day 0 to 30 |
| 9 | Write `docs/roles/marketing.md` in full (the stub has no procedure) | Hub (docs PR) | After D1 to D9 |
| 10 | Write the after-1.0 issues for ad-click capture on forms, conversion event on submit, per-page tracking codes and A/B tests. Label `after 1.0` and the `project:` label of the repo that owns each | Hub (issues), only after Marcos says go | After Marcos says go |
| 11 | Theme gate and wp gate (step C) | Code in marccent-theme, marccent-blocks, marccent-wp; Chrome for the browser checks | Already the queue's work (PRIORITY.md) |
| 12 | Hosting decision (the devops open decision) | Marcos | Day 0 to 30 |
| 13 | Release 1.0.0 (step D) | Devops (Hub gate and release) | When step C passes |
| 14 | Build marccent-web to 1.0 (step E) | Code in marccent-wp (or the site's own repo), with the Developer and SEO role docs | After step D |
| 15 | Check marccent-web's live pages: forms, booking link, speed, Rank Math titles | Chrome | After step E |
| 16 | Revise section 3's revenue table with an explicit "builds per year" input | Hub (docs PR) | Day 0 to 7 |
| 17 | Re-check the facts in section 11 before the first public page | Hub (docs PR) | Before step E |

Nothing in this list asks the freeze to end early. Items 10 and 14 need Marcos's word first.

## 10. Decisions for Marcos

Each decision has a recommendation and the reason. Each is either a rule (it changes PRODUCT-LINE.md, AGENTS.md or
WORKING.md, and needs a written OK and a Decisions line) or a one-off.

- **D1. Sell before 1.0.0?** Options: (a) no: outreach, audits and proposals now; a client signs after step D and marccent-web
  is live. (b) yes: a freeze exception for marccent-web only, built now on the rc stack. **Recommendation: (a).** It is one
  rule-free path: no site is built on an unreleased stack, and nothing is rebuilt at 1.0. **Rule: yes** if (b).
- **D2. First niche.** Options: landscaping (cr-landscape is the closest proof); a trade; the niche of rimrock or rc-imp.
  **Recommendation: one niche only, landscaping, unless rimrock or rc-imp is a better fit.** One niche gives one kit and one
  set of case studies. **One-off.**
- **D3. Migration and build price.** Options: one fixed number ($500 from the marketing plan, or $1,500 from the business
  plan's low end); page-count tiers. **Recommendation: no price until the three family migrations are timed.** Then set a
  fixed fee plus a 12-month plan. **One-off.**
- **D4. Monthly cash budget before the first client.** Options: $20 (marketing plan); $100 (marketing plan's cap);
  $100 to $200 (business plan's fixed costs). **Recommendation: $100 a month cap, which covers the domain, business email,
  flyers and listings; no paid ads before the first case study.** **One-off.**
- **D5. Hosting.** Options: one small VPS running the `wp` stack (the business plan's cost $20 to $40 for one site);
  managed WordPress hosting. **Recommendation: managed hosting until about 10 sites.** One person runs every site, and
  the fewer servers to patch and back up, the less support time. The care plan price must cover the hosting cost either way.
  **Rule-free, devops decision.**
- **D6. Mock-ups before 1.0.0.** Options: (a) mock-ups built with Marccent (a site, frozen); (b) mock-ups made with a
  general design tool from screenshots of the prospect's site. **Recommendation: (b) until 1.0.0.** **One-off, but
  (a) would need a rule exception.**
- **D7. Speed reports per week.** The business plan says 20 a week; the marketing plan says 10 a week in its channels table
  and schedule. **Recommendation: 10 a week**, which matches the 100-reports target over 10 weeks. **One-off.**
- **D8. Cold-email compliance check.** Recommendation: a one-hour check with an accountant or lawyer on CAN-SPAM and,
  before any EU prospect, GDPR, and a standard opt-out line. **One-off.**
- **D9. Case-study and testimonial wording.** Options: an agreement per client, with the scores and photos they allow.
  **Recommendation: a one-page permission form per client, signed before anything is published.** The marketing stub says
  Marcos decides this. **One-off.**

Also open from the older plans (not new): the migration offer as headline (business plan, yes), tiers and prices, and
whether the business plan's "Rank Math Pro on client sites" cost is included in the budget (it is listed in section 7 of the
business plan; check the price).

## 11. Sources and what is not verified

Opened or checked:
- docs/PRODUCT-LINE.md sections 1, 3, 4 and "The order" (1.0 gate, freeze, stage 7).
- docs/SITES.md (site statuses, addresses).
- docs/roles/seo.md (Rank Math decision; title 60 and description 160), docs/roles/devops.md (hosting is Marcos's open decision),
  docs/roles/marketing.md (stub).
- docs/PRIORITY.md (queue order, updated 2026-12-04).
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
- `docs/PATTERN-LIBRARY.md` (the coordinator's note mentions PR #501) is not in this checkout; `docs/PATTERNS.md` exists and is the file read for patterns.
- Current 1.0.0 release state: the latest tag is not checked in this file. Read `docs/RELEASES.md` and the tags before step C.
</content>
