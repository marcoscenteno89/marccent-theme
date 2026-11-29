# Site best practices: the guideline for building a new site

**What this is:** the checklist Claude follows when it builds a new Marccent site, from the site template
(`wp/new-site-template`) or the Next app. It covers performance, accessibility, SEO, security, privacy, content, forms,
analytics, hosting, launch and maintenance. Each section says what to do, how to check it, and who owns the fix.

**Status:** guideline only. Sites are frozen until marccent-theme 1.0 is released (PRODUCT-LINE.md section 3, rule 5;
SITES.md). Until then, use this file to review a site or to write a site's plan. Do not build a new site from it.

**Authority:** this file does not change any rule. The rules are in PRODUCT-LINE.md. If this file and PRODUCT-LINE.md
disagree, PRODUCT-LINE.md wins (its section 2, rule 7). If you find a conflict, stop and ask Marcos (PRODUCT-LINE.md section 9).

**Values marked PROPOSED** are not yet agreed. Do not treat them as a pass or a fail until Marcos approves them. Ask him
once, then write the answer into this file.

---

## 0. How Claude uses this guideline

1. Read PRODUCT-LINE.md (sections 3, 4 and 6), SITES.md, and TESTING.md before the first step.
2. Add the site's row to SITES.md with status `building`. Do this first.
3. Go through sections 1 to 12 in order. For each item, either do it, or write it in the site's own list with the reason.
4. If the theme cannot do an item, open a `ticket` issue in marccent-theme labeled with the project that needs it, and
   name the issue in the site's list. Never work around it with CSS, JavaScript or a copied component
   (PRODUCT-LINE.md section 4, rules 1 and 2).
5. Before you say a site is ready, run the checks in section 13 and write each command with its output, or write "not run".
6. Content goes in the admin's field groups first, not typed into components (PRODUCT-LINE.md section 6).

**Owner codes:** `theme` = marccent-theme (components, classes, core JavaScript, tokens). `blocks` = Marccent Blocks.
`content` = Marccent Content. `wp` = marccent-wp (the block theme). `site` = the site's own content and settings.
`host` = the hosting setup, done outside the repos.

---

## 1. Performance

