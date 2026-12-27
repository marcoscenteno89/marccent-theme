# Role: Business admin

Status: guideline (docs only). Sites are inactive until Marcos asks for work on one (PRODUCT-LINE.md section 3). This file is a procedure. It is not legal or tax advice.

**Summary:** Business admin sets the price sheet, the contract, the billing and the records for every client, so each client is sold and billed the same way. Every item marked **CONFIRM** needs a professional (lawyer, accountant or insurance broker) before it is used.

Purpose: no client starts work without a signed contract and a first payment, and no client leaves without an export of their site.

## 1. Scope

In scope:
- The price sheet (section 4).
- The contract and its clauses (section 5).
- The care-plan terms (section 6) and the support hours (section 7).
- Client onboarding and offboarding (sections 8 and 13).
- Invoicing, payments and subscriptions (section 9).
- The business entity, bank and tax checklist (section 10), insurance (section 11), records (section 12).
- Referral and partner agreements (text only; the terms are set by Marcos, see marketing.md section 10).

Out of scope, and where it lives:
- Pitch, channels, lead lists, outreach: [marketing.md](marketing.md).
- Site build, theme, plugins: [developer.md](developer.md).
- Hosting, backups, domains, uptime: [devops.md](devops.md).
- Page copy: [content-writer.md](content-writer.md).

## 2. Inputs and outputs

| Input | From | Must contain |
|---|---|---|
| Lead record with a yes to a call | Marketing | Business legal name, owner name, email, country, state or region, business type (free text), track (local or remote) |
| Scope decision | Marcos | One paragraph: pages, the offer, the tier, the start date |
| Price choice | Marcos | Each price used, from section 3 |

| Output | To | Check |
|---|---|---|
| Signed contract and first invoice paid | Developer, Devops | Both exist in the client record |
| Client record | All roles | Every field in section 8, step 3 is filled |
| Price sheet (approved) | Marketing | Marcos has approved each price in writing |
| Support log | Devops, Marcos | Monthly totals per client |

## 3. Decisions Marcos has not made

Do not decide these. Ask Marcos. Give to: Marcos.

| Decision | Options | Source of the range | Status |
|---|---|---|---|
| Business entity | Sole proprietor, or a company (for example an LLC) | CONFIRM with an accountant and a lawyer | Open |
| Setup fee for a new site | One fixed price, or tiers by page count | Business plan, 2026-11-09: $1,500 to $3,500 one time, or a lower fee with a 12-month plan | Open |
| Setup fee for a migration | One fixed price, or tiers | Business plan: about $500 to $1,500 with the care plan (approximate) | Open |
| Care-plan tiers and prices | 2 or 3 tiers | Business plan: $79 to $199 a month (approximate) | Open |
| Add-on hourly rate | Hourly or fixed packages | Business plan: $75 to $125 an hour | Open |
| Support response times | See section 7 proposal | Proposal in this file | Open |
| Retention of form entries | Number of days | None | Open |
| Hosting provider | VPS with the `wp` Docker stack, or managed | Business plan open question; devops.md | Open |

Rule: until Marcos decides a value, write it as `[VALUE: Marcos to decide]` in the document. Do not send a document with a price in brackets. Do not publish any price.

## 4. Price sheet

Use this table only after Marcos approves each row in section 3. The ranges are from the business plan (2026-11-09) and are approximate US small-business ranges from general market knowledge. They were not researched for any area.

| Item | Price | Billing | Status |
|---|---|---|---|
| Care plan, tier 1 | `[VALUE: Marcos to decide]` (range $79 to $199 a month) | Monthly, autopay | Open |
| Care plan, tier 2 | `[VALUE: Marcos to decide]` | Monthly, autopay | Open |
| Care plan, tier 3 (if used) | `[VALUE: Marcos to decide]` | Monthly, autopay | Open |
| New site setup | `[VALUE: Marcos to decide]` (range $1,500 to $3,500) | One time | Open |
| Migration setup | `[VALUE: Marcos to decide]` (range about $500 to $1,500 with the plan) | One time | Open |
| Add-on work | `[VALUE: Marcos to decide]` (range $75 to $125 an hour) | Per hour or fixed package | Open |

Rules:
- Check each row against two or three local competitors before publishing (business plan).
- Never sell hosting alone. Hosting exists only inside a care plan.
- Never sell email hosting. Point clients to a mail provider they pay directly.
- Every price shows USD, unless section 9 says otherwise.

## 5. Contract

Every client signs the same contract. Use one template. Do not change a clause for one client without a written note in the client record and Marcos's OK.

The draft template is [docs/contracts/client-contract.md](../contracts/client-contract.md). It is not approved: Marcos approves it, and a lawyer checks every CONFIRM item, before use.

