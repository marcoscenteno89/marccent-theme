# Business overview: every component the business needs, and what is still missing

Status: living tracker (docs only). Created 2026-12-27 at Marcos's request ("make a document that tracks it... a clear picture of what I am still missing"). Checked against marccent-theme master at 0537f9c and the latest tag v1.0.0-rc.29 (2026-12-27).

**Summary.** This file lists every piece the business needs to sell and run sites, not the theme's UI components. Each row says what the piece is, why the business needs it, its status, who owns it, which doc or issue covers it, and the next step. Section 3 is the short list of what is still missing, ordered by what blocks the first paid work. Section 4 lists the open decisions for Marcos. Section 5 lists the facts in the docs that contradict each other.

**Rules for this file:**
- Update a row in the same PR that changes its status. Each row must name the source it was checked against.
- A row says "decided" only when the decision is written in its source doc. A decision recorded in one place and contradicted in another is marked **conflict** (section 5).
- Never write a price, a password, a token, an account number or a personal detail in this file. Use `[VALUE: Marcos to decide]` where a number is not decided.
- Decisions are not asked of Marcos in prose. Hub raises each open item in section 4 as a decision card.
- Location: this file is in `marccent-theme/docs/` because the company-docs move is paused (`COMPANY-DOCS-PLAN.md`, Marcos, 2026-12-09). When the move resumes, copy it to `marccent-company/docs/`. Note: `marccent-company/docs/` already holds a copy of the other docs (its commit 9b901a8), so the two copies must be kept in step until the move is finished.

**Status words:** `done` (in the repo and checked), `documented` (written as a procedure, not yet run), `partial` (some of it exists), `missing` (no doc or tool yet), `decision pending` (Marcos must choose), `conflict` (two sources disagree), `later` (after the 1.0 release, or after the first clients).

**Owner words:** `Marcos` (his accounts, money, customers, decisions), `Code in <repo>` (the agent queue changes code), `thread` (a docs or issue thread writes docs and issues; it never changes code), `Chrome` (browser checks only).

---

## 1. Components by area

