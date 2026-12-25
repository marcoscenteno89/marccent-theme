# Building a Marccent site: best practices

Status: guideline, for Claude and people building a site on Marccent. Read it before the first change to a site. The site
template (`wp/new-site-template` in the workspace) copies this file into its own `docs/`; this copy is the one that is kept up to date. The template's rules for building a site are in [site-template/](site-template/README.md), one file per topic, with each adapter's rules marked.

Two rules come first:

1. **Only what exists (PRODUCT-LINE.md section 3).** Sites are inactive until Marcos asks for work on one (SITES.md). A site uses the components and
   settings that exist. If a site needs a component, block, setting or option that does not exist, do not build it in the site.
   Open a `feature` issue in marccent-theme.
2. **No custom assets (PRODUCT-LINE.md section 4).** No CSS, JS or copied component in a site for something the theme can do. If the
   theme cannot do it, open a `ticket` issue in marccent-theme. Never work around it.

## 1. Before you build

- Read the site's row in `docs/SITES.md` (its output, what builds it, its status).
- Read `docs/TESTING.md` section 2 (widths) and section 3 (the standard checks, admin and incognito).
- Use the cases page (`npm run cases`) to see every component before you pick one.

## 2. Layout and responsiveness

- Test at 375, 768 and 1280 px, in light and dark mode. No horizontal scroll at 375 px.
- Components set no width and no outer margin (PRODUCT-LINE.md section 4, rule 9). Layout comes from the grid and the utility classes.
- One `h1` per page. Headings in order (no skipped levels).
  - Checked by `npm test` (the heading-order check, TESTING.md section 3e): in each case of `markup/cases.json`, from its first heading on, no level is skipped (an h1 followed by an h4 fails; an h2 start passes).
  - Not checked by any test: one `h1` per page. No case is a whole page, so the one-`h1` rule is a hand check until the theme has full-page samples (Marcos, 2026-12-25). Check it by hand on each page.
- Each section has a background and padding from the theme; do not add spacing with inline styles.

## 3. Accessibility

- Every control is reachable by keyboard, in a logical order, with a visible focus.
- Every image has alt text (or an empty alt if it is decoration). Every link and button has a name a screen reader can read.
- Colour contrast passes axe for serious and critical rules (`docs/TESTING.md` section 3a, source 2). Test with axe on each page.
- Interactive widgets follow the W3C APG pattern for their type (`docs/TESTING.md` section 3a, source 3).

## 4. Performance

- Keep the page light: the theme's stylesheet and script are the base; do not add a script or stylesheet without a reason in the
  page's notes.
- Images: the right size for the layout, compressed, with width and height set, lazy-loaded below the fold.
- Fonts: the theme's style fonts (latin woff2 subsets, `dist/fonts/`). Do not load a font from a third party.
- Load a third-party script (a map, an embed, analytics) only after the visitor agrees to it, and only on pages that need it.

## 5. Consent and privacy

- A site that sets cookies or loads third-party scripts shows the consent banner (`Consent` in the theme; marccent-wp's banner
  is the one to use, not a copy). Issue #6 (cookie consent) tracks the theme's banner.
- Collect only the data a form needs. Say what happens to it, in the form.
- Private content never appears in the HTML, the REST API, feeds or sitemaps for a logged-out visitor (`docs/TESTING.md` section 3.2).

## 6. Forms

