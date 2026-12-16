# Role: Developer

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3), so use this to plan and check work; do not start a site build until the freeze ends, unless Marcos asks for it.

Purpose: build a new site, or rebuild an old one, from the theme and its adapters, with no custom code for anything the theme can do.

Related: [SITE-BUILD.md](../SITE-BUILD.md) is the site checklist (the "what"). This file is the role and its steps (the "how" and the order). Do not copy SITE-BUILD.md's checks here; link to them by section.

## 1. Inputs (what the Developer must have before starting)

| Input | From | Must contain |
|---|---|---|
| Site brief | Marcos or the client | Goals, the pages, the output (wp, html or django, see `markup/outputs.json`), the launch date |
| Content | Content writer | Final text, images with alt text, one file or field set per page |
| Design decisions | Designer | Style (fonts, colours, spacing) chosen from the theme's tokens, not new values |
| SEO plan | SEO | The URL list, each page's title, description, main heading and the schema type |
| Old site (remake only) | Marcos or the client | Crawl export of every URL with its status code, the sitemap, and the analytics top 50 landing pages |

If any input is missing, the Developer asks for it. The Developer does not invent content, URLs or brand values.

## 2. Procedure

Do the steps in this order. Record the result of each step in the site's row in [SITES.md](../SITES.md).

**Step 1. Check the freeze.**
1. List every component, setting and block the brief needs.
2. Open `npm run cases` in marccent-theme and find each one. Record the name of the case that shows it.
3. For each one that does not exist: do not build it. Open a GitHub issue in marccent-theme labeled `after 1.0` and the `project:` label of the repo it belongs to. Name it in the reply. Continue with the rest.
4. If the theme has it but it does not work in the output (for example, the wp adapter lacks it): open a `ticket` issue in marccent-theme, labeled with the project that needs it. Add a "Waiting on this" line in the ticket. Do not work around it (PRODUCT-LINE.md section 4, rule 2).

**Step 2. Choose the output and the adapter.**
1. Pick the output from the brief. A site with a content editor is a CMS output (wp or django). A static site is html.
2. Add a row to SITES.md with status `building`.
3. Do not add a second theme, a child theme, or a copy of a component.

**Step 3. Migration (remake only).**
1. Make a URL map: every old URL to its new URL, one to one. Write it as a CSV (old, new, status) in the site's folder.
2. Keep the old slug when the page keeps its topic. Change a slug only when the new slug is clearly better, and then add a 301 redirect.
3. Every old URL that had search traffic or inbound links must return 200 at the new address, or a 301 to a page that answers the same need. Nothing else may point to a 404.
4. Check the map against the crawl: every old URL appears once in the map.

**Step 4. Build the pages.**
1. Build each page from the theme's components and settings only (`npm run cases` shows the options).
2. Do not add a CSS file, a JS file, an inline `style` attribute or a copied component. The CI check warns on inline styles (TESTING.md section 3c).
3. Set no width and no outer margin on a component (PRODUCT-LINE.md section 4, rule 9). Layout comes from the grid and the utility classes.
4. One `h1` per page. Headings in order, with no skipped level.

**Step 5. Images and media.**
1. Use the size the layout shows, compressed, with `width` and `height` set (prevents layout shift, which is part of CLS).
2. Use `loading="lazy"` for images below the first screen. Do not lazy-load the hero image (LCP element).
3. Every image has alt text, or an empty alt if it is decoration.
4. Load video and embeds only after the visitor agrees to them (SITE-BUILD.md section 4).

