# Roles: the jobs in a Marccent web agency

**Summary:** This is the index of every role that builds, launches and sells a Marccent site. Each role has one file; the file says what the role owns, what it needs, and what it hands to the next role. The launch steps for one new site are in [../processes/new-site-launch.md](../processes/new-site-launch.md).

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). These files tell Claude, and the people working with it, how each job is done, so a new site or a remake follows the same steps.

## The roles

| Role | File | Status | Owns |
|---|---|---|---|
| Developer | [developer.md](developer.md) | Full | Building a site from the theme and adapters; the freeze check; migration; tests; hand-off |
| SEO | [seo.md](seo.md) | Full | Topics per page, URLs, titles, descriptions, indexing controls, structured data, measurement |
| QA | [qa.md](qa.md) | Full | Testing: widths, keyboard, axe, console, links, private content, speed, pre-launch checks, reports |
| Devops | [devops.md](devops.md) | Full | Theme releases and tags (docs/RELEASES.md); domain, DNS, mail, TLS, hosting, backups, uptime, launch day |
| Business admin | [business-admin.md](business-admin.md) | Full (draft PR) | Company admin (contracts, payments, invoicing, tax), the offer and pricing, client intake, sales and referral channels |
| Marketing (go-to-market) | [marketing.md](marketing.md) | Full (draft PR) | Positioning, two tracks (local and remote; no niche), offers, channels, lead flow, outreach, referral partners, case studies, listings, 90-day plan |
| Designer | [designer.md](designer.md) | Stub | Choosing a style from the theme's tokens; layout and review against the widths |
| Content writer | [content-writer.md](content-writer.md) | Stub | Copy, headings, alt text, and the words the SEO role gives |

Naming: **Devops** is one role (Marcos, 2026-12-06: Site DevOps folded into devops). It cuts theme releases and tags and it runs sites. AGENTS.md calls it "devops".

## What each role must never do

- Change the theme. Code changes go to Code in marccent-theme through a task or issue (AGENTS.md).
- Invent a value the client or Marcos has not given: a domain, a host, a price, a claim about results, a brand colour, a name.
- Build a feature that is not in the theme. Open an issue instead (see "How a role uses these files", step 4).

## How the roles hand off

```
Business admin / go-to-market (offer, client intake)
   -> Designer (style from tokens)
   -> Content writer (copy, alt text)  <->  SEO (topics, titles, schema)
   -> Developer (build, fixes)
   -> QA (test at every width, axe, speed, pre-launch checks)
   -> Devops (domain, hosting, backups, go live)
   -> SEO (Search Console, indexing checks, 90-day review)
   -> Marketing / go-to-market (leads, listings, referrals)
```

Each role's file names what it hands to the next role. A hand-off is a written list in the site's notes, not a chat message. The list has: the URL map, the page list, the open `ticket` and `after 1.0` issues, and the test output.

The order follows the core-first rule (AGENTS.md, "work flows downstream"). If a step needs a theme feature that is not built, the step waits, or a ticket is opened in marccent-theme first.

## How a role uses these files

1. Read the role's file, then the site's row in [SITES.md](../SITES.md).
2. Follow the procedure in order. Record each step's result in the site's notes.
3. Check the freeze before building anything (developer.md, step 1).
4. Missing theme or adapter feature: a `ticket` issue in marccent-theme, labeled with the project that needs it. Missing feature for after 1.0: an `after 1.0` issue. Never a workaround (PRODUCT-LINE.md section 4).

## Plan for a new site

The full plan is [../processes/new-site-launch.md](../processes/new-site-launch.md). In short:

1. Business admin fills the intake for the site (Marcos gives the facts).
2. Designer, content writer and SEO work in parallel from the intake.
3. Developer builds after the freeze ends (1.0 released).
4. QA tests, then Devops launches.
5. SEO and Marketing run the first 90 days.

## Open decisions (Marcos)

- **Hosting.** Open since 2026-11-09. The business plan recommends one VPS running the `wp` Docker stack behind Cloudflare. That is a recommendation, not a decision. Until Marcos decides, a site row in SITES.md has no host, and Devops stops there.
- **Marketing vs business-admin.** Both files are now written. `marketing.md` covers selling (two tracks, channels, outreach, partners); `business-admin.md` covers the contract, prices, billing and records. The two overlap on prices and the partner terms. Recommendation: keep two files, with prices owned only by business-admin. Marcos decides. Give to: Marcos.
- **Role names.** "business-admin" is a working name. Marcos can rename it.

## Relation to existing docs

- **[TOOLS.md](TOOLS.md)** lists every tool each role uses, with its job, cost and status. Each role file has a Tools section with the same rows.

- **[SITE-BUILD.md](../SITE-BUILD.md)** is the site checklist (layout, accessibility, performance, consent, forms, search, content, errors, security, analytics, hosting, launch). The Developer, SEO, QA and Devops files link to its sections and do not repeat them.
- **PR #231** was closed. Its content is in SITE-BUILD.md sections 11 to 14 (decided by Marcos, 2026-11-30).
- **The site template** (`wp/new-site-template`) is the starting point for every WordPress site. Its move into `docs/` is issue #241, in the 1.0 milestone.

## Rules that apply to every role

- A role file gives explicit steps a smaller model can follow. Each step has a check that can be seen: a command or a page to look at, not a feeling.
- No role adds a rule. Rule changes go through Marcos (AGENTS.md, WORKING.md, PRODUCT-LINE.md).
- Sources are primary where possible: W3C (WCAG, WAI), Google Search Central, web.dev, sitemaps.org, the IETF.
- A value marked "our check" is a proposal of this team, not a standard. It needs Marcos's OK before a test enforces it.
