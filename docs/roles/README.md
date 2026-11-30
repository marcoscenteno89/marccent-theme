# Roles: the jobs in a Marccent web agency

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). These files tell Claude, and the people working with it, how each job is done, so a new site or a remake follows the same steps.

Scope now: **Developer** and **SEO** are full guidelines. The other roles are stubs: each says its scope and what will be covered, and is filled in later.

## The roles

| Role | File | Status | Owns |
|---|---|---|---|
| Developer | [developer.md](developer.md) | Full | Building a site from the theme and adapters; the freeze check; migration; tests; hand-off |
| SEO | [seo.md](seo.md) | Full | Topics per page, URLs, titles, descriptions, indexing controls, structured data, measurement |
| Marketing | [marketing.md](marketing.md) | Stub | Finding and keeping clients; local listings; partner and referral channels |
| Designer | [designer.md](designer.md) | Stub | Choosing a style from the theme's tokens; layout and review against the widths |
| Content writer | [content-writer.md](content-writer.md) | Stub | Copy, headings, alt text, and the words the SEO role gives |
| Launch and operations | [launch-ops.md](launch-ops.md) | Stub | Domain, hosting, email, analytics, backups, uptime, going live |

## How the roles hand off

```
Marketing (brief, client)
   -> Designer (style from tokens)
   -> Content writer (copy, alt text)  <->  SEO (topics, titles, schema)
   -> Developer (build, test, performance)
   -> Launch and operations (domain, hosting, backups, go live)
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
- **PR #231** (`docs/SITE-BEST-PRACTICES.md`, branch `claude/project-thread-x1p5s2`, open) covers the same ground as SITE-BUILD.md, with extra sections on security, analytics, hosting and launch, and with an owner per item.

**These two overlap.** Two docs for one checklist will drift, which is the problem PRODUCT-LINE.md section 8 and the docs-layout decision were made to avoid. This PR does not change either file. Options for Marcos:

- **A)** Merge PR #231's extra sections into SITE-BUILD.md and close #231. One file. Recommended, because SITE-BUILD.md is already on master and linked from SITES.md.
- **B)** Keep both, with SITE-BUILD.md for the checklist and #231 for launch and operations only. Then the launch-ops role takes #231's content and SITE-BUILD.md keeps the rest.

Until Marcos decides, both are kept and this index is the map.

- **The site template** (`wp/new-site-template`) serves every adapter and site, not WordPress only. It copies SITE-BUILD.md. Its move into `docs/` is issue #241, in the 1.0 milestone.

## Rules that apply to every role

- A role file gives explicit steps a smaller model can follow. A step has a check that can be seen (a command or a page to look at), not a feeling.
- No role adds a rule. Rule changes go through Marcos (AGENTS.md, WORKING.md, PRODUCT-LINE.md).
- Sources are primary where possible: W3C (WCAG, WAI), Google Search Central, web.dev, sitemaps.org, the IETF.
- A value marked "our check" is a proposal of this team, not a standard. It needs Marcos's OK before a test enforces it.
