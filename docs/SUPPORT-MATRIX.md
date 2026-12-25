# Support matrix (PROPOSAL, 2026-12-11)

**Summary:** This file lists what Marccent declares it supports (Node, WordPress, PHP, browsers, screen widths), where each value is written down, and whether a check runs it.

Status: proposal by Hub, for Marcos. It is a rule once merged, so it takes effect only when Marcos OKs this PR (AGENTS.md, merge gate item 6). Every value in Part 1 was read from the file named in its row on 2026-12-11. Nothing in Part 1 is a promise yet: Part 2 holds the choices Marcos must make.

## Part 1: What the repo declares now

| Area | Declared value | Where it is written | Run by | Checked in this repo? |
|---|---|---|---|---|
| Node.js | 22 | `.github/workflows/ci.yml`, `actions/setup-node` with `node-version: 22` (both jobs) | CI `check` and `e2e` jobs | Yes |
| npm packages | Locked by `package-lock.json` | repo root; CI uses `npm ci` | CI | Yes |
| Node engine field | None | `package.json` has no `engines` field | n/a | Yes (absent) |
| Playwright | `@playwright/test` 1.65.1 | `package.json` `devDependencies` | CI `e2e` job (`npm run e2e`) | Yes |
| axe accessibility engine | `@axe-core/playwright` 4.14.1 | `package.json` `devDependencies` | Playwright tests | Yes |
| Browser in automated tests | Chromium only | `playwright.config.mjs` (`browserName: 'chromium'`); CI installs `chromium` only | CI `e2e` job | Yes |
| Screen widths | 375 × 812 (phone), 768 × 1024 (tablet), 1280 × 800 (desktop) | `playwright.config.mjs` `projects` | Every e2e test runs at all three | Yes |
| Server for tests | `npm run cases` on port 4173 | `playwright.config.mjs` `webServer` | CI `e2e` job | Yes |
| WordPress | 6.9 | `docs/TESTING.md` section 3b: the private-field test runs on WordPress 6.9 | CI of marccent-content (the `private-where` job), not this repo | No: this repo has no WordPress test |
| PHP | 8.0 and 8.3 (lint job) | `docs/tasks/marccent-content/002-ci-private-field-tests.md` says the existing lint job runs these | CI of marccent-content | No: the workflow file is not in this repo, so this is taken from a task text |
| React (optional peer) | React 18 or 19 | `package.json` `peerDependencies` (optional) | none in CI | Yes. This goes away with the vanilla JS migration (the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24)) |
| Marccent Blocks (WP plugin) | Pinned at a theme tag | `docs/RELEASES.md` "What a dependent does" | `npm run status` | Partly: the WordPress plugin header is in marccent-blocks, not here |
| Native form attributes (Field) | `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete`, `inputmode`; the `:user-invalid` style | `markup/settings.json` (Field), `scripts/markup-renderers/forms.mjs`, `styles/components/form.css` | `tests/e2e/field.spec.mjs` (Playwright, Chromium only) and `npm test` (markup check) | Yes. Accepted 2026-12-25 (Marcos, Part 2 Q6). Firefox and WebKit are not run yet (Q1) |

**Declared but not checked by any test in this repo:** WordPress version range, PHP version range, the browsers Firefox and Safari, and every host's PHP and WordPress versions (`docs/SITE-BUILD.md` section 11 says a site's host must match its plugin headers).

## Part 2: Decisions

Marcos decided on 2026-12-11 ("accept all 8"). Each answer below is the recommended option he accepted.

- **Q1 (browsers): option B.** Firefox and WebKit are added to the Playwright run, then the matrix promises them. Code task: issue #744 (`docs/tasks/marccent-theme/070-playwright-firefox-webkit.md`).
- **Q2 (WordPress): option B.** The lowest version the plugin headers name, and 6.9, both tested. The headers are in marccent-blocks, marccent-content and marccent-wp. Each of those repos needs its own CI job for the floor. Not yet written as a task.
- **Q3 (PHP): 8.1 to 8.3.** Marcos's answer, typed on 2026-12-11 ("PHP 8.1 to 8.3"). This replaces the matrix's earlier 8.0 and 8.3 recommendation.
  - Gap, stated plainly: marccent-content's lint job (`.github/workflows/ci.yml`, matrix `php: ['8.0', '8.3']`, read 2026-12-11) runs 8.0 and 8.3. It does not run 8.1 or 8.2. So the promised range has two versions with no test, and it has one tested version (8.0) outside the promise. A CI change in marccent-content would fix this. Not yet written as a task; it is in another repo, so Marcos decides when it goes out.
- **Q4 (Node engines field): option A.** Code task: issue #745 (`docs/tasks/marccent-theme/071-package-engines-node-22.md`).
- **Q5 (hosting): open.** Not part of the eight. Still Marcos's decision.

- **Q6 (native form attributes): accepted.** Marcos, 2026-12-25 (card "Approve these five technical answers together?", answered "Approve all five"): `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete`, `inputmode` and the `:user-invalid` style are supported. A Field declares them in `markup/settings.json`; the browser checks them with no script. The browser check is in Chromium only, so the promise covers Chromium until Q1 is decided.

Until the Code tasks above are merged, the matrix is not yet true. No page or doc may claim the support before then.

**Q1. Which browsers does Marccent promise?**
- A. Chromium only, and say so: "tested in Chromium" (matches today).
- B. Add Firefox and WebKit (the Safari engine) to the Playwright run, then promise the current release of Chrome, Edge, Firefox and Safari. Code task in marccent-theme. **Recommended:** exit criterion 13 says CI runs the matrix, and only B makes that true.
- C. Promise no browser list yet.

**Q2. Which WordPress versions does Marccent promise?**
- A. 6.9 only: the version CI runs today.
- B. The lowest version the plugin headers say (to be read from marccent-blocks, marccent-content and marccent-wp), and 6.9. CI runs both. **Recommended:** it tests the floor and the version we run.
- C. Wait for WordPress 7.1 before deciding. The hosting plan links its requirements (`docs/plans/hosting-options.md`). Not recommended: it leaves the matrix empty for longer.

**Q3. Which PHP versions does Marccent promise?**
- A. 8.0 to 8.3, as the lint job runs them today. **Recommended:** it matches CI and needs no new job.
- B. 8.3 only, raising the floor. Needs the plugin headers to change too.
- C. No PHP version until the plugin headers are read. Not recommended.

**Q4. Does `package.json` declare Node 22?**
- A. Add `"engines": { "node": ">=22" }`. Code task. **Recommended:** the declaration matches CI, and an install on an older Node fails early.
- B. Leave it out, and keep Node 22 only in CI.

**Q5. Which WordPress host is used for a site?** This is open (`docs/plans/hosting-options.md`). Each host's PHP and WordPress versions must match the plugin headers (`docs/SITE-BUILD.md` section 11). Decide the host before any site is launched. Owner: devops.

## Who keeps this file true

- **Owner:** devops (`docs/roles/devops.md`) for the release and CI part. Developer (`docs/roles/developer.md`) for the plugin headers.
- **Check:** when any value in Part 1 changes (a CI file, `package.json`, `playwright.config.mjs`, a plugin header), the same PR updates its row. Hub checks this at merge (AGENTS.md, merge gate item 2).
- **Not yet built:** a CI step that prints this table from the files. Until then, the check is a human read of the rows above.

Related: `docs/TESTING.md` (the commands and the widths), `docs/RELEASES.md` (the tags that consumers pin).