**Step 6. Forms.**
1. Every field has a visible label. Errors are text next to the field, and they say how to fix the problem.
2. The form has a spam check (Turnstile, issue #54, in marccent-blocks). A form without one fails.
3. The server checks the nonce and the capability (SITE-BUILD.md section 6).
4. After submit, show a thank-you (issue #15).

**Step 7. Consent and third-party scripts.**
1. List every third-party script (analytics, maps, embeds, chat). Each one loads only after consent, and only on pages that use it.
2. Cookies and consent use the theme's banner (issue #6, marccent-wp). Do not write a second banner.

**Step 8. Test.** QA tests the build. Follow [qa.md](qa.md): the widths, keyboard, axe, console, links, private content,
speed and the pre-launch checks. The Developer does not run QA's checks as a sign-off; QA signs off.

**Developer's part:** fix every item QA reports, in the site's repo, with no workaround. A fix that changes a check's result
is re-tested by QA, not by the Developer alone.

**Step 11. Hand off.** Send to Site DevOps (after QA passes) and to SEO (section 4 below).

## 3. Checklist

Copy this into the site's notes and tick each line with a date.

- [ ] Brief has every page, the output and the launch date
- [ ] Every needed component exists in `npm run cases`; the missing ones have `after 1.0` issues
- [ ] Every missing adapter feature has a `ticket` issue with a "Waiting on this" line
- [ ] SITES.md row added and set to `building`
- [ ] (Remake) URL map complete: every old URL has a new URL or a 301
- [ ] No CSS, JS, inline style or copied component in the site
- [ ] One h1 per page; headings in order
- [ ] Images sized, compressed, with width and height, alt text, lazy below the fold
- [ ] Forms: labels, error text, spam check, nonce, thank-you
- [ ] Third-party scripts load only after consent
- [ ] Widths 375, 768, 1280; light and dark; no horizontal scroll
- [ ] Keyboard walk-through with visible focus
- [ ] axe: zero serious or critical violations on every page
- [ ] Console clean on every page
- [ ] Every link and asset returns 200; every redirect tested
- [ ] Logged-out view shows no private content
- [ ] Lighthouse or PageSpeed recorded on mobile and desktop
- [ ] QA pre-launch checks done (qa.md, section 3, step 8)

## 4. What it hands to the next role

- **To SEO:** the built URLs, the page list with each page's title and main heading, the schema types used, and the axe and Lighthouse output.
- **To Site DevOps:** the URL map, the list of redirects, the third-party scripts and their consent rule, the backup location, and the open `Waiting on` issues.
- **To marketing:** the live URLs and the forms, so the analytics and the lead flow can be checked.

## 5. What marccent-theme and its adapters can do for this

These are needs, not built. Each one is a question to check before relying on it. Confirm with `npm run cases` or in the adapter's code, then open a ticket if it is missing.

| Need | Status (to confirm) | Where it would be built |
|---|---|---|
| Cookie and consent banner | Tracked (#6, #138) | marccent-theme, then marccent-wp |
| Call bar on phones | Tracked (#7, #137) | marccent-theme, then marccent-wp |
| Thank-you after a form | Tracked (#15) | marccent-theme |
| Turnstile on forms | Tracked (#54) | marccent-blocks |
| Image sizes and lazy loading from the field | To confirm | marccent-theme (ticket) |
| A check that every URL in the map returns the right status | Not tracked | a script in marccent-theme or Site DevOps (idea) |
| Automated axe and width checks for every component | Tracked (PR #183, task 006) | marccent-theme |

The table is a snapshot from 2026-11-30. When an issue closes, update its row here.

## Sources

- [WCAG 2.2, W3C Recommendation](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Core Web Vitals thresholds, web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [Google Search Central, SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Tools

The tools this role uses. The full table with cost and status is [TOOLS.md](TOOLS.md).

| Tool | What the Developer uses it for | Cost | Status |
|---|---|---|---|
| git, with git worktrees | One branch and one worktree per task; commits and pushes | Free | In use |
| GitHub and the `gh` CLI | Issues, labels, pull requests, CI results. Run `gh issue view <N> -R marcoscenteno89/marccent-theme` to read an issue | Free for public repos | In use |
| GitHub Projects, "Marccent queue" (project 2) | Claim a task: assign the issue to yourself and set it In Progress. List: `gh project item-list 2 --owner marcoscenteno89` | Free | In use |
| Node.js and npm | `npm run cases`, `npm test`, `npm run build`, `npm run affected` in marccent-theme | Free | In use |
| WSL (Linux on Windows) | Marcos's machine runs the repos and the checks | Free | In use |
| Docker, the `wp` stack | Local WordPress at `wp.localhost`, the test bed | Free for personal and small business use. To confirm the Docker Desktop licence | In use |
| WP-CLI | Commands on the WordPress install (version, plugins, database export) | Free | In use on the wp stack. On hosts: to confirm |
| Playwright | Width checks at 375, 768 and 1280 px (TESTING.md) | Free | In use |
| axe | Accessibility scan (TESTING.md) | Free | In use |
| Lighthouse or PageSpeed Insights | Speed numbers for the build hand-off (checklist, last items) | Free | Documented; in use to confirm |
| Rank Math | SEO fields on wp pages (title, description, schema) | Free core. Pro price: to confirm | In use on the wp stack |
| Turnstile (Cloudflare) | Spam check on forms (issue #54, marccent-blocks) | To confirm | Planned, not built |
| Claude Code | The Code instance changes code in marccent-theme and the adapters | To confirm (depends on the Claude plan) | In use |

Rules for this role's tools:
- Do not add a tool that the theme does not use. A new tool is a decision for Marcos.
- Do not install a plugin on wp.localhost by hand to get a result. Changes go to Code (AGENTS.md).
