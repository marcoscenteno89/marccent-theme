# New site launch plan

**Summary:** This is the plan for starting a Marccent site, from intake to launch and the first 90 days. Marcos fills one intake per site (section 2). Nothing starts before the freeze ends (1.0 released), except intake and planning.

Status: plan (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Roles are in [../roles/README.md](../roles/README.md).

## 1. Rules for this plan

- Intake and planning can run now. Building, launching and changing a live site wait for 1.0, unless Marcos asks.
- Each site gets one intake file, one SITES.md row, and one set of notes. Nothing is shared between sites except the theme.
- No value is invented. A blank field stays blank and the step that needs it stops and asks Marcos (give to: Marcos).
- Hosting is not decided. Devops does not pick a host (devops.md, section 0).

## 2. Intake (one per site)

Copy the template below to `docs/plans/sites/<site-slug>.md`. Marcos fills in every field. Blank fields are allowed only where marked "optional".

```
# Intake: <site name>

Site slug (lowercase, hyphens): 
Niche (what the business does, one line): 
Owner or client name: 
Domain (already owned? which registrar?): 
Audience (who the visitors are, one or two lines): 
Goals (what a visitor should do, and how you will count it): 
Pages (list every page the site needs, one per line, with its purpose): 
Content source (who writes the text: Marcos, the client, or the content writer; where the existing text is, if any): 
Images (who supplies them, and their rights): 
Output (wp, html or django; see markup/outputs.json): 
Hosting (host name, or "not decided"): 
Email for forms (where form messages go; optional): 
Analytics (which tool; optional): 
Launch date (or "none yet"): 
Old site URL (remake only; optional): 
Price and contract (filled by business-admin, not by the developer): 
```

Five sites are planned. Each gets its own intake file. Marcos has not named them yet, so no intake is written for them here.

Intake stubs (fill in one per site):

| # | Site slug | Niche | Status |
|---|---|---|---|
| 1 | (blank) | (blank) | intake not started |
| 2 | (blank) | (blank) | intake not started |
| 3 | (blank) | (blank) | intake not started |
| 4 | (blank) | (blank) | intake not started |
| 5 | (blank) | (blank) | intake not started |

## 3. Phases

Each phase has a gate. A phase is not done until its gate is checked and written in the site's notes.

| Phase | What happens | Owner | Gate |
|---|---|---|---|
| 0. Intake | Marcos fills the intake. Business-admin checks the offer and the price. | Marcos, business-admin | Intake has no blank required field |
| 1. Plan | SEO writes the URL list, titles, descriptions and schema type. Designer picks a style from tokens. Content writer drafts the copy. | SEO, designer, content writer | URL list and copy approved by Marcos |
| 2. Freeze check | Developer lists every feature the site needs and checks it with `npm run cases`. Missing items become issues. | Developer | Every feature is in the theme, or has an issue (`after 1.0` or `ticket`) |
| 3. Build | Developer builds the site from the theme and the adapter. Migration map if it is a remake. | Developer | Site runs on the local address; SITES.md row says `building` |
| 4. Test | QA runs the checks at every width and the pre-launch list. | QA | Every check PASS, output recorded |
| 5. Launch | Devops sets domain, DNS, mail records, TLS, backups and uptime. Marcos or the client makes the registrar change. | Devops | Site answers on its domain; backup restore tested; uptime check on |
| 6. First 90 days | SEO checks indexing and Search Console. Business-admin and marketing track leads. | SEO, business-admin | Review at day 30, 60 and 90 written in notes |

## 4. Checklist per role

Each role checks its own items. A role does not start until the previous phase's gate is checked.

**Business-admin (phase 0 and 6)**
- [ ] Intake reviewed: niche, audience and goals are specific
- [ ] Offer and price written for this site (not a copied price)
- [ ] Contract and payment set up (Marcos decides the terms)
- [ ] Lead source recorded for each lead

**SEO (phase 1 and 6)**
- [ ] URL list written; one main topic per page
- [ ] Title and description per page (length checked against the rule in seo.md)
- [ ] Schema type per page chosen from the content
- [ ] Search Console property added after launch (day of launch)

**Designer (phase 1)**
- [ ] Style chosen from the theme's tokens only
- [ ] Layout checked at 375, 768 and 1280 widths (described in the design file)

**Content writer (phase 1)**
- [ ] Copy written for each page in the URL list
- [ ] Alt text for every image
- [ ] No claim about a client's results without written permission (Marcos decides)

**Developer (phases 2 and 3)**
- [ ] Freeze check done; each missing feature has an issue
- [ ] Site row in SITES.md updated to `building`
- [ ] Site built; no custom CSS, JS or copied component

**QA (phase 4)**
- [ ] Checks in qa.md section 5 all PASS
- [ ] Output recorded with the commit it tested

**Devops (phase 5)**
- [ ] Host recorded in the intake (not "not decided")
- [ ] Current DNS copied before any change; client MX records kept
- [ ] Backup and restore tested once
- [ ] Uptime check on; launch day steps in devops.md section 2

**Marketing (phase 6)**
- [ ] Listings use the same name, address and phone as the site (seo.md section 2.9)
- [ ] Lead flow checked from the form to the first reply

## 5. Hand-off list

Every phase ends with a written hand-off in the site's notes. It has:

1. The phase name and the date.
2. The gate, checked: yes or no, with the output.
3. The open items: each with an issue link (`ticket`, `after 1.0`) or a "Marcos does this" line.

## 6. Who does what, in order

1. Marcos fills the intake.
2. Business-admin checks it and writes the offer.
3. SEO, designer and content writer work in parallel.
4. Developer checks the freeze, then builds (after 1.0).
5. QA tests.
6. Devops launches (Marcos does the registrar step).
7. SEO, business-admin and marketing run the first 90 days.

## 7. Open decisions (Marcos)

- Hosting. Give to: Marcos. Needed before phase 5 for any site.
- The five site names and niches. Give to: Marcos. Needed before phase 0 for each.
- Whether a site uses the `basic` or `cta` default button style, once the naming is decided (open since 2026-12-06).
