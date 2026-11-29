# Building a Marccent site: best practices

Status: guideline, for Claude and people building a site on Marccent. Read it before the first change to a site. The site
template (`wp/new-site-template` in the workspace) copies this file into its own `docs/`; this copy is the one that is kept up to date.

Two rules come first:

1. **The 1.0 freeze (PRODUCT-LINE.md section 3).** Sites are frozen until 1.0 is live (SITES.md). A site uses the components and
   settings that exist. If a site needs a component, block, setting or option that does not exist, do not build it. Say it is
   frozen, and open an issue labeled `after 1.0` in marccent-theme.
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
- Social image per page from its fields (issue #75, after 1.0).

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