### 1.1 Product: the software

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Marccent theme (`marccent-theme`) | The shared core: components, tokens, settings, checks | The product everything else is built from | partial. Latest tag v1.0.0-rc.29; **1.0.0 is not released**. The freeze text is gone from `PRODUCT-LINE.md`; the sites go active on Day 1 (January 10, 2027, provisional), and site work is built on the newest release tag | Code in marccent-theme; Marcos cuts tags | `docs/PRODUCT-LINE.md`, `docs/RELEASES.md`, decision D-015 (React out before 1.0) | Finish the React-removal tasks (138 to 154, `docs/tasks/marccent-theme/`), pass the theme gate in `PRODUCT-LINE.md` "The order", then Marcos tags the release that site work uses. Day 1 is a date, January 10, 2027, not this tag (`PRODUCT-LINE.md` Rulings, 2026-12-23) |
| Marccent Blocks (`marccent-blocks`, WordPress plugin) | Blocks for the block editor, built on the theme | Used on every WordPress site | partial. Pin bump and fixes parked until theme 1.0 (`docs/todo/marccent-blocks.md`) | Code in marccent-blocks | `docs/todo/marccent-blocks.md`; decision 3 of 2026-12-14 | After 1.0.0: pin the 1.0.0 tag, then the parked fixes |
| Marccent Content (`marccent-content`) | Content and admin data for WordPress | Used on every WordPress site | partial. PHP lint runs 8.0 and 8.3; the promise is 8.1 to 8.3 | Code in marccent-content | issue #10 in marccent-content (open, blocked by core 1.0) | Matrix change in issue #10 after 1.0 |
| marccent-wp (WordPress theme and adapter) | The WordPress side of the theme, with Rank Math and Consent Mode v2 tags (per `docs/GO-TO-MARKET.md` section 4; not checked here) | The site a client sees | partial. The `wp.localhost` test site is the check | Code in marccent-wp | `docs/SITES.md`, `docs/adapters/wordpress.md` | After 1.0.0: step C of the go-to-market plan |
| Marccent Patterns (`marccent-patterns`) | Ready-made page sections (for example the Orbit clock pattern) | Speeds up building a client site | partial | Code in marccent-patterns | `docs/PATTERN-LIBRARY.md`; collage is issue #24, blocked by patterns PR #21 | Keep to the pattern library plan. No new pattern is needed for the first sale |
| Marccent Kits (`marccent-kits`) | Bundles a site imports to become a kind of site | A kit is the "industry template" for a client | partial. Local business kit is `building`; nine kits are `Wanted` | Code in marccent-kits | `docs/KITS.md` | Finish Local business (import check, issue #414 in marccent-theme, `agent-skip`, needs a manual run) |
| Site template (rules for every site) | The rules every site follows | A repeatable build | done (moved to `docs/site-template/`, task 023) | thread | `docs/site-template/README.md` | None now |
| Django site (`django-marccent`) | An inactive stack | Not needed for the first revenue | inactive | none | `docs/SITES.md`, `docs/PRODUCT-LINE.md` 3.5 | None (Marcos must ask to make it active) |
| marccent.com (Next app) | Design-system home; the Next app | Not needed for the first revenue | inactive | none | `docs/SITES.md` | None now; later, as the design-system home |
| Support matrix (what Marccent promises: Node, WordPress, PHP, browsers) | Written promise of supported versions | A client and a buyer need to know what runs | partial. Marcos accepted all eight answers on 2026-12-11; the code work is open | Code in marccent-theme (issues #744 Firefox/WebKit, #745 Node engines); Code in marccent-content (issue #10, PHP) | `docs/SUPPORT-MATRIX.md` | Make the matrix true: #744, #745, #10. Until then, no page may state the support |
| Licences for resale (kits, theme) | Licence files and notices that must travel with the files | Needed before any kit or template is sold or given to another builder | **missing**. `docs/RESALE-LICENSES.md` (2026-12-24): `dist/` has no LICENSE or NOTICE file; the OFL font, Font Awesome CC-BY and LGPL p5 notices must ship; images have no source | Code in marccent-theme (ship the notices in the build) | `docs/RESALE-LICENSES.md` sections "Verdict" and 7 | Not needed for the first client. Needed before the "system for other builders" line (`docs/GO-TO-MARKET.md` section 1). No issue yet: see section 3, item 9 |

### 1.2 Delivery and hosting

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Host for live WordPress sites | The server or managed plan the sites run on | Every care plan includes hosting | **conflict** and **decision pending** (section 5, C1) | Marcos | `docs/plans/hosting-options.md` section 7; `docs/devops/server-setup-and-new-site.md`; `docs/GO-TO-MARKET.md` D5 | Marcos chooses one host (section 4, decision 1) |
| Server build (Kamatera VPS, `wp` Docker stack, Caddy, MariaDB) | The design for one shared server with one container per site | Cheapest per site if the host is the VPS | documented, not built. No record that the server setup was run | Marcos (account); devops role | `docs/devops/server-setup-and-new-site.md`, `docs/devops/hosting-and-site-move.md` | Only after decision 1. If decision 1 picks managed hosting, this design is not used |
| Cloudflare (DNS, SSL Full strict, WAF, cache rules, Turnstile, Web Analytics, R2, Email Routing) | The front door for every domain | DNS, certificates, spam check, backup storage | documented, not confirmed set up. The account and billing are Marcos's | Marcos | `docs/devops/cloudflare.md` | Marcos confirms the account exists; then the per-domain checklist (section 14 of that file) |
| Media storage on R2 with a return-to-local script | Images stored in R2; a script moves them back before a site leaves | Lets the server stay small | decided in direction (`docs/DECISIONS-OPEN.md` D-022, 2026-12-10). The R2 bucket and the return script are not built | Marcos (account); Code in tools repo (script) | `docs/devops/hosting-and-site-move.md` section 6 | Build the script after decision 1 |
| Nightly backups, off the server | Database and `wp-content` copied to a second place each night | A client's site must be recoverable | **missing**. Storage not chosen (`docs/roles/TOOLS.md`: "Not chosen (Marcos)") | Marcos (storage); devops | `docs/roles/devops.md` section 7 | Marcos chooses the storage (decision 1). Then devops sets the nightly job |
| Restore test | A monthly copy restored to a test place and checked | A backup that is not restored is not a backup (`docs/roles/devops.md` section 7) | **missing**. Required before launch; never run | devops | `docs/roles/devops.md` section 7 | Run once the first backup exists |
| Uptime monitor | A check that the home page answers every minute | A client's site going down unnoticed | **missing**. Not chosen (TOOLS.md) | Marcos (tool choice) | `docs/roles/devops.md` section 9 | Marcos chooses a tool |
| Domain registration for marccent-web.com | The business's own domain | The offer site needs an address | **unverified**. No record in the repos that the domain is owned | Marcos | `docs/GO-TO-MARKET.md` section 5, step E | Marcos confirms the owner and the registrar. Registrar login is never written in a repo |
| Site export / move package | A standard WordPress package a client takes when they leave | A promise in the contract (exit clause) | documented (`docs/devops/hosting-and-site-move.md` sections 6 and 7); not built; the acceptance test (section 10) never run | Code in tools repo; devops | same file | Build after the host decision; run the acceptance test before the first real move |
| Business email for the owner (contact address) | A mailbox for the business | Client contact; the sales address on the offer site | **decision pending**. Not chosen. The rule is: Marccent does not host email; clients use their own provider (`GO-TO-MARKET.md` section 1) | Marcos | `docs/GO-TO-MARKET.md` section 1 | Marcos chooses a provider (decision 6) |
| Transactional email for form entries | Sends form notifications from the site | Forms on every site | **decision pending**. Mail provider not chosen (TOOLS.md) | Marcos (choice); devops (set-up) | `docs/roles/devops.md` section 6 | Marcos chooses a provider (decision 6) |
| Form spam check (Turnstile) | A check on each form | Stops spam entries | planned (TOOLS.md) | Code in marccent-wp | `docs/roles/TOOLS.md` | After 1.0 |

### 1.3 Sales and marketing

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Go-to-market plan | The plan for who is sold to, and how | Without it there is no order of work | partial. Decisions D3 and D5 to D9 are open (section 4) | Marcos; thread writes it | `docs/GO-TO-MARKET.md`; issue #804 (closed) | Marcos decides the open items |
| Offer and one-line pitch | What is sold: care plan, build, add-ons, audits | The sentence every outreach uses | done as text (`GO-TO-MARKET.md` sections 1 and 2) | Marcos | `docs/GO-TO-MARKET.md` section 1 | Marcos approves the wording before first use |
| Two sales tracks (local and remote) | Separate strategies for in-person and remote clients | Each track needs its own lists and channels | done as a decision (D2, 2026-12-13). Its lists are not built | Marcos | `docs/GO-TO-MARKET.md` section 2; `docs/roles/marketing.md` section 5 | Build the lists (section 3, item 4) |
| Prospect lists (30 per track) | A scored list of businesses to contact | Outreach cannot start without it | **missing** | Marcos | `docs/GO-TO-MARKET.md` section 9, item 4 | Marcos builds the lists with a map or scraper tool he chooses |
| Free speed report and mock-up | A PageSpeed report and a mock-up sent to a prospect | The hook for every first contact | documented (`docs/roles/marketing.md` section 8); template **missing**; mock-up tool open (D6) | Marcos (tool); thread (template) | `docs/roles/marketing.md` section 8 | Marcos decides D6 and makes one template per track |
| Outreach scripts | Email and call scripts per track | First contact | documented (`docs/roles/marketing.md` section 9) | thread | same | Marcos checks against D8 before use |
| Cold-email compliance check (CAN-SPAM, GDPR) | The legal rules for sending cold email | Avoids a legal problem on the first send | **decision pending** (D8). Rules are not verified in the repo | Marcos (lawyer or accountant) | `docs/GO-TO-MARKET.md` section 11 | One-hour check with a professional before the first cold email |
| Referral and partner program | Referral fees for partners and clients | Second source of leads | documented text (`docs/roles/marketing.md` section 10); terms **decision pending** (10% to 20%) | Marcos | same | Marcos sets the terms in writing |
| Case studies with permission | Before-and-after results shown publicly | Proof for the next client | **missing**. The three family sites run only on `.localhost` (`docs/SITES.md`), so no public score is possible. Permission form (D9) not written | Marcos (permission and public URL); devops (go public) | `docs/GO-TO-MARKET.md` sections 6 and 10 | Marcos asks the family-site owners (task 7 in `GO-TO-MARKET.md`) |
| Listings (Google Business Profile, Bing Places, Clutch, UpCity, Bark) | Free or paid directory entries | Local and B2B leads | **missing**. Google Business Profile "not in use yet" (TOOLS.md) | Marcos | `docs/roles/marketing.md` section 12 | Marcos creates the profiles once marccent-web is live |
| Offer site (marccent-web) | The business's own WordPress site with the offer, prices, portfolio and contact form | Where a prospect checks the business | **missing**. `SITES.md` lists it as `inactive` at `marccent-web.localhost` with no content folder | Code in marccent-wp (build); Chrome (checks) | `docs/GO-TO-MARKET.md` section 5, step E | Build from Day 1 on the newest release tag (Day 1 to 30) |
| Spanish page for the remote track | A Spanish version of the offer page | Reach for Spanish-speaking owners | **missing**. Decided: weeks 7 to 12 from Day 1 (D-020) | Marcos (text, reviewed); Code in marccent-wp (page) | `docs/GO-TO-MARKET.md` section 9, item 18 | After marccent-web is live |
| Social posts (LinkedIn, Facebook) | One post a week | Awareness | documented (`docs/roles/marketing.md` section 6) | Marcos | same | Start after the first case study |
| Paid ads | Paid reach | Only after the site turns a visitor into a call | later | Marcos | `docs/GO-TO-MARKET.md` section 4 | Not before the offer site converts |
| CRM or lead record | A record of each lead and its stage | Tracks outreach to sale | **decision pending**. Not chosen (TOOLS.md) | Marcos | `docs/roles/marketing.md` section 13 | Marcos chooses a tool (decision 7) |
| Measurement (leads per source) | Which channel brought each lead | Decides where to spend | documented (`docs/roles/marketing.md` section 13) | thread | same | Needs the CRM and the conversion tracking below |
| Conversion tracking on forms (UTM, click IDs, conversion event) | Records where each form entry came from | Needed by ad-marketer partners | **later**. After-1.0 items; issues not filed yet (`GO-TO-MARKET.md` section 9, item 10: "only after Marcos says go") | Code in marccent-wp and marccent-theme | `docs/GO-TO-MARKET.md` section 4 | Marcos says go; then the thread files the issues |

### 1.4 Offer and pricing

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Price sheet | Every price the business charges | No client can be quoted or billed without it | **missing**. No price decided (`docs/todo/business-manager.md`; `docs/roles/business-admin.md` section 4 has only `[VALUE: Marcos to decide]`) | Marcos | `docs/roles/business-admin.md` sections 3 and 4; D3 | Marcos decides each price (section 4, decision 2) |
| Care-plan tiers and what each includes | 2 or 3 monthly tiers with edit minutes | The recurring revenue | partial. Included and excluded items written (`business-admin.md` section 6); tier prices and minutes are placeholders | Marcos | same | Decision 2 |
| Migration and build fee | One-time fee for a new or moved site | The first payment | **missing** (D3). Two plans disagree: $500 (marketing plan) vs $1,500 to $3,500 (business plan) | Marcos | `docs/GO-TO-MARKET.md` section 3 | Decision 2. The plan recommends timing the three family migrations before setting the fee |
| Add-on rate | Per hour or fixed packages | Work beyond the plan | partial (range only, in the business plan) | Marcos | `business-admin.md` section 4 | Decision 2 |
| Revenue model | What the business earns per year, from a stated number of builds | Shows whether the plan pays | **conflict** (section 5, C4). The business plan table does not follow from its own inputs | thread | `docs/GO-TO-MARKET.md` section 0 and section 3 | Rebuild with an explicit "new builds per year" input (section 3, item 8 below) |
| Cost per site | The real cost of hosting and tools for one site | The price must cover it | partial. Numbers conflict (section 5, C1) | Marcos; devops | `docs/plans/hosting-options.md` section 4; todo `business-manager.md` | After decision 1 |

### 1.5 Contracts and legal

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Client contract (one template) | Parties, scope, price, care plan, exit and 15 clauses | No client starts without it | **partial**. Clauses are listed (`business-admin.md` section 5); the contract text itself does not exist; many clauses say CONFIRM | Marcos; a lawyer | `docs/roles/business-admin.md` section 5 | Write the template from section 5, then a lawyer checks it (section 3, item 5) |
| Data processing addendum (EU and UK clients) | A privacy agreement | Needed before any EU or UK client's data is processed | **missing** | Marcos; a lawyer | `business-admin.md` section 5 item 14 | Before the first EU or UK client |
| Terms for kits and theme (GPL) | What the client may and may not do with the plugin and theme | The client gets the site, not the plugin code | partial (clause 8 says CONFIRM) | Marcos; a lawyer | `business-admin.md` section 5 item 8; `docs/RESALE-LICENSES.md` | Lawyer check; the licence notices item (section 1.1) |
| Form-entry retention period | How long form entries are kept | A clause in the contract | `[VALUE: Marcos to decide]` | Marcos | `business-admin.md` section 5 item 9 | Decision 2 |
| Governing law and dispute place | Which law applies | Contract clause | `[VALUE: Marcos to decide]`; CONFIRM with a lawyer | Marcos; a lawyer | `business-admin.md` section 5 item 13 | Lawyer check |
| Liability limit and insurance | The cap on liability and the cover | Protects the business | **missing**. Check not done | Marcos; insurance broker | `business-admin.md` section 11 | Broker check |

### 1.6 Payments and invoicing

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Payment processor (PayPal Business) | Takes the first payment and the monthly plan | Money in | partial. The business plan says the owner already uses PayPal Business; **recurring care-plan subscriptions are not verified** (`business-admin.md` section 9) | Marcos | `docs/roles/business-admin.md` section 9 | Marcos checks recurring subscriptions per tier, then records the answer in the client record (section 3, item 3) |
| Card payments for remote clients | Card payment with autopay in USD | Remote track | partial, same processor. Not verified | Marcos | `business-admin.md` section 9.1 | Same check as above |
| Invoice template with numbering | Sequential invoice numbers, never reused, with the required fields | Required for records and tax | **missing** (the required fields are listed in `business-admin.md` section 9; no template) | thread (template); Marcos (approval) | `business-admin.md` section 9 | Draft a template in the docs; Marcos approves it |
| Currency policy | USD for every client until Marcos says otherwise | Pricing and billing | documented as default (`business-admin.md` section 9) | Marcos | same | Marcos confirms |
| Tax (sales tax or VAT, foreign clients, estimated payments) | What tax applies and when it is paid | Legal requirement | **missing**. Every item is CONFIRM | Marcos; an accountant | `business-admin.md` section 10 | Accountant check before the first client outside the country |
| Separate business bank account and card | Keeps client money apart from personal money | Records and tax | **missing** (checklist only, `business-admin.md` section 10) | Marcos | same | Marcos opens or confirms the account |

### 1.7 Customer support

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Response targets | 1 business day for a down site; 2 days for a small edit; quote for new features | Sets what the client may expect | proposal (`business-admin.md` section 7); **decision pending** | Marcos | same | Decision 3 |
| Edit allowance per month | Minutes of edits in the care plan | Limits the work per client | `[VALUE: Marcos to decide]` (business plan: 30 to 60 minutes) | Marcos | `business-admin.md` section 6 | Decision 2 |
| Support channel (email or form) | Where a client writes | The first contact after a sale | **missing**. No channel named | Marcos | `business-admin.md` section 8 step 7 | Decision 6 (mail provider) covers the address |
| Support log | Minutes used and the issue, per client | Monthly check against the allowance | documented (`business-admin.md` section 12); not set up | Marcos | same | Set up with the first client |

### 1.8 Onboarding and offboarding

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Onboarding steps | Seven steps from contract to welcome | Every client starts the same way | documented (`business-admin.md` section 8) | Marcos; thread | same | Run at the first client |
| Client record | One private record per client, with the fields listed | Records and tax | fields documented; **place to keep it not chosen**. Must be private and not in a repo (`business-admin.md` section 12; personal-files rule, D-019) | Marcos | `business-admin.md` sections 8 and 12 | Marcos names the private place (decision 8) |
| Access handover | Client keeps the domain; admin access on least privilege | Avoids lock-in | documented (`business-admin.md` section 8 step 4) | Marcos | same | None now |
| Offboarding and site export | Final invoice, subscription stopped, site export sent | Promised in the exit clause | documented (`business-admin.md` section 13); the export tool is not built | Marcos; devops | `business-admin.md` section 13; `docs/devops/hosting-and-site-move.md` | Build the export tool (section 1.2) |

### 1.9 Site templates and kits (what each client gets)

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Site build process | Intake, phases and a checklist per role for a new site | A repeatable build | documented (`docs/processes/new-site-launch.md`, `site-template-build.md`) | thread | same | Use at the first build |
| Industry kit for the first client | A kit that fits the first niche | A faster, consistent first site | partial. Local business is `building` (`docs/KITS.md`). No first niche is chosen for a kit (D2: no niche) | Code in marccent-kits | `docs/KITS.md` | Finish Local business (issue #414, manual import check) |
| Further kits (Portfolio, CRM, Contractor projects, Restaurant, Events, Team, Product landing, Help center) | Nine more kits | Coverage for more trades | `Wanted` (`docs/KITS.md`) | Code in marccent-kits | `docs/KITS.md` | Not before the first client asks for one |

### 1.10 SEO

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| SEO role and checklist | Titles, descriptions, sitemap, schema, performance | Traffic from search | documented (`docs/roles/seo.md`) | thread | same | Use at the first build |
| SEO plugin: Rank Math | The plugin used on the WordPress sites | The rule is set: Rank Math, not Yoast (2026-12-01) | done as a decision | Marcos | `docs/roles/seo.md` section 5 | None |
| Title length 60 and description 160 | The limits used in checks | A standard | done as a decision (2026-12-01) | Marcos | `docs/roles/seo.md` sections 2.3 and 2.4 | None |
| Yoast wording in the SEO role | The SEO role still uses Yoast's naming and its pixel rule | Keeps the docs true | **conflict**: the decision is Rank Math, the doc still says Yoast (`docs/roles/TOOLS.md` open point 1) | Code in marccent-theme (docs PR); or Marcos | `docs/roles/seo.md` section 5 | Decision 9 |
| Rank Math Pro (CSV redirect import) | Paid add-on for redirects | Moving a client's old URLs | **decision pending**; price to confirm. Issue #276 in marccent-theme (`agent-skip`) | Marcos | `docs/roles/TOOLS.md`; issue #276 | Decision 9 |
| Google Search Console | Verification and sitemap per site | Indexing | documented (`TOOLS.md`); not confirmed set up | Marcos | `docs/roles/TOOLS.md` | Set up per site at launch |

### 1.11 Analytics and consent

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Consent Mode v2 and Google Tag Manager in marccent-wp | Tags that respect the visitor's consent | Legal and measurement | partial (named in `GO-TO-MARKET.md` section 4; not checked in this file) | Code in marccent-wp | `docs/GO-TO-MARKET.md` section 4 | Check on the wp test site |
| Consent-based analytics tool | The analytics product for the sites | Lead source per page | **decision pending**. Not chosen (TOOLS.md). Cloudflare Web Analytics is named in the Cloudflare plan | Marcos | `docs/devops/cloudflare.md` section 10 | Decision 7 |

### 1.12 Accounts and tooling

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| GitHub (repos, issues, pull requests, CI) | Where the code and the work list live | The build | in use | Marcos | `docs/roles/TOOLS.md` | None |
| Claude Code and Claude in Chrome | The agents that change code and run browser checks | The build | in use. Cost "to confirm" (TOOLS.md) | Marcos | `docs/roles/TOOLS.md` | Marcos confirms the plan covers the work |
| Docker, WP-CLI, Playwright, axe, Node | Local tools for the WordPress stack and the checks | The build and the checks | in use (Docker licence "to confirm") | Marcos | `docs/roles/TOOLS.md` | Confirm the Docker Desktop licence |
| Cloudflare account | DNS, SSL, R2, Turnstile | Every domain | documented; account not confirmed | Marcos | `docs/devops/cloudflare.md` | Confirm the account and its billing |
| Registrar account | Holds each domain | Ownership of the client's domain stays with the client | client-owned rule documented; Marccent's own registrar **unverified** | Marcos | `business-admin.md` section 8 step 4 | Confirm the business's own registrar |
| Password manager and two-factor sign-in for the accounts above | Keeps the accounts safe | Account loss stops the business | **missing**. Not in any doc | Marcos | none | Add a row once Marcos names the tool; no password is ever written in a repo or doc |

### 1.13 Finances and cash cap

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Cash cap before the first client | $200 a month maximum before the first client | Limits the risk before revenue | decided (D-020, D4, 2026-12-13). Covers the domain, business email, flyers, listings and any paid test | Marcos | `docs/DECISIONS-OPEN.md` D-020; `docs/GO-TO-MARKET.md` D4 | Build a monthly budget sheet. The plans said $20 and $100 earlier; those are superseded |
| Budget sheet (monthly costs against the cap) | A list of every cost and its month | Shows whether the cap holds | **missing** | Marcos | none | Marcos keeps it; a thread can build the template |
| Known costs | Each recurring cost | The cap and the price both depend on them | partial and **conflicting** (section 5, C1 and C2) | Marcos | `docs/plans/hosting-options.md`, `docs/todo/business-manager.md` | Confirm each price in its vendor's page on the day of purchase |

### 1.14 Roles and people

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Role files (developer, SEO, QA, devops, designer, content writer, marketing, business admin) | One doc per job in the business | A clear procedure per job | done as documents (`docs/roles/`); business-admin and marketing are full | thread | `docs/roles/README.md`; issue #805 (closed) | Keep current |
| Human people beyond Marcos | Staff, contractors, a second person for support or billing | Cover when Marcos is away | **missing**. No second person is named in any doc read for this file | Marcos | none | Marcos decides whether any second person is needed (decision 10) |
| Accountant | Tax, entity, bookkeeping | Tax and entity checks are marked CONFIRM | **missing**. Not engaged | Marcos | `business-admin.md` section 10 | Engage (section 3, item 5) |
| Lawyer | Contract, data addendum, cold-email rules | Several clauses are marked CONFIRM | **missing**. Not engaged | Marcos | `business-admin.md` sections 5 and 14 | Engage (section 3, item 5) |
| Insurance broker | Liability cover | Marked CONFIRM | **missing**. Not engaged | Marcos | `business-admin.md` section 11 | Engage (section 3, item 5) |

### 1.15 Risk and backups

| Component | What it is | Why the business needs it | Status | Owner | Covered by | Next step |
|---|---|---|---|---|---|---|
| Client site backups | See section 1.2 | Recovery | **missing** (off-host storage not chosen; restore never tested) | Marcos; devops | `docs/roles/devops.md` section 7 | Section 1.2 |
| Backups of the business's own records | The client records, contracts and invoices, kept in one private place and backed up monthly | Records | documented (`business-admin.md` section 12); the place is not chosen | Marcos | `business-admin.md` section 12 | Decision 8 |
| Licence risk for resold files | Files shipped without their licence text | A legal claim on a sale | **missing** (`RESALE-LICENSES.md`) | Code in marccent-theme | section 1.1 | Before any kit or template sale |
| Single point of failure | Marcos is the only person in every account, payment and customer step (section 1.14) | Business stops if he is away | **missing** a plan | Marcos | section 1.14 | Decision 10 |

---

## 2. Dependency order (what must exist before what)

1. **Day 1, January 10, 2027** (provisional; only Marcos moves it, `PRODUCT-LINE.md` Rulings, 2026-12-23). Nothing is sent or sold before it, free speed reports included (`GO-TO-MARKET.md` D1 and section 0). Sites go active on this day.
2. **Host decided** (section 1.2, decision 1). Blocks the server build, backups, the offer site and every care plan.
3. **Price sheet and contract values decided** (decisions 2 and 3). Blocks any quote, proposal with a price, and any signature.
4. **Payment and invoice set-up checked** (section 1.6). Blocks the first payment.
5. **Contract checked by a lawyer; entity, tax and insurance checked** (sections 1.5, 1.6, 1.14). Blocks the first signature (and any foreign client, before that client signs).
6. **marccent-web live**, built on the newest release tag from Day 1 (section 1.3). Blocks the sign-on for a care plan (`GO-TO-MARKET.md` step F).
7. **Family sites public and permission forms signed** (section 1.3). Blocks case studies, and so the second wave of sales.

Preparation before Day 1 is not blocked by items 1 to 6: prospect lists, templates and the decisions can be made now. Nothing is sent before Day 1 (`GO-TO-MARKET.md` section 0 and section 5, step A). From Day 1, audits and proposals still cannot quote a price until decision 2 is made, and no care plan is signed before marccent-web is live.

## 3. What you are still missing, ordered by what blocks first revenue

Each line: what is missing, why it blocks, who gives it, and the link. Items with no GitHub issue get one from this PR's follow-up (section 6).

1. **Theme gates and a release tag for site work (step C).** Blocks: the marccent-web build and every paid site. The date does not wait for it: if step C is not done on Day 1, marccent-web is built on the newest release tag, or Marcos moves the date. Give to: Code in marccent-theme (tasks 138 to 154 and the rest of step C, then the gate); Marcos cuts the tag. Link: `docs/RELEASES.md`, `docs/tasks/marccent-theme/`, issue #221 (tracking, from project memory; verify before use).
2. **Host decision.** Blocks: marccent-web, the server, backups, every care plan. Give to: Marcos. Link: issue #1647 (section 6, A); `docs/plans/hosting-options.md` section 7.
3. **Price sheet and care-plan values.** Blocks: any quote, proposal with a price, and any contract. Give to: Marcos. Link: issue #1648 (section 6, B); `docs/roles/business-admin.md` section 4.
4. **Prospect lists (30 per track) and the speed-report template (D6).** Blocks: all outreach, which may not start before Day 1; the lists themselves can be built now. Give to: Marcos (lists and tool choice). Link: `docs/GO-TO-MARKET.md` section 9, items 4 and 5; `docs/roles/marketing.md` section 8.
5. **Contract text, lawyer, entity, tax, insurance and bank account.** Blocks: the first signature and the first payment. Give to: Marcos, with an accountant, a lawyer and an insurance broker. Link: issue #1650 (section 6, D); `docs/roles/business-admin.md` sections 5, 10 and 11.
6. **PayPal recurring subscription check and invoice template.** Blocks: the first care-plan charge. Give to: Marcos (PayPal check); thread (invoice template draft). Link: `docs/roles/business-admin.md` section 9.
7. **Off-host backups and a restore test.** Blocks: the first live site (the devops rule requires a restore test before launch). Give to: Marcos (storage), then devops. Link: `docs/roles/devops.md` section 7; issue #1647 (section 6, A).
8. **Revenue model rebuilt with a "new builds per year" input.** Blocks: a decision on prices (what must each client pay to cover the plan). Give to: thread (docs PR). Link: `docs/GO-TO-MARKET.md` sections 0 and 3.
9. **Licence notices shipped with the files.** Blocks: any kit or template sold or given to another builder (not the first client). Give to: Code in marccent-theme. Link: `docs/RESALE-LICENSES.md`; issue #1651 (section 6, E).
10. **Case studies (family sites public, permission forms).** Blocks: proof for the second wave of sales. Give to: Marcos (owners' OK, form D9); devops (public URL). Link: `docs/GO-TO-MARKET.md` section 9, items 7 and 8.
11. **Cold-email compliance check (D8).** Blocks: cold email on the remote track. Give to: Marcos (one-hour check with a professional). Link: `docs/GO-TO-MARKET.md` section 10.
12. **PHP matrix in marccent-content CI.** Blocks: the promise to say 8.1 to 8.3 is true. Does not block sales directly. Give to: Code in marccent-content. Link: issue #10 in marccent-content (open, blocked by core 1.0). No new issue needed.
13. **Business email and transactional email provider.** Blocks: the sales contact address and every form's notification. Give to: Marcos (choice). Link: issue #1647 (section 6, A) lists it; `docs/roles/TOOLS.md`.
14. **Google Business Profile and listings.** Blocks: local leads. Give to: Marcos, after marccent-web is live. Link: `docs/roles/marketing.md` section 12.
15. **Monthly budget sheet against the $200 cap.** Blocks: nothing, but the cap has no tracking yet. Give to: Marcos. Link: `docs/DECISIONS-OPEN.md` D-020.
16. **Second person or cover plan.** Blocks: nothing today; a risk once clients exist. Give to: Marcos. Link: section 1.14.

## 4. Open decisions for Marcos (Hub raises each as a decision card)

Each decision below has a recommendation from the docs. Hub raises each one as a card with the full explanation. Nothing here is asked in prose.

1. **Host for live WordPress sites.** Options: (a) managed WordPress hosting, one plan for several sites (`hosting-options.md` option B, about $115 a month, recommended there); (b) the Kamatera VPS with the `wp` Docker stack (`devops/server-setup-and-new-site.md`, decided "for now" 2026-12-09); (c) one managed plan per site. Recommendation: (a) until about 10 sites (`GO-TO-MARKET.md` D5). Also decide backup storage (R2 or another provider; section 5, C2). Executes: SITES.md row, devops docs.
2. **Price sheet, care-plan tiers, build fee, add-on rate, edit minutes, form-entry retention.** Options: fixed prices or tiers by page count for the build fee; 2 or 3 care-plan tiers. Recommendation: no price until the three family migrations are timed, then one fixed build fee plus a 12-month plan (`GO-TO-MARKET.md` D3).
3. **Response targets for support.** Options: the proposal in `business-admin.md` section 7 as written, or other targets. Recommendation: the proposal.
4. **Cash cap split.** The $200 cap covers all costs. Options: one line for the domain and email, one for listings and flyers, one for any paid test. Recommendation: one monthly sheet covering all costs (section 3, item 15).
5. **Accountant, lawyer and insurance broker.** Options: engage each now, or only before the first signature. Recommendation: before the first signature, but the entity and tax check before the first payment.
6. **Mail providers.** Options: one provider for the business address and the form notifications, or two. Recommendation: one provider chosen by Marcos; clients use their own mail (`GO-TO-MARKET.md` section 1).
7. **Analytics tool and CRM.** Options: Cloudflare Web Analytics (named in the Cloudflare plan) or another; a spreadsheet CRM or a tool. Recommendation: decide after the first 10 outreach contacts.
8. **Where client records live.** Options: a private folder on Marcos's machine with monthly backup, or a private cloud folder. Recommendation: private folder with a monthly backup, never in a repo (`business-admin.md` section 12).
9. **Yoast wording and Rank Math Pro.** Options: change the SEO role's wording to Rank Math (docs PR); buy Rank Math Pro for CSV redirects (issue #276). Recommendation: change the wording; decide Pro when the first site needs redirects.
10. **Second person or cover plan.** Options: none; a named backup for billing and support; a contractor for devops. Recommendation: none until the first 3 clients, then a named backup.
11. **Mock-up tool (D6).** Options: (a) mock-ups built with Marccent (site work, so it waits for Day 1; a rule exception would be needed before Day 1); (b) a general design tool with screenshots of the prospect's site. Recommendation: (b) until Day 1.
12. **Speed reports per week (D7).** Options: 10 a week per track, or 20 a week. Recommendation: 10 a week per track.
13. **Cold-email check (D8) and permission form (D9).** Recommendation: a one-hour professional check before the first cold email; a one-page permission form per client before anything is published.
14. **Claim language in the PHP promise.** Already accepted (8.1 to 8.3). Only action: the CI change in issue #10. No decision needed.
15. **Confirm the 2026-12-24 ruling: audits and proposals wait for Day 1.** Source quoted: `PRODUCT-LINE.md` Rulings, card "Wait until January 10" (2026-12-24). Not in `DECISIONS-OPEN.md`, and not found by the merge thread. Options: (a) confirm it, and write its row in the register with the card's wording; (b) withdraw it, so free audits and proposals may start before Day 1. Recommendation: (a), because `PRODUCT-LINE.md` already states it as a rule. Give to: Marcos (card). Executes: register row and the GO-TO-MARKET section 0 line.

## 5. Where the docs disagree (conflicts to settle, stated plainly)

- **C1. Host: four answers.** `docs/DECISIONS-OPEN.md` D-022 says "decided" for Kamatera (its wording: "Kamatera starts on the lowest plan"). `devops/server-setup-and-new-site.md` says Kamatera "decided 2026-12-09, 'for now'". `docs/plans/hosting-options.md` section 7 recommends managed multi-site hosting (option B, about $115 a month) and says the VPS is a $24 a month option. `GO-TO-MARKET.md` D5 says the host is **open** and recommends managed hosting until about 10 sites. `docs/roles/TOOLS.md` says hosting is "Not chosen (Marcos)". The todo `docs/todo/business-manager.md` says Kamatera "starts at $4 a month". **Fact:** the register says decided, the tools table and the go-to-market plan say not decided, and the cost of the two options differs by about 25 times. The design in `devops/` only works if Kamatera is chosen; a managed host would replace it. Decision 1 must settle which one, and then the register, TOOLS.md and GO-TO-MARKET D5 must all be updated in the same PR.
- **C2. Backup storage.** D-022 says media goes to R2 (decided). `docs/roles/TOOLS.md` says backup storage is "Not chosen (Marcos)". `devops/hosting-and-site-move.md` says R2 is "Marcos's chosen direction, to confirm". R2 is the media store, not necessarily the backup store, so the docs use one word for two things. Decision 1 settles both.
- **C3. Support matrix PHP range.** Marcos accepted 8.1 to 8.3 on 2026-12-11. The lint job runs 8.0 and 8.3 (`marccent-content` CI, read 2026-12-27). So the promise is not yet true, and one tested version (8.0) is outside the promise. Issue #10 in marccent-content tracks the fix. Until #10 merges, no page may state PHP 8.1 to 8.3.
- **C4. Revenue table.** `docs/GO-TO-MARKET.md` section 0: the business plan's table gives $12,000 for 10 clients and $40,000 for both 30 and 50 clients, which does not follow from $2,000 per build. Not fixed here (section 3, item 8).
- **C5. Monthly cash cap.** The marketing plan says $20, the business plan $100 to $200, D4 decided $200. The superseded figures stay in the plans; this file uses $200.
- **C6. Yoast.** Rank Math is decided (2026-12-01). `docs/roles/seo.md` section 5 still names Yoast as the model. Listed in `TOOLS.md` open point 1.
- **C7. Where this file lives.** The coordinator asked for the file in the company docs location and noted the move is paused. `marccent-company/docs/` already holds a copy of the other docs (its commit 9b901a8 "plan step 1"). Decision register D-026 says the decision log lives in marccent-company. **Fact:** the same docs now exist in two repos. Until the move resumes, edits go to marccent-theme only, and the company copy is not updated.
- **Resolved, for the record:** the business plan said "sign clients on what exists today". Marcos decided on 2026-12-13 (D1) that there is no exception before Day 1. The 2026-12-24 ruling that audits and proposals also wait for Day 1 is quoted in `PRODUCT-LINE.md` Rulings (card "Wait until January 10") and in `GO-TO-MARKET.md` section 0. It is **not** in the decision register, and the merge thread could not find the card, so it is **unconfirmed**. See section 4, decision 15. The 90-day clock starts on Day 1 (2026-12-23), not at a release tag.

## 6. Issues filed for gaps that had none

Filed on 2026-12-27 by the thread that wrote this file (all in marccent-theme, all on the board's Todo step is still to be set by Marcos, because the API cannot add board items):

- (A) #1647: Decision, host, backup storage, mail provider and uptime tool (decisions 1 and 6). Label `decision`.
- (B) #1648: Decision, price sheet, care-plan tiers, build fee, add-on rate, edit minutes and form-entry retention (decisions 2 and 4 in section 4). Label `decision`.
- (C) #1649: Payments, PayPal recurring check and invoice template (section 1.6). Label `decision`.
- (D) #1650: Contract text and professional checks: lawyer, accountant, insurance broker (sections 1.5, 1.6, 1.14). Label `decision`.
- (E) #1651: Ship licence notices with the theme files before any kit or template sale (`RESALE-LICENSES.md`). Label `project: marccent-theme`. Give to: Code in marccent-theme.

Not filed (already tracked): the PHP matrix (issue #10 in marccent-content, open, blocked by core 1.0), Firefox and WebKit (#744), Node engines (#745), Rank Math Pro (#276), Local business kit import (#414). Not filed yet, waiting on Marcos's "go": the conversion-tracking items (`GO-TO-MARKET.md` section 9, item 10).

## 7. Sources read for this file

- `docs/GO-TO-MARKET.md` (2026-12-11, updated 2026-12-13), `docs/DECISIONS-OPEN.md`, `docs/SITES.md`, `docs/SUPPORT-MATRIX.md`, `docs/RESALE-LICENSES.md` (2026-12-24).
- `docs/roles/business-admin.md`, `docs/roles/devops.md`, `docs/roles/marketing.md`, `docs/roles/seo.md`, `docs/roles/TOOLS.md`, `docs/roles/README.md`.
- `docs/devops/hosting-and-site-move.md`, `docs/devops/server-setup-and-new-site.md`, `docs/devops/cloudflare.md`, `docs/devops/commands.md`.
- `docs/plans/hosting-options.md`, `docs/KITS.md`, `docs/site-template/README.md`, `docs/processes/new-site-launch.md`, `docs/PRODUCT-LINE.md` (section 1 table), `docs/COMPANY-DOCS-PLAN.md` (section 6), `docs/todo/business-manager.md`.
- In `marccent-company`: `docs/` listing and commit history (9b901a8). GitHub: issues #804 and #805 (closed), issue #10 in marccent-content (open), issues #744, #745, #276, #414 in marccent-theme or its tables as named above.
- Not read in full and not checked here: the business plan and the marketing plan (Claude Docs, 2026-11-09; their content is quoted only through `GO-TO-MARKET.md`), PayPal's terms, Cloudflare's and any host's current prices, and any tax or legal rule. Each is marked CONFIRM or unverified where it appears.

## 8. How to keep this file true

- When a decision is made, update its row here in the same PR, and add a line to `DECISIONS-OPEN.md` (the register). A decision is `executed` only when its PR is merged and the row here shows the new status.
- When a source doc changes, update the row that cites it.
- Review this file at each change of phase: before Day 1, after the first sign-on, and at the first live site.
