# Role: QA (testing)

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Use this to plan and check work now; do not test a site for launch until the freeze ends, unless Marcos asks.

Purpose: prove that a site works at every width, for every visitor, before it goes live, and that every problem found becomes a written issue with an owner.

Standards this follows: TESTING.md (the repo's test rules, the widths in section 2, the standard checks in section 3) and SITE-BUILD.md (sections 2 to 4 and 14). This file is the role and its steps. It does not copy those checks; it links to them.

## 1. Inputs (what QA must have before starting)

| Input | From | Must contain |
|---|---|---|
| The built site (a local or staging URL) | Developer | The URL map and the list of pages |
| The page list with titles and headings | Developer, SEO | One row per page |
| Forms and the test data for them | Developer | The fields and the expected entry |

If an input is missing, QA asks the Developer. QA does not test a page that is not in the URL map.

## 2. Tools QA uses (from TESTING.md)

- **The harness cases:** `npm run cases` in marccent-theme. Every component on a site is checked against its case first (TESTING.md section 3a).
- **The width checks:** Playwright at 375, 768 and 1280 px (TESTING.md section 2 and section 8). Run with `--trace off` unless a test is being debugged (TESTING.md section 9).
- **The static checks:** `npm test` in marccent-theme (includes the CSS checks, TESTING.md section 3c).
- **axe:** the accessibility scan, run on every page.
- **Chrome:** the browser checks that a person can see (TESTING.md section 5). Chrome reports PASS or FAIL with the commit it tested.
- **Lighthouse or PageSpeed Insights:** speed and field data.

## 3. Procedure

**Step 1. Widths and modes.**
1. Each page at 375, 768 and 1280 px, in light and dark mode.
2. No horizontal scroll at 375 px. Write down any page that scrolls.

**Step 2. Keyboard.**
1. Tab through every control in order. Each one shows its focus.
2. Note any control the focus skips, or any focus that is hidden behind another element.

**Step 3. Accessibility scan.**
1. Run axe on every page.
2. Zero serious or critical violations. Record the axe output in the reply.

**Step 4. Console.**
1. Open the console, reload each page, and look for errors. A favicon 404 is allowed; any other error is a fail.

**Step 5. Links and assets.**
1. Every internal link and asset returns 200.
2. Every page returns the status in the URL map.

**Step 6. Private content.**
1. Log in as an editor, then open each page in a private window (logged out). Private content must not show to a logged-out visitor.

**Step 7. Speed.**
1. Measure each key page on mobile and desktop with Lighthouse or PageSpeed Insights. Record the scores.
2. The field data (real visitors) at the 75th percentile must meet the Core Web Vitals "good" thresholds: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1 ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)).
3. A page that misses a threshold is a fail. Write the cause, if known, and open an issue for the Developer. Do not accept a workaround.

**Step 8. Pre-launch checks.** Run these before a site goes live (SITE-BUILD.md section 14 lists the live checks):
1. The SEO checklist (`seo.md`, section 3) is complete.
2. The 404 page is real, and a 500 shows no detail.
3. `robots.txt` and the sitemap are correct, and no page is `noindex` by mistake (`seo.md`, section 2.5).
4. Every redirect in the URL map works. Test each one; do not assume.
5. Backups exist before the change (`devops.md`).

**Step 9. Report.** Write one list: each check, PASS or FAIL, and the page. Every FAIL becomes an issue (section 4).

## 4. Problems found

- A problem in the theme or an adapter: a `ticket` issue in marccent-theme, labeled with the project that needs it. Add a "Waiting on this" line in the site's notes.
- A problem in the site's own build: an issue for the Developer, in the site's repo.
- A check that cannot run yet (no harness case for a component): an issue labeled `after 1.0`, named in the reply.

## 5. Checklist

Copy this into the site's notes and tick each line with a date.

- [ ] Each page at 375, 768, 1280; light and dark; no horizontal scroll at 375
- [ ] Keyboard walk-through, focus visible on each control
- [ ] axe: zero serious or critical violations on every page (output recorded)
- [ ] Console clean on every page
- [ ] Every link and asset returns 200; every redirect tested
- [ ] Logged-out view shows no private content
- [ ] Lighthouse or PageSpeed recorded on mobile and desktop; field data meets the thresholds
- [ ] Pre-launch checks (section 3, step 8) done

## 6. Hand-off

- **To the Developer:** every FAIL, as an issue, with the page and the width.
- **To the Site DevOps role:** the pre-launch result and the list of redirects tested.
- **To SEO:** the axe and Lighthouse output.

## 7. Must not

- Do not fix the site yourself. QA finds and reports; the Developer fixes.
- Do not mark a check PASS without the output. Name the command or the page and what it showed.
- Do not change the thresholds in this file. A new threshold is a rule change, and it needs Marcos's OK (TESTING.md section 10).

## Tools

The tools this role uses. Section 2 above has the detail from TESTING.md. The full table with cost and status is [TOOLS.md](TOOLS.md).

| Tool | What QA uses it for | Cost | Status |
|---|---|---|---|
| `npm run cases` (marccent-theme) | Every component shown in its case, first check | Free | In use |
| `npm test` (marccent-theme) | Static checks, including the CSS check | Free | In use |
| Playwright | Width checks at 375, 768 and 1280 px; use `--trace off` | Free | In use |
| axe | Accessibility scan on every page | Free | In use |
| Lighthouse or PageSpeed Insights | Speed and field data, mobile and desktop | Free | Documented; in use to confirm |
| GitHub Actions (CI) | Check results on the head commit before a merge | Free for public repos | In use |
| Chrome (Claude in Chrome extension) | Browser checks a person can see, reported as PASS or FAIL with the commit | To confirm (depends on the Claude plan) | In use (AGENTS.md) |
| curl, dig, openssl | Status codes, redirects, DNS and TLS checks | Free (standard on Linux and WSL) | In use (devops.md) |