- [ ] **Images have a set size.** Each image has `width` and `height` (or its box is set by the theme's markup), so the
  page does not jump when it loads. *Owner:* theme, blocks. *Check:* the cases page and the kitchen-sink page show no layout shift.
- [ ] **Images below the first screen load lazily** (`loading="lazy"`). The first large image does not. *Owner:* blocks. *Check:* read the rendered HTML.
- [ ] **Each image is only as big as it is shown.** PROPOSED limit: no image over 200 KB on any page. Images are
  converted to WebP or AVIF where the adapter supports it. *Owner:* site, blocks.
- [ ] **No new render-blocking script or stylesheet** unless the reason is written in the PR body (TESTING.md section 3.3).
- [ ] **Fonts come only from the theme's font files** (markup/fonts.json). Latin subsets only, as decided on 2026-11-20.
  Do not add a font host without a Decision in PRODUCT-LINE.md.
- [ ] **Text is set on the server before the page shows.** Until T-024 (issue #22) ships, record in the launch report
  that the page may shift when typography changes. *Owner:* theme.
- [ ] **Speed target (PROPOSED):** on a 375 px phone run, Largest Contentful Paint under 2.5 s, Cumulative Layout Shift
  under 0.1, Interaction to Next Paint under 200 ms. *Check:* a Lighthouse or PageSpeed run on the live URL, written in the
  launch report. Not in `npm test` yet.

## 2. Accessibility

- [ ] **Use the theme's components.** They are tested with axe-core in the theme's harness (TESTING.md section 2 and 3.3).
  *Owner:* theme.
- [ ] **Every image has alt text.** Decorative images use `alt=""`. Alt text says what the image shows for the page, not the file name.
  *Owner:* site. *Check:* axe, plus a read of each image's alt text.
- [ ] **One `h1` per page. Headings go in order** (no `h4` after an `h1`). *Owner:* site, theme. *Check:* axe.
- [ ] **Link text says where the link goes.** No "click here" or "read more" on its own. *Owner:* site.
- [ ] **Colour contrast meets WCAG AA:** 4.5:1 for normal text, 3:1 for large text, in light and dark mode. The site
  template's `bin/contrast` is the tool (in `wp/new-site-template`, not checked here). *Owner:* theme, site.
- [ ] **Every control works with the keyboard.** Focus is visible. No keyboard trap. *Check:* Tab through every page in
  the launch checks (section 11).
- [ ] **Every form field has a visible label** (see section 8). Errors are written as text next to the field.
- [ ] **The page declares its language** (`<html lang>`). *Owner:* wp, theme.
- [ ] **A skip link is the first thing a keyboard user reaches.** *Owner:* wp. If it is missing, open a `ticket` in marccent-theme.
- [ ] **Motion respects `prefers-reduced-motion`.** Animations stop or simplify for users who set it. If the theme does
  not do this, open a `ticket` in marccent-theme. *Owner:* theme.

## 3. SEO

- [ ] **Each page has one title and one meta description, unique to that page.** PROPOSED length: title 60 characters or
  fewer, description 160 or fewer. *Owner:* site, wp.
- [ ] **Each page has one canonical URL.** A canonical tag was found in marccent-content's type code
  (`marccent-content/inc/types.php`); confirm it on each page type. *Owner:* content.
- [ ] **A sitemap exists and is submitted to Search Console.** WordPress core publishes a sitemap (`/wp-sitemap.xml`) from
  version 5.5. No sitemap code was found in the adapters (checked with a search of the repos on 2026-11-29). Confirm the
  core sitemap is on and lists the right pages. *Owner:* wp.
- [ ] **`robots.txt` does not block the site.** Test and staging sites use `noindex`; the live site must not. Check the
  setting on launch day (section 11). *Owner:* host, wp.
- [ ] **Structured data (JSON-LD) comes from each field group's own schema** (marccent-content `inc/schema.php`;
  Decision 2026-11-10). A group without one adds none. Check the live URL with Google's Rich Results Test (manual; issue #84). *Owner:* content.
- [ ] **Open Graph tags are present on each page type.** Found in `marccent-blocks/inc/markup.php`. Check the output for
  the home page, a page, and a post. *Owner:* blocks.
- [ ] **A URL that changes gets a 301 redirect** to its new address. Check the redirect works before launch. *Owner:* site, content.
- [ ] **Search Console is verified** on the live domain before launch. *Owner:* host, site.

## 4. Security

- [ ] **WordPress core, plugins and PHP are current** at launch, and the update plan is in section 12. *Owner:* host, site.
- [ ] **No default admin account name.** Every admin has a unique password and two-factor sign-in. PROPOSED: two-factor for
  every admin, required. *Owner:* host, site.
- [ ] **Every form and every AJAX call checks its nonce and its capability.** A request without them is refused
  (TESTING.md section 3.1). *Owner:* blocks, content, wp.
- [ ] **An editor cannot reach an admin-only screen or action.** The server refuses it; hiding the link is not enough (TESTING.md section 3.1).
- [ ] **Admin-only and private data never appear on the public side**: not in the HTML, the REST API (`/wp-json/`), JSON-LD,
  feeds or sitemaps (TESTING.md section 3.2). *Owner:* content.
- [ ] **HTTPS everywhere, with HSTS on.** *Owner:* host.
- [ ] **The database is not reachable from the public internet, and its passwords are rotated** before launch
  (PRODUCT-LINE.md, "Safe to go live"). *Owner:* host.
- [ ] **Uploads cannot run as code.** The upload folder does not run PHP. A note from 2026-11-03 says the upload
  folder relies on an Apache `.htaccess` file only. Check this on each host. *Owner:* blocks, host.
- [ ] **API keys (Turnstile, maps) are kept in the admin's keys screen**, not in content or code. Maps keys are restricted by referrer. *Owner:* blocks, site.

## 5. Privacy

- [ ] **Collect only what the reply needs.** A form asks for the fewest fields it can. *Owner:* site.
- [ ] **Non-essential cookies and tracking wait for consent.** The theme has a consent module (`core/consent.js`).
  The cookie consent banner, T-002 (issue #6), is not shipped. Until it is, a site that uses tracking cannot launch
  without Marcos's decision. *Owner:* theme (ticket #6).
- [ ] **Analytics loads only after consent** (see section 9).
- [ ] **Third-party embeds** (maps, video, social) load only after consent, or they are replaced with a link. *Owner:* site, theme.
- [ ] **Every form says, in one sentence next to it, what happens to the data**, and links to the privacy page. *Owner:* site.
- [ ] **A privacy page exists and names the business**, using the Business details (Contact line), not text typed on each page.
- [ ] **Form entries have a retention rule.** Marcos decides the period before the first site launches. Do not guess it. *Owner:* Marcos, blocks.

## 6. Content

- [ ] **Plain language, short sentences.** Say what the visitor gets, in the first lines of each page.
- [ ] **Content goes into field groups first**, then into the pages that show it. Anything repeated is data, not a typed list (PRODUCT-LINE.md section 6).
- [ ] **Image files have descriptive names** and are search-ready (PRODUCT-LINE.md section 7). Rename them before upload.
- [ ] **Phone, email and address are links** where they appear. T-027 (issue #25) makes this the theme's job; until it ships, record it. *Owner:* theme.
- [ ] **Business details come from the Business field group**, so one edit updates every page.
- [ ] **No placeholder text at launch.** Search every page for "lorem", "TODO", "placeholder" and "test". *Check:* a search of the rendered pages, written in the launch report.

## 7. Hosting and domain

- [ ] **The host is written in the site's row in SITES.md before the build starts.** Hosting was an open decision on
  2026-11-09. If the host is not written in SITES.md, stop and ask Marcos. Do not pick one. *Owner:* Marcos, host.
- [ ] **Staging and live are separate.** Staging is `noindex`; live is not. *Owner:* host.
- [ ] **The PHP and WordPress versions are the ones named in each plugin's header.** Check the header before setting up the server. *Owner:* host.
- [ ] **Email for the site is set up before launch:** SPF, DKIM and DMARC records. The client's existing mail records
  (MX) are kept as they are. *Owner:* host.
- [ ] **DNS changes are made by Marcos or the client at their registrar.** Record them in the site's row. *Owner:* Marcos.

## 8. Forms

- [ ] **Every field has a visible label.** Required fields are marked in text, not colour alone. *Owner:* blocks, theme.
- [ ] **Errors are shown next to the field, in text,** and the form keeps what was typed. *Owner:* blocks, theme.
- [ ] **Every form has a spam check.** A form without one fails the launch checks (TESTING.md section 3.2). The forms block
  uses Turnstile. The Turnstile server check is still open (PRODUCT-LINE.md, the wp site list). *Owner:* blocks.
- [ ] **Forms are rate-limited** at the proxy. Done in the WordPress image (mod_remoteip, 2026-11-09). *Owner:* host.
- [ ] **After submitting, the visitor sees a thank-you message.** T-016 (issue #15) covers the theme's thank-you pattern.
  Until it ships, record it. *Owner:* theme.
- [ ] **Uploads have a type list and a size limit**, and their files are checked before they are saved. The file upload
  checks are still open. *Owner:* blocks.
- [ ] **Each submission is stored as an entry, and emailed to the owner.** Email goes through a transactional provider,
  not the client's mailbox. The provider is an open choice for Marcos (2026-11-09). *Owner:* blocks, Marcos.
- [ ] **Test every form** on the live URL in a fresh browser (TESTING.md section 3.2), and check that the entry and the email arrive.

## 9. Analytics

- [ ] **One analytics tool per site**, set in the site's settings (`marccent-wp/inc/tracking.php`). *Owner:* wp, site.
- [ ] **Loads only after consent.** Until the consent banner ships (section 5), treat every visitor as needing consent.
- [ ] **Define the three to five events the owner wants** (for example: a form sent, a phone link tapped). Write them in the site's row before launch. *Owner:* site.
- [ ] **No personal data in events**: no names, emails, phone numbers or form content.
- [ ] **Analytics is verified** on launch day (the tool shows a page view on the live URL, after consent).

## 10. Backups and monitoring

- [ ] **Nightly backups** of the database and the uploads folder, kept offsite. *Owner:* host.
- [ ] **A restore is tested** before launch, and again every quarter (PROPOSED). Write the result in the site's row. *Owner:* host.
- [ ] **An uptime check** on the home page, with alerts sent to Marcos. *Owner:* host.
- [ ] **Error logs are read** on launch day and after one week. *Owner:* host.

## 11. Launch

Run these on the **live** URL, in a fresh browser with no cookies, logged out (TESTING.md section 3.2). Then again logged in
as an editor.

- [ ] Every page renders; the main content is on the page.
- [ ] Every page passes the three widths (375, 768, 1280) with no horizontal scroll (TESTING.md section 2).
- [ ] Axe reports no serious or critical violations on each page type (TESTING.md section 3.3).
- [ ] No JavaScript console errors on each page type.
- [ ] Fonts, CSS and JavaScript all return 200.
- [ ] Forms send, and the entry and the email arrive (section 8).
- [ ] Redirects work (section 3).
- [ ] `robots.txt` allows the site; no page has `noindex` by mistake; sitemap submitted.
- [ ] The 404 page works and matches the site. A 500 error shows no detail to the visitor.
- [ ] Analytics shows a page view after consent (section 9).
- [ ] Backups have run once; the uptime check is green.
- [ ] Write each result in the site's row in SITES.md, with the date. Change the status from `building` to `live` only
  when every item passes and Marcos says yes.

## 12. Maintenance

- [ ] **Update WordPress core, plugins and themes** within 14 days of a security release (PROPOSED). *Owner:* host, site.
- [ ] **The site runs a released marccent-theme version** (a tag), never a branch (RELEASES.md). When the theme releases,
  update the site's pin and run section 13's checks. *Owner:* site.
- [ ] **A broken-link check** each quarter (PROPOSED). *Owner:* site.
- [ ] **Every change to the live site is written** in the site's row, with the date and who asked for it. *Owner:* site.
- [ ] **Forms and the uptime check are reviewed** each quarter: entries still arrive, alerts still reach Marcos.

## 13. The checks Claude runs and reports

For each check: the command or step, and its output, or "not run".

| Check | Where | Command or step |
|---|---|---|
| Theme tests | marccent-theme | `npm test` (includes conformance) |
| Theme build matches `dist/` | marccent-theme | `npm run build` then `git diff --exit-code -- dist` |
| Cases page | marccent-theme | `npm run cases`, then the three widths in light and dark |
| Site checks | the live URL | sections 11 and 2 above |
| Affected projects | marccent-theme | `npm run affected` |

---

## 14. What the theme and its adapters still need (snapshot, 2026-11-29)

Each row is a theme or adapter issue, not a site change. When an issue closes, remove its row here.

| Need | Where it is built | Issue |
|---|---|---|
| Cookie and consent banner | marccent-theme (ticket), then marccent-wp | #6, #138 |
| Call bar on phones | marccent-theme (ticket), then marccent-wp | #7, #137 |
| Announcement row in the header | marccent-theme | #10 |
| Mega menu | marccent-theme | #11 |
| Back-to-top button | marccent-theme | #13 |
| Contact line (phone, email, address as links) | marccent-theme | #25 |
| Prices and dates (time zone shown where it matters) | marccent-theme | #23, #24 |
| Form thank-you message | marccent-theme | #15 |
| Typography set on the server (no shift) | marccent-theme | #22 |
| Turnstile server check for forms | marccent-blocks | #54 |
| Schema check with Google's Rich Results Test | marccent-content | #84 |
| Social image per page from its fields | marccent-content | #75 (after 1.0) |
| Admin and editor screens hand-built (not in the theme) | marccent-theme | #21 |
| Automated checks for every component and width | marccent-theme | PR #183 (task 006) |

Not verified yet, so check before a site relies on them: skip link, reduced-motion handling, image dimensions in the
theme and blocks, and the upload folder's protection.

Open decisions for Marcos (PROPOSED values in this file, plus): form entry retention, transactional email provider,
hosting, and two-factor for admins.

Source: this guideline merges `docs/SITE-BUILD.md` (merged in PR #230, commit d580947), whose issue list is kept above.
Whether `docs/SITE-BUILD.md` is then deleted is Marcos's decision; it is not deleted in this PR.
