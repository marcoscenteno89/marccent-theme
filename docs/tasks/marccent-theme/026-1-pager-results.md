# Task 026.1: Playwright results for the shared pager helper (PR #584)

Refs #1121, closes nothing. Docs only: this file records a test run and changes no code.

Tested head: `3f2e934e57c83f32987c92368d6b9a81e4153157` on `agentq/issue-574` (PR #584, task 026.1, closes #574), checked 2026-12-17.

## Result: PASS

Light and dark are both inside each spec (`checkComponent` runs each case in both colour schemes). The carousel walks
(Next and Previous at each width) are in `tests/e2e/carousel.spec.mjs`; the slider-pager cases are in
`tests/e2e/slider-pager.spec.mjs`.

| Width (Playwright project) | Specs | Result |
|---|---|---|
| 375 px (`phone`) | carousel + slider-pager | 16 passed, 0 failed |
| 768 px (`tablet`) | carousel + slider-pager | 16 passed, 0 failed |
| 1280 px (`desktop`) | carousel + slider-pager | 16 passed, 0 failed |

## Command

Run from a checkout of `3f2e934`, one width per run, with a config that differs from the repo's `playwright.config.mjs` only in:
the cases server port (4199, not 4173) and `reuseExistingServer: false`. Port 4173 was held by another checkout's
`cases` server, and the repo config reuses any server on its port, so it would have tested that server, not this head.

```
npx playwright test -c playwright.run-1121.config.mjs tests/e2e/carousel.spec.mjs tests/e2e/slider-pager.spec.mjs \
  --trace off --project=<phone|tablet|desktop> --workers=1 --reporter=list
```

## Output (last line of each run)

```
375 px (phone):     16 passed (38.1s)   exit 0
768 px (tablet):    16 passed (3.6m)    exit 0
1280 px (desktop):  16 passed (52.0s)   exit 0
```

Per-test lines are in the run output (carousel: 12 tests, including the Next/Enter test and the walks at 375, 768, 1280, 1936 px and the
541 and 600 px containers; slider-pager: 4 tests, light and dark for "in a bar" and "compact"). Every line shows ✓.

## Earlier attempts (not evidence)

- Runs in parallel on port 4173 failed with `ERR_CONNECTION_REFUSED`, and the 1280 px run timed out in
  `Tearing down "context"`. Both came from the shared port and machine load (load average 80 to 175 on 24 cores).
  The results above are from one-worker runs on port 4199.
- One 375 px test timed out once under load (`carousel, light › three slides`, 30 s). The whole 375 px project was rerun and passed.

## Not checked

- Visual check of the screenshots: not done. These runs check markup, console errors, horizontal scroll, axe and the walks, not the look.
- `npm test` on the PR head was not run here; it is run on this branch, which contains only this file.
- The Chrome task (`docs/tasks/chrome/019-carousel-pager-pr-584.md (removed 2026-12-24)`) names head `e923f13`; this run is on `3f2e934`, the current PR head.