Required clauses. Each has a check: the clause is in the signed document.

1. Parties: the seller's legal name, the client's legal name, dates.
2. Scope: the pages, the offer, the tier, the start date. One paragraph, from the Marcos scope decision.
3. Price and payment: the setup fee, the first payment, the monthly care-plan amount, the due date, the payment method.
4. Care plan: what it includes and excludes (section 6). The included edit minutes per month.
5. Overage: the add-on rate for work beyond the included minutes or pages.
6. Client content: the client keeps rights to their text, logo and photos, and confirms they are allowed to use every photo and font they give us. CONFIRM with a lawyer.
7. Accounts: the client owns their domain name. The client is given admin access to their site. CONFIRM with a lawyer and with devops.md which account holds hosting.
8. Plugins and theme: the Marccent plugins and theme are GPL-2.0-or-later software. The client gets the site, not exclusive rights to the plugin code. CONFIRM the wording with a lawyer.
9. Form entries: how long they are kept (`[VALUE: Marcos to decide]` days) and that the client can export them.
10. Exit: the client can export the site (section 13). The notice period to cancel (`[VALUE: Marcos to decide]` days, in writing).
11. Late payment and suspension: the notice period before the site is suspended. CONFIRM the period with a lawyer.
12. Liability limit and insurance: the cap on liability. CONFIRM with a lawyer.
13. Governing law and the place of dispute: CONFIRM with a lawyer.
14. Privacy: the data processing terms. For an EU or UK client, a data processing addendum is needed. CONFIRM with a lawyer.
15. Signatures and dates from both parties.

## 6. Care-plan terms

Included in every care plan (from the business plan):
- Hosting, SSL, backups (frequency set by devops.md), WordPress and plugin updates, uptime checks.
- Edits: `[VALUE: Marcos to decide]` minutes a month (business plan: 30 to 60 minutes).
- Form entries kept per section 5, item 9.

Not included (sold as add-ons, section 4):
- New pages beyond the plan's allowance.
- New features or design changes.
- Email hosting. Never sold.
- Third-party fees (for example a paid plugin the client chooses, or ad spend).

Rule: a plan that is not paid is not supported. Suspend only after the notice in section 5, item 11.

## 7. Support hours and response times (proposal)

This is a proposal for Marcos to approve. Give to: Marcos.

| Case | Proposed response target | Who |
|---|---|---|
| Site is down or a form is broken | 1 business day | Devops |
| Content or small edit request | 2 business days | Developer |
| New feature or a page beyond the plan | Quote first (add-on rate) | Business admin |

Track each client's edit minutes in the support log (section 12). At the end of each month, compare the minutes used with the minutes the plan includes. If a client goes over for two months in a row, either raise the price or change the plan. Do not absorb the cost. (Business plan: "If it goes over the edit time the plan includes, raise the price or tighten the plan; don't eat it.")

## 8. Onboarding

Run these steps in order. Record the result of each step in the client record.

1. Send the contract (section 5) and the price for the chosen tier (approved by Marcos).
2. The client signs. Check: the signed copy is saved in the client record.
3. Create the client record with these fields: legal business name, owner name, billing email, country, state or region, business type (free text; there is no niche, decided 2026-12-13), track (local or remote), tier, start date, domain, contract date, first payment date, support contact.
4. Collect access and content: domain registrar login or DNS owner (the client keeps the domain), the existing site admin login (least privilege), logo, photos with their rights confirmed, text. Check: each item is in the record or marked "not given".
5. Take the first payment through the payment method in section 9. Check: payment shows as paid.
6. Set the care-plan start date. Give the start date to devops.md (hosting and backups) and to the developer.
7. Send the welcome message: the support channel, the response targets from section 7, and the monthly edit allowance.

Check at the end: the record is complete, the contract is signed, the first payment is paid.

## 9. Invoicing and payments

- Currency: USD for every client, until Marcos says otherwise. CONFIRM the rules for clients in other currencies.
- Payment processor: PayPal Business (the business plan says Marcos already uses it). Before the first client, check in PayPal that recurring subscriptions work for each tier. Business plan open item: "Does PayPal Business handle monthly care-plan subscriptions?" Record the answer in the record.
- Every invoice has: the seller's legal name, the client's legal name, a sequential invoice number that is never reused, the date, the items and prices, the tax line if one applies (CONFIRM, see section 10), the due date, the payment link.
- Failed payment: tell the client the same day, by email. Retry through the processor. Suspend only after the notice in section 5, item 11.
- Refund or cancellation: in writing, under the contract. Record the date and the amount.
- Never store card numbers in documents, sheets or project files. The processor keeps them.

