# Task 026.5: 375, 768 and 1280 px results for accordion, nav and slider-pager

Refs #578, part of #569, refs #319. Docs only: this file records test runs and changes no code.

Tested head: `7da7a72` on `claude/026-slider-pager` (PR #321, task 026.4), checked 2026-12-06.

## Command

Run from a checkout of `7da7a72`, once per width (Playwright project `phone` = 375 px, `tablet` = 768 px, `desktop` = 1280 px):

```
npx playwright test -c <run config> tests/e2e/accordion.spec.mjs tests/e2e/tab-bar.spec.mjs tests/e2e/step-bar.spec.mjs \
  tests/e2e/radial-menu.spec.mjs tests/e2e/dock.spec.mjs tests/e2e/slider-pager.spec.mjs tests/e2e/carousel.spec.mjs \
  --trace off --project=<phone|tablet|desktop>
```

The width is set by the Playwright project, not by the spec files. The specs take no width of their own. Light and dark
are both inside each spec (`checkComponent` runs each case in both colour schemes), so the table splits them by name.

The run config is the repo's `playwright.config.mjs` with the same three projects, and it starts its own cases server on
port 4199 from the checkout with `reuseExistingServer: false`. It was needed because port 4173 was already held by other
`cases` servers on this machine, so the repo config could have tested a server from another checkout. No spec file was changed.

## Results (counts from the list reporter's output, 2026-12-06)

Each cell is the number of passing tests. Failures: 0 at every width.

| Part | Spec | 375 px light / dark / other | 768 px light / dark / other | 1280 px light / dark / other |
|---|---|---|---|---|
| Accordion | accordion | 1 / 1 / 1 = 3 | 1 / 1 / 1 = 3 | 1 / 1 / 1 = 3 |
| Nav | tab-bar | 1 / 1 / 1 = 3 | 1 / 1 / 1 = 3 | 1 / 1 / 1 = 3 |
| Nav | step-bar | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 |
| Nav | radial-menu | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 |
| Nav | dock | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 | 1 / 1 / 0 = 2 |
| Slider-pager | slider-pager | 2 / 2 / 0 = 4 | 2 / 2 / 0 = 4 | 2 / 2 / 0 = 4 |
| Carousel (shared pager) | carousel | 1 / 1 / 10 = 12 | 1 / 1 / 10 = 12 | 1 / 1 / 10 = 12 |
| **Total** | | **28 passed, 0 failed** | **28 passed, 0 failed** | **28 passed, 0 failed** |

"Other" is the spec's own tests (not per colour scheme). Carousel's 10 are the `apg carousel` tests in its spec file.
Their titles name widths such as "1936 px" and "541 px": those are the test's own sizes inside the spec, and the
`phone`/`tablet`/`desktop` project is the viewport the run used.

## Command output (last line of each run)

```
375 px (phone):     28 passed (38.6s)   exit 0
768 px (tablet):    28 passed (45.1s)   exit 0
1280 px (desktop):  28 passed (33.3s)   exit 0
```

## Not checked

- The 768 and 1280 px screenshots were not looked at by eye in this run. The runs check markup, console errors, horizontal scroll and axe, not the look.
- `npm test` on `7da7a72` was not run here; this file is the only change on this branch.
- Standalone slider-pager count stays blank in its case (open point in PR #321 and task 026, rule 8). Not a failure here.