- Every form has a label per field, an error message per field, and a spam check. A form without a spam check is a failure (`docs/TESTING.md` section 3.2).
- The form submits with a nonce and a capability check on the server (section 3.1).
- After submit, show a clear thank-you (issue #15: pricing switch and contact form thank-you, to build in the theme).

## 7. Search engines and sharing

- One title and one meta description per page. The title says the page's subject first.
- Structured data (JSON-LD) only for what the page shows. marccent-content builds it from the fields. Check with Google's Rich Results Test (issue #84).
- A sitemap and a robots file. Do not block the pages the site wants found.
- Social image per page from its fields (issue #75).

Lengths, the Yoast settings map and the search role: `docs/roles/seo.md`.

## 8. Content

- Plain words. Numbers in a consistent format (the theme's price and date components, issues #23 and #24).
- Links say where they go. No "click here".
- Dates and times show the visitor's time zone where the time matters (issue #24).

## 9. Errors and maintenance

- A real 404 page. A 500 shows no detail to the visitor.
- No broken asset: fonts, CSS and JS return 200 (`docs/TESTING.md` section 3.2).
- No console error on any page (`docs/TESTING.md` section 3.3).

## 10. What the theme and its adapters should provide (checked list)

These are the things a site needs and that are not yet built. Each one is a theme or adapter issue, not a site change.

| Need | Where it is built | Issue |
|---|---|---|
| Cookie and consent banner | marccent-theme (ticket), then marccent-wp | #6, #138 |
| Call bar on phones | marccent-theme (ticket), then marccent-wp | #7, #137 |
| Announcement row in the header | marccent-theme | #10 |
| Mega menu | marccent-theme | #11 |
| Back-to-top button | marccent-theme | #13 |
| Contact line (phone, email, address as links) | marccent-theme | #25 |
| Prices and dates | marccent-theme | #23, #24 |
| Turnstile server check for forms | marccent-blocks | #54 |
| Schema check with Google's Rich Results Test | marccent-content | #84 |
| Admin and editor screens hand-built (not in the theme) | marccent-theme | #21 |
| Automated checks for every component and width | marccent-theme | PR #183 (task 006) |

The list is a snapshot from 2026-11-29. When an issue closes, remove its row here.

---

**Owner codes** used in sections 11 to 14 (the codes PR #231 uses): `theme` = marccent-theme; `blocks` = Marccent Blocks; `content` = Marccent Content; `wp` = marccent-wp; `site` = the site's own content and settings; `host` = the hosting setup, done outside the repos.

## 11. Security

- [ ] **WordPress core, plugins and PHP are current** at launch, and the update plan is written in the site's row in SITES.md. *Owner:* host, site.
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

## 12. Analytics

- [ ] **One analytics tool per site**, set in the site's settings (`marccent-wp/inc/tracking.php`). *Owner:* wp, site.
- [ ] **Loads only after consent.** Until the consent banner ships (section 5), treat every visitor as needing consent.
- [ ] **Define the three to five events the owner wants** (for example: a form sent, a phone link tapped). Write them in the site's row before launch. *Owner:* site.
- [ ] **No personal data in events**: no names, emails, phone numbers or form content.
- [ ] **Analytics is verified** on launch day (the tool shows a page view on the live URL, after consent).

## 13. Hosting and domain

- [ ] **The host is written in the site's row in SITES.md before the build starts.** Hosting was an open decision on
  2026-11-09. If the host is not written in SITES.md, stop and ask Marcos. Do not pick one. *Owner:* Marcos, host.
- [ ] **Staging and live are separate.** Staging is `noindex`; live is not. *Owner:* host.
- [ ] **The PHP and WordPress versions are the ones named in each plugin's header.** Check the header before setting up the server. *Owner:* host.
- [ ] **Email for the site is set up before launch:** SPF, DKIM and DMARC records. The client's existing mail records
  (MX) are kept as they are. *Owner:* host.
- [ ] **DNS changes are made by Marcos or the client at their registrar.** Record them in the site's row. *Owner:* Marcos.

## 14. Launch

Run these on the **live** URL, in a fresh browser with no cookies, logged out (TESTING.md section 3.2). Then again logged in
as an editor.

- [ ] Every page renders; the main content is on the page.
- [ ] Every page passes the three widths (375, 768, 1280) with no horizontal scroll (TESTING.md section 2).
- [ ] Axe reports no serious or critical violations on each page type (TESTING.md section 3.3).
- [ ] No JavaScript console errors on each page type.
- [ ] Fonts, CSS and JavaScript all return 200.
- [ ] Forms send, and the entry and the email arrive (section 6).
- [ ] Redirects work (section 7).
- [ ] `robots.txt` allows the site; no page has `noindex` by mistake; sitemap submitted.
- [ ] The 404 page works and matches the site. A 500 error shows no detail to the visitor.
- [ ] Analytics shows a page view after consent (section 12).
- [ ] Backups have run once; the uptime check is green.
- [ ] Write each result in the site's row in SITES.md, with the date. Change the status from `building` to `live` only
  when every item passes and Marcos says yes.