### 9.1 Local track and remote track

Marketing runs two tracks (marketing.md section 5). The contract and billing are the same for both. The differences are in the steps below.

| Step | Local track | Remote track |
|---|---|---|
| Signing | In person or by e-signature, the client's choice | E-signature only |
| Currency | USD (section 9) | USD by card with autopay (section 9) |
| Tax | Sales tax or VAT check for the client's state or country (section 10) | Check tax for each client's country before its first signature (section 10, foreign clients) |
| Time zones and language | Same time zone as Marcos | Write the contract in English. Agree support hours and the response time in the contract (section 7) |
| Data rules | Standard | EU or UK client: data processing addendum before data is processed (section 14) |
| Partner referrals | Not used | Referral agreement signed before the first referral (marketing.md section 10) |

Rule: a track does not change the price sheet (section 4). A price is the same on both tracks unless Marcos decides otherwise in writing.

## 10. Entity, bank and tax (CONFIRM with a professional)

Do these before the first client pays. Each item is a checklist, not advice.

- [ ] The entity is chosen (section 3). CONFIRM with an accountant.
- [ ] The entity is registered in the state or country where Marcos lives. CONFIRM the steps.
- [ ] A separate business bank account and card exist. Client money does not mix with personal money.
- [ ] Sales tax or VAT: find out whether services or digital products need it in Marcos's state or country, and for clients elsewhere. CONFIRM.
- [ ] Foreign clients: find out how income from clients outside the country is taxed and whether any form is needed. CONFIRM before the first client outside the country signs.
- [ ] Estimated tax payments: find out whether they are due, and when. CONFIRM.
- [ ] A bookkeeping method and a tool are chosen. Record the choice in the record (section 12).

## 11. Insurance (CONFIRM with an insurance broker)

- [ ] Professional liability (errors and omissions) cover for web work: check whether a policy covers it and what it excludes.
- [ ] General liability cover: check whether it is required.
- [ ] Check whether any client contract needs a certificate of insurance.
- [ ] Record each policy's insurer, policy number, cover amount and renewal date in the admin file.

## 12. Records

Keep these for every client, in one private place (not in a public repository, not in a shared project file):
- Signed contract and any change to it.
- Invoices and payment receipts.
- Client record (section 8, step 3).
- Support log: date, client, minutes used, the issue in one line.
- Exit export and the date it was sent (section 13).

Rules:
- The retention period is `[VALUE: Marcos to decide]`. CONFIRM with an accountant. Keep records at least that long.
- Store only the personal data needed for the contract and billing. Give a client their own data on request.
- Back up this folder once a month. Record the date of the backup.

## 13. Offboarding

1. The client gives written notice under the contract. Record the date.
2. Send the final invoice. Stop the subscription in the payment processor. Check: no further charge is scheduled.
3. Export, sent to the client: the site files, a database dump, the media library, the form entries as a CSV file. Record the date sent. The number of days to send is `[VALUE: Marcos to decide]`.
4. Hand over the domain and hosting accounts if the contract says so. Devops.md runs the hand-over.
5. Remove the client's access and their backups, after the retention period in section 12. Record the date.
6. Close the client record. Keep the financial records (section 12).

## 14. Compliance checklist (CONFIRM with a professional)

- [ ] Terms of service and a privacy notice are published on the business site. Cookie consent is covered by SITE-BUILD.md (consent section).
- [ ] EU or UK clients: a data processing addendum is signed before their data is processed.
- [ ] Cold email sent to US businesses: follow the rules in marketing.md section 9 (sender address, opt-out). CONFIRM the current rules with a lawyer.
- [ ] Referral and partner agreements are signed before the first referral fee is paid. The text is a one-page agreement. It sets the percentage, the length (for example 12 months), the payment dates and the end of the agreement.

## 15. Hand-offs

| To | What | When |
|---|---|---|
| Marketing | Approved price sheet, the offer wording | After Marcos approves each price |
| Developer | Signed scope, access list, start date | After the first payment |
| Devops | Tier, start date, hosting and backup entitlements | After the first payment |
| Marketing | Signed quote and first payment status, for the lead record | When a client signs |

## 16. Open items (Give to: Marcos)

1. Entity type (section 3).
2. Setup fee for new sites and for migrations (section 3).
3. Care-plan tiers and prices (section 3).
4. Support response targets (section 7).
5. Form-entry retention and export deadline (sections 5 and 13).
6. Cancellation notice period (section 5).
7. Retention period for records (section 12).
8. Hosting provider (section 3).

Each open item stays open until Marcos answers. Write the answer in this file in the same round.
