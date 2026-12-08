# Roles: the jobs in a Marccent web agency

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). These files tell Claude, and the people working with it, how each job is done, so a new site or a remake follows the same steps.

Scope now: **Developer**, **SEO**, **QA** and **Devops** are full guidelines. **Designer**, **Content writer** and **Marketing** are stubs: each says its scope and what will be covered, and is filled in later.

Naming: **Devops** is one role (Marcos, 2026-12-06: Site DevOps folded into devops). It cuts theme releases and tags (docs/RELEASES.md) and it runs sites (domain, hosting, backups, going live). AGENTS.md calls it "devops".

## The roles

| Role | File | Status | Owns |
|---|---|---|---|
| Developer | [developer.md](developer.md) | Full | Building a site from the theme and adapters; the freeze check; migration; tests; hand-off |
| SEO | [seo.md](seo.md) | Full | Topics per page, URLs, titles, descriptions, indexing controls, structured data, measurement |
| QA | [qa.md](qa.md) | Full | Testing: widths, keyboard, axe, console, links, private content, speed, pre-launch checks, the reports |
| Devops | [devops.md](devops.md) | Full | Theme releases and tags; domain, DNS, mail, TLS, hosting (Marcos's open decision), backups, uptime, launch day |
| Marketing | [marketing.md](marketing.md) | Stub | Finding and keeping clients; local listings; partner and referral channels |
| Designer | [designer.md](designer.md) | Stub | Choosing a style from the theme's tokens; layout and review against the widths |
| Content writer | [content-writer.md](content-writer.md) | Stub | Copy, headings, alt text, and the words the SEO role gives |

## How the roles hand off

```
Marketing (brief, client)
   -> Designer (style from tokens)
   -> Content writer (copy, alt text)  <->  SEO (topics, titles, schema)
   -> Developer (build, fixes)
   -> QA (test at every width, axe, speed, pre-launch checks)
   -> Devops (domain, hosting, backups, go live)
   -> SEO (Search Console, indexing checks, 90-day review)
   -> Marketing (leads, listings)
```

Each role's file names what it hands to the next role. A hand-off is a list in the site's notes, not a chat message: the URL map, the page list, the open `ticket` and `after 1.0` issues, and the test output.

The order follows the core-first rule (AGENTS.md, "work flows downstream"): if a step needs a theme feature that is not built, the step waits, or a ticket is opened in marccent-theme first.

## How a role uses these files

1. Read the role's file, and the site's row in [SITES.md](../SITES.md).
2. Follow the procedure in order. Record each step's result.
3. Check the freeze before building anything (developer.md, step 1).
4. Missing theme or adapter feature: a `ticket` issue in marccent-theme, labeled with the project that needs it. Missing feature for after 1.0: an `after 1.0` issue. Never a workaround (PRODUCT-LINE.md section 4).

## Relation to existing docs

- **[SITE-BUILD.md](../SITE-BUILD.md)** (on master) is the site checklist: layout, accessibility, performance, consent, forms, search, content, errors. The Developer and SEO files link to its sections and do not repeat them.
- **PR #231** (`docs/SITE-BEST-PRACTICES.md`, branch `claude/project-thread-x1p5s2`) covered the same ground as SITE-BUILD.md, with extra sections on security, analytics, hosting and launch, and an owner per item. Its content is now in SITE-BUILD.md (see below).

**Decided by Marcos (2026-11-30): one file.** PR #231's security, analytics, hosting and launch sections are merged into SITE-BUILD.md (sections 11 to 14). PR #231 is closed with a comment pointing to them once this PR merges. Two docs for one checklist would drift.

Not merged from #231: its section 0 (how Claude uses the guideline), sections 5 (privacy), 6 (content), 8 (forms), 12 (maintenance) and 13 (checks). Those overlap SITE-BUILD.md sections 5, 6, 8 and 9, or the test docs. Marcos has not asked for them, so they are not moved.

- **The site template** (`wp/new-site-template`) serves every adapter and site, not WordPress only. It copies SITE-BUILD.md. Its move into `docs/` is issue #241, in the 1.0 milestone.

## Rules that apply to every role

- A role file gives explicit steps a smaller model can follow. A step has a check that can be seen (a command or a page to look at), not a feeling.
- No role adds a rule. Rule changes go through Marcos (AGENTS.md, WORKING.md, PRODUCT-LINE.md).
- Sources are primary where possible: W3C (WCAG, WAI), Google Search Central, web.dev, sitemaps.org, the IETF.
- A value marked "our check" is a proposal of this team, not a standard. It needs Marcos's OK before a test enforces it.
