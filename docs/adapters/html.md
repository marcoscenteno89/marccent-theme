# HTML adapter: rules for building plain HTML sites on marccent-theme

**Summary:** This is the rulebook for the HTML output: plain HTML pages (no build step, no CMS) that load marccent-theme's `dist/`. It sets out what the web platform requires and recommends, cites the sources, and says how each rule applies to Marccent. It is docs only. Code changes go to Code through a task in `docs/tasks/`.

Status: guideline (docs only). Researched 2026-12-08 from W3C, MDN, web.dev and OWASP pages (section 1). Sites are inactive until Marcos asks for work on one (PRODUCT-LINE.md section 3). Read this before building or changing an HTML site. PRODUCT-LINE.md wins over this file where they differ; section 4 lists the places they differ and what Marcos must decide.

Scope: plain HTML sites that consume marccent-theme's `dist/` (today: marccent-html, see section 3.8). Not in scope: the Next app (marccent/next, also output `html`, but it uses the theme's React-free source through its own build; its rules are in its own docs when it is active again). The WordPress rules are in `docs/adapters/wordpress.md` (PR #647, not yet merged to master at the time of writing).

---

## 0. Words used here

- **Page**: one HTML file served to a visitor.
- **Dist**: the theme's prebuilt files: `dist/marccent.css`, `dist/designs/<id>.css`, `dist/marccent.js`, plus `dist/chunks/`, `dist/fonts/` and `dist/manifest.json` (all in marccent-theme).
- **Tag**: a git release tag of marccent-theme, `v<version>` (for example `v1.0.0-rc.27`). A site pins one tag. The current tag list is in marccent-theme (`git ls-remote --tags`).
- **Engine**: `dist/marccent.js`. It finds components by their `data-component` attribute and wires them up. Without it the markup still shows; only the behavior is missing.

---

## 1. Sources (the authority for every rule below)

Use only these. A rule without a source here is a Marccent rule, not a web rule.

- WCAG 2.2, W3C Recommendation (5 October 2023): https://www.w3.org/TR/2023/REC-WCAG22-20231005/ . Summary of what is new in 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- Subresource Integrity, MDN: https://developer.mozilla.org/docs/Web/Security/Subresource_Integrity
- The `integrity` attribute, MDN: https://developer.mozilla.org/en-us/docs/Web/HTML/Reference/Attributes/integrity
- Content Security Policy Level 3, W3C: https://www.w3.org/TR/CSP
- `script-src`, MDN: https://developer.mozilla.org/docs/Web/HTTP/Headers/Content-Security-Policy/script-src
- Strict CSP, web.dev: https://web.dev/articles/strict-csp
- Security headers quick reference, web.dev: https://web.dev/articles/security-headers
- HTTP headers cheat sheet, OWASP: https://cheatsheetseries.owasp.org/cheatsheets/HTTP%5FHeaders%5FCheat%5FSheet.html
- Web security guidelines, Mozilla: https://infosec.mozilla.org/guidelines/web_security
- Core Web Vitals thresholds, web.dev: https://web.dev/articles/defining-core-web-vitals-thresholds
- Optimize WebFont loading and rendering, web.dev: https://web.dev/articles/optimize-webfont-loading
- Preload critical assets, web.dev: https://web.dev/articles/preload-critical-assets

Not yet read in full (check before relying on them, and add each rule here with its link): WAI-ARIA Authoring Practices (https://www.w3.org/WAI/ARIA/apg/), the WCAG 2.2 "Understanding" pages for each criterion used in section 2.2, the MDN pages for `<form>`, `autocomplete` and `loading="lazy"`, the full CSP Level 3 text for `frame-ancestors`, and the Cache-Control reference on MDN.

---

## 2. The rules

Each rule: what to do, why, how to check. "Must" is required by a standard or by Marccent. "Should" is best practice.

### 2.1 Structure and semantics (must)

**2.1.1 One `<html lang>` per page.** Set `lang` to the page's language (`<html lang="en">`). Why: screen readers pick the voice and pronunciation from it (WCAG 3.1.1, Language of Page, Level A). Check: `lang` is present and matches the text.

**2.1.2 Use HTML elements for their meaning.** `<header>`, `<nav>`, `<main>` (once per page), `<section>` with a heading, `<footer>`, `<button>` for actions, `<a href>` for navigation. Why: assistive tech builds its page map from them (WCAG 1.3.1, Info and Relationships). Check: every clickable thing that navigates is an `<a href>`; every thing that acts is a `<button>`.

**2.1.3 One `<h1>` per page, no skipped heading levels.** Why: heading order is how a screen-reader user navigates (WCAG 1.3.1). Check: the outline reads h1, h2, h3 in order.

**2.1.4 Use the theme's classes; invent none.** The theme's markup is the contract: `markup/reference.json` (in marccent-theme) holds the HTML for every component. A site writes that markup and nothing else (PRODUCT-LINE.md 4.6). Check: every class in the site's HTML exists in `styles/` or `dist/marccent.css` (the conformance check, `npm run conformance` in marccent-theme, covers components).

**2.1.5 Head basics.** Every page has `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` and a `<title>`. Do not disable zoom: no `user-scalable=no` and no `maximum-scale=1` (WCAG 1.4.4, Resize Text). Check: the page's head, by eye and in the axe run (TESTING.md).

### 2.2 Accessibility (must for the Marccent gate; WCAG 2.2 AA is the target)

The Marccent gate is in TESTING.md: `axe-core` must report no `serious` or `critical` violation on every case, at 375, 768 and 1280 widths, in light and dark. WCAG 2.2 Level AA is the standard a site is built to beyond that gate (recommended; decision C6 in section 4).

**2.2.1 Every control has a visible name.** A link, a button, an input and a select each have text a screen reader reads (its visible label, or `aria-label` where no text fits). Why: WCAG 4.1.2 (Name, Role, Value) and 2.5.3 (Label in Name). Check: axe, and a screen-reader pass for each form.

**2.2.2 Focus is always visible and never hidden.** Do not remove the focus outline without a replacement. The theme's focus ring (`.focus-inset` and the one ring for every control, `styles/` tokens) is the replacement; use it. Why: WCAG 2.4.7 (Focus Visible), and 2.4.11 Focus Not Obscured (Minimum), new in 2.2: a focused control must not be fully hidden by a sticky header, a cookie bar or a chat widget. Check: tab through every page; the focused control is visible at every point.

**2.2.3 Targets are big enough.** Every button, link or control in a list is at least 24 by 24 CSS pixels, or has 24 pixels of clear space around it. Why: WCAG 2.5.8 (Target Size, Minimum), new in 2.2. Check: the theme's controls meet this at the default size; check any site-specific icon button.

**2.2.4 Keyboard reaches everything.** Every interaction works with the keyboard: Tab, Enter, Space, Esc. Opening a menu, modal, drawer or popover must move focus into it; closing must return focus to the control that opened it (`data-opens`, `data-close` in the theme). Why: WCAG 2.1.1 (Keyboard). Check: the keyboard pass in TESTING.md, for each component on the page.

**2.2.5 Motion can be turned off.** Animations and canvas backgrounds respect `prefers-reduced-motion`. The theme already does this in its animation, canvas and parallax code (its `styles/base/animations.css`, `components/canvas/canvas-background.js`, `core/parallax.js`, `core/motion.js`). A site must not add motion of its own that ignores it. Why: WCAG 2.3.3 (Animation from Interactions, Level AAA; the theme meets it as a default). Check: set the OS reduce-motion setting and reload.

**2.2.6 Colour is not the only signal, and contrast is enough.** Text contrast at least 4.5:1 (3:1 for large text), UI parts 3:1. Why: WCAG 1.4.3 and 1.4.11. Check: axe checks contrast; the site's palette passes `bin/contrast` where the WordPress side has it, and the theme's tokens are tested in both schemes (TESTING.md).

**2.2.7 Images have text alternatives.** Informative images have an `alt` that says what the image conveys. Decorative images have `alt=""`. Why: WCAG 1.1.1 (Non-text Content). Check: every `<img>` has an `alt` attribute, empty or not.

**2.2.8 Consistent help and navigation.** A help link or contact link sits in the same place on every page (WCAG 3.2.6, Consistent Help, new in 2.2). Check: compare the header and footer across pages.

### 2.3 Progressive enhancement (must)

**2.3.1 The page works with no JavaScript.** Content, links and forms read and submit without the engine. The engine only adds behavior to markup that is already there. Why: the page must work when a script fails to load, is blocked, or is slow; this is what the theme's design is built on (README: "the HTML is the contract"). Check: load each page with JavaScript disabled in the browser; every text and link is visible and every link goes somewhere.

**2.3.2 Components are plain markup first.** A site writes a component's markup with its `data-component` attribute (from `markup/reference.json`). The engine wires it. A site must not write its own script that copies a component's behavior (rule 4.1, section 3.2).

**2.3.3 Mark any framework island.** Only when a site uses React (not this output's rule; see scope), a React island carries `data-island` so the engine leaves it alone. Plain HTML sites have no islands.

### 2.4 Loading and performance (should; the thresholds are must-check goals)

Targets (web.dev, the 75th percentile of real visits): LCP at most 2.5 seconds, INP at most 200 milliseconds, CLS at most 0.1 (Core Web Vitals thresholds, section 1). Check with a real-browser run of each page, and record the numbers.

**2.4.1 Scripts are deferred.** `dist/marccent.js` is loaded as `<script type="module">` (deferred by default). Any other script uses `defer`. Never a blocking `<script>` in the head. Why: a module script does not block parsing; a blocking script delays the first paint and LCP. Check: the head of each page.

**2.4.2 CSS in the head, once.** Load `marccent.css` and the one design file (`designs/<id>.css`) as `<link rel="stylesheet">` in the head. Do not load `designs.css` (all designs) on a live site: it is large. Why: CSS blocks rendering; one file per design keeps the first paint small. Check: the network panel on a page load.

**2.4.3 Fonts.** The theme's font CSS (`dist/fonts/<id>.css`) already sets `font-display: swap` (checked in marccent-theme's `dist/fonts/archivo-black.css` and the others). Keep it. Preload only the one font the first screen needs, with `<link rel="preload" as="font" type="font/woff2" crossorigin href="...">` (web.dev, preload critical assets). Why: the text shows at once in a fallback font, then swaps. Check: the network panel shows the preloaded font first.

**2.4.4 Images have size and loading.** Every `<img>` has `width` and `height` (reserves its space; prevents CLS). Below-the-fold images use `loading="lazy"`. The largest first-screen image (usually the LCP element) uses `fetchpriority="high"` and no lazy loading. Why: web.dev Core Web Vitals (CLS and LCP). Check: the Lighthouse or DevTools LCP element on each page is the one meant to be first.

**2.4.5 Load only what the page uses.** A page does not load a design file, a font or a script it does not use. Why: every byte costs first paint. Check: the network panel; each file loaded is used by the page.

### 2.5 Dist delivery and versioning (must)

**2.5.1 Pin one tag.** A site pins exactly one marccent-theme tag (for example `v1.0.0-rc.27`) and every URL to the theme contains that tag or version. No `latest`, no branch name, no `master`. Why: a site must render the same after a theme release until someone decides to move it. Check: grep the site for `marccent` and read each URL.

**2.5.2 Decide: self-host or CDN (decision C1).** Two ways to deliver the tag's `dist/`:
- **Self-host** (recommended): copy the tag's `dist/` into the site's own static folder, under a versioned path such as `/static/marccent/v1.0.0-rc.27/dist/`. The site then loads from its own origin.
- **CDN**: the README's example uses jsDelivr (`cdn.jsdelivr.net/gh/marcoscenteno89/marccent-theme@<tag>/dist/...`). It is pinned by tag, so it is versioned, but the browser fetches code from a third party on every visit.

Until Marcos decides (section 4, C1), a site uses self-hosting; a site must not use `@latest` or an unpinned CDN.

**2.5.3 Integrity on the entry script and the stylesheets.** Each `<link rel="stylesheet">` and each entry `<script>` carries `integrity="sha384-..."` and `crossorigin="anonymous"` when loaded from another origin (MDN, SRI). Why: the browser refuses a file that changed. Limit: an ES module entry (`dist/marccent.js`) imports `dist/chunks/*.js`, and SRI on the entry does not cover the chunks it imports. Check the MDN SRI page for the current rule on module graphs before relying on it, and record the decision (C2). Until it is settled, pin the tag (2.5.1) and self-host (2.5.2).

**2.5.4 Compute hashes at copy time, not by hand.** The hash of each file is written by the copy script that puts the tag's `dist/` into the site, never typed by hand. Check: the script's output lists one hash per file.

**2.5.5 A new tag is a new path.** A site moves to a new tag by copying its `dist/` to the new versioned path, changing the URLs, checking the site (section 2.10), and then removing the old path. Never overwrite a path. Why: a cached old file must not be served under a new version's name.

### 2.6 Security headers and CSP (must)

These are set by the web server, not in the HTML (except CSP, which may also be a `<meta>` tag). Check: `curl -I` on each page, and the browser's Console for CSP errors.

**2.6.1 HTTPS and HSTS.** Serve over HTTPS only. Send `Strict-Transport-Security: max-age=31536000; includeSubDomains` once the site is HTTPS everywhere (web.dev security headers; OWASP).

**2.6.2 Content-Type sniffing off.** `X-Content-Type-Options: nosniff`.

**2.6.3 Referrer policy.** `Referrer-Policy: strict-origin-when-cross-origin` (or stricter).

**2.6.4 Framing.** `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`) to stop the page being framed by another site. The older `X-Frame-Options: DENY` does the same for old browsers.

**2.6.5 Permissions.** `Permissions-Policy` turns off features the site does not use (camera, microphone, geolocation, payment), for example `Permissions-Policy: camera=(), microphone=(), geolocation=()`.

**2.6.6 A strict CSP.** Script and style sources are named; no `'unsafe-inline'` for scripts; no `'unsafe-eval'`. A minimal policy for a page that loads its own `dist/`:

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'
```

Why: a strict CSP stops injected script (web.dev, strict CSP). The theme's engine does not call `eval` or `new Function` (checked in marccent-theme `core/`, `components/`, `lib/` on master). It does set some styles from script (`core/maps.js`, `element.style.cssText`); that goes through the CSSOM and is not blocked by `style-src`; verify it in the console. Two places break this policy and are decisions (section 4): the inline `<script>` that sets `window.marccentDefaults` (C3), and any `style="..."` attribute in the markup (C4).

**2.6.7 Forms post only to a known origin.** `form-action` names the one endpoint a form may post to (section 2.7).

### 2.7 Forms (must for any form)

**2.7.1 Each input has a label.** A `<label for>` (or an input wrapped in its label). The placeholder is never the only label. Why: WCAG 3.3.2 (Labels or Instructions) and 1.3.1. Check: axe, plus a tab pass.

**2.7.2 Errors are named and fixable.** On error, say which field is wrong and what to do; put the message next to the field and set `aria-invalid="true"` and `aria-describedby` to the message. Why: WCAG 3.3.1 (Error Identification) and 3.3.3 (Error Suggestion).

**2.7.3 No memory test to log in or submit.** A form must not require the visitor to solve a puzzle or remember a code it showed on another page, unless an alternative exists (WCAG 3.3.8, Accessible Authentication (Minimum), new in 2.2). A CAPTCHA needs an alternative. A challenge that needs no puzzle (for example a hidden field or a managed check) is fine.

**2.7.4 Autocomplete.** Inputs for name, email, address and phone carry the matching `autocomplete` value (WCAG 1.3.5, Identify Input Purpose).

**2.7.5 Redundant entry.** Do not ask again for information the visitor gave earlier in the same flow (WCAG 3.3.7, Redundant Entry, new in 2.2).

**2.7.6 Where a form goes.** Decision C5 (section 4). Until it is decided, a site has no form that sends data anywhere.

### 2.8 SEO basics (should)

- One `<title>` and one `<meta name="description">` per page, unique per page. The title is at most 60 characters and the description at most 160 (Marcos's limits, set 2026-12-01 for Rank Math in WP; use the same numbers here; decision C7 covers whether they are a Marccent rule for HTML).
- One canonical link per page: `<link rel="canonical" href="...">`, absolute.
- Real text for the content. Text that a script writes after load is not read by every crawler; put the text in the HTML.
- A `<meta name="robots">` only when a page must not be indexed. Do not set `noindex` by accident on a live site.
- Structured data (JSON-LD `<script type="application/ld+json">`) is a data block, not code: a CSP does not block it. Use it for organization and page data; check it with a structured-data validator before launch (not yet read; add its source here when used).

### 2.9 Caching (should)

- Versioned files (the tag path from 2.5.5) are safe to cache for a year: `Cache-Control: public, max-age=31536000, immutable`. Why: the path changes when the tag changes, so an old copy is never served by mistake.
- HTML pages (the files that name the versioned paths) are short-lived or revalidated: `Cache-Control: no-cache` (or a short `max-age`), so a new deploy shows at once.
- Fonts and images: long cache when versioned; the same rule as scripts.

### 2.10 Testing (must; the Marccent rule is in TESTING.md)

Run these before a site goes live and after every theme tag change (2.5.5):

1. The cases page of marccent-theme (`npm run cases`) for the components the site uses, at 375, 768 and 1280, in both colour schemes.
2. Playwright on each page of the site: no console errors, no horizontal scroll, no `serious` or `critical` axe violation (TESTING.md). Trace off unless a test fails (`--trace off`).
3. The keyboard pass (2.2.4) and the zoom pass: the page at 200 percent zoom loses no content (WCAG 1.4.10, Reflow).
4. The page with JavaScript off (2.3.1).
5. The headers and the CSP (section 2.6): `curl -I` and the console. Record the output.
6. A performance run (2.4) on each page, with the numbers written down.

Chrome checks (WORKING.md) cover the cases page on a local server; they do not replace Playwright, which is the check for widths and schemes.

---

## 3. How these rules map onto Marccent's architecture

**3.1 The theme is the core.** marccent-theme is vanilla JS only (PRODUCT-LINE.md 4.11, Marcos 2026-11-28): no React in the theme. The dist's engine is plain JS; an HTML site needs no framework.

**3.2 A site writes markup, never code of its own for the look or behavior.** PRODUCT-LINE.md 4.1 forbids `site.css` rules, inline `<style>`, and site JS for a page's look or behavior. An HTML site therefore has: its HTML, its content, its settings (the tokens and the design choice, rule 4.3), and the theme's files. A site that needs a new look is a theme issue (rule 4.2), never a stylesheet in the site.

**3.3 Tokens are the site's settings.** The site sets its palette, fonts and spacing through the theme's tokens and `window.marccentDefaults` (README, "Any page"). The loader itself is the decision C3.

**3.4 Layout belongs to the container.** The width rule (PRODUCT-LINE.md 4.9) applies: a component sets no width and no outer margin. The site's layout (a grid, `.wrap`, a column) sizes it. A site never sets the width of a component with its own rule.

**3.5 Versions.** One tag per site (2.5.1). The current tag is the one in marccent-theme's `package.json` version, pushed as a tag: at the time of writing, `v1.0.0-rc.27` is on master (checked with `git ls-remote --tags`). Moving a site to a tag follows PRODUCT-LINE.md 4.4 (release first, then each project moved, rebuilt and checked).

**3.6 `dist/` in git.** The README's release steps still say to commit `dist/` (README, "Releases"). A 2026-12-06 decision says to stop committing `dist/` (task 031, blocked until rc.27 is tagged). Those two cannot both hold: a site pinned to a tag needs `dist/` at that tag (self-hosting in 2.5.2 copies it from there). Section 4, C1 and C2, asks Marcos which one holds.

**3.7 The site's markup is checked by the cases.** Each component's HTML is in `markup/reference.json`; the HTML site's markup is the same HTML (PATTERN-LIBRARY.md: "html / static: the HTML source is the output"). The conformance check covers components; it does not check a page's own structure. The checks in 2.1 and 2.10 do.

**3.7a Orbit `start` does not apply with `sync`.** An Orbit with `sync` (the clock's rings) picks the item from the time of day, `floor(local time / interval) mod count`, at each tick. Its `start` setting is ignored: the engine picks the clock's item on load, in place of the item `start` marked. Check: the e2e test "orbit sync" in marccent-theme's `tests/e2e/orbit.spec.mjs`.

**3.8 marccent-html (the plain HTML site).** Inactive (PRODUCT-LINE.md 3.5; SITES.md). Its pin is "to confirm" (projects.json). Its checkout (`marccent-html`) is not in this container, and it has no origin remote here, so this document could not read its code or its own docs. Its rules must be checked against its checkout before work on it starts (section 4, C8).

---

## 4. Where the rules conflict with Marccent decisions, and what Marcos decides

Each item names the rule and the fact. Until Marcos decides, the Marccent rule holds and the item is listed here.

**C1. Self-host the dist or use the jsDelivr CDN (2.5.2).**
Fact: the theme's README example loads the dist from jsDelivr. Recommendation: self-host, because the browser then fetches no code from a third party, the CSP stays `'self'` (2.6.6), and a copy is never lost if the CDN is down. Decision needed (Marcos).

**C2. Does `dist/` stay in git? (3.6)**
Fact: README "Releases" says to commit `dist/`. The 2026-12-06 decision says to stop; task 031 waits for rc.27 to be tagged, and rc.27 is tagged (`237f3358`). Logic: a site pinned to a tag needs `dist/` at that tag, so stopping the commit means a tag has no `dist/`, and self-hosting and the CDN both break. Decision needed (Marcos): (a) keep committing `dist/` (the README stands, task 031 is cancelled), or (b) stop, and publish `dist/` some other way (a release asset or a build step in the site's copy script). Recommendation: (a) until (b) has a working release process.

**C3. The inline `window.marccentDefaults` script vs a strict CSP (2.6.6, 3.3).**
Fact: `lib/defaults.js` reads `window.marccentDefaults` before the engine runs, so the site must set it in an inline `<script>`. A CSP with no `'unsafe-inline'` blocks that script. Options: (a) a hash in `script-src` for that one script (a site-level stopgap, no theme change); (b) a theme ticket: the engine reads the defaults from a `<script type="application/json">` data block, which no CSP blocks; (c) allow inline scripts (weakens the CSP). Recommendation: (a) now, and (b) as a theme ticket, so the stopgap is removed when the ticket ships (PRODUCT-LINE.md 4.2). Decision needed (Marcos).

**C4. Inline `style="..."` attributes in the markup (2.6.6).**
Fact: a `style` attribute in HTML is blocked by a `style-src` without `'unsafe-inline'`. Not verified: whether `markup/reference.json` contains `style=` attributes. The rule 4.1 check in TESTING.md (CSS check, task 009) says inline styles are warn-only. Action for Code (not Hub): grep `markup/reference.json` for `style=`. Decision needed (Marcos) if any are there: allow `'unsafe-inline'` for styles, or move them to classes.

**C5. Where a site's form posts (2.7.6).**
Fact: the HTML output has no server and no admin (PRODUCT-LINE.md: html is not a CMS Output). A form needs a destination, and any bot check needs a provider. Options: (a) a form service the site names in `form-action` and `connect-src`; (b) a Marccent endpoint; (c) no forms on HTML sites. Decision needed (Marcos).

**C6. WCAG 2.2 AA as the site standard (2.2 intro).**
Fact: the Marccent gate (TESTING.md) is axe `serious` and `critical` only. WCAG 2.2 AA is the standard the rules in 2.2 use. Recommendation: make AA the written target for every site, with the axe gate as the check. Decision needed (Marcos): a rule, or a guideline.

**C7. SEO limits for HTML sites (2.8).**
Fact: title 60 and description 160 come from the WordPress decision (Rank Math, 2026-12-01). Decision needed (Marcos): the same limits for every site, or per output.

**C8. marccent-html's own rules (3.8).**
Fact: its checkout and pin are not available to this document. Decision or action needed: someone with the checkout (Code, in marccent-html) checks this document against it, and lists any rule it breaks here. Until then this document is not checked against that site.

**C9. Scope of the Next app (marccent/next, output `html`).**
Fact: the Next app is also output `html`, but it uses React, which rule 4.11 allows only in a site, not in the theme. The no-build rule (2.5) and the CSP rules (2.6) apply differently to it. Decision needed (Marcos): this document covers plain HTML only (recommended), or it covers both.

---

## 5. Checklist for an HTML site change (for Code and for review)

- [ ] `<html lang>`, one `<h1>`, landmarks and heading order are right (2.1).
- [ ] Every class in the page exists in the theme (2.1.4).
- [ ] Every control has a name, a visible focus, and a 24 by 24 target (2.2.1 to 2.2.3).
- [ ] The keyboard reaches and leaves every control and overlay (2.2.4).
- [ ] The page works with JavaScript off (2.3.1).
- [ ] Scripts are deferred; CSS is one file per design; fonts swap; images have sizes (2.4).
- [ ] One pinned theme tag, self-hosted or as decided in C1, with integrity where decided (2.5).
- [ ] Headers and CSP are set and the console shows no CSP error (2.6).
- [ ] Every form has labels, error text and an endpoint decided in C5 (2.7).
- [ ] `npm run cases` and Playwright (TESTING.md) pass at 375, 768 and 1280 in both schemes, and axe reports no serious or critical violation.
- [ ] No conflict C1 to C9 is broken without Marcos's decision (section 4).

---

Give to: Marcos. Decisions needed in section 4 (C1 to C9); C2 blocks the self-host plan. Review and merge: Hub (merge gate, marccent-theme master). Code: no task is created by this PR (per the request: marccent-theme first).
