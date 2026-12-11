# Task 079: gauge live value, radar labels past the axis ends, date-time twin (carry from #641)
Status: open
Repo: marccent-theme
Issue: #782 (Refs #782; #641 closes when this lands)
Branch base: master (start only after #617 and #620 are merged; see Blocked by)
Give to: Code in marccent-theme
Blocked by: #617 (task 030.1, gauge and radar) and #620 (task 030.5, pagination) must merge first
Needs Marcos: none

## Why this task exists

PR #641 (task 030, head `cb62c2e`) does five twins. The other PRs carry the same work in smaller pieces:
- #617 (task 030.1): gauge and radar. Open.
- #619 (task 030.3): contact. Merged 2026-12-10. Nothing to carry.
- #620 (task 030.5): pagination. Open.
- date-time: no open issue or PR. Only #641 has it. It is carried here.

Compared on 2026-12-11, the parts of #641 that #617 and #620 do not have are:
1. `core/gauge.js`: #641 keeps the gauge's value live with a `MutationObserver` on `aria-valuenow` and `aria-valuemax`. #617 sets the value once, on setup.
2. `core/radar.js`: #641 places each axis label past the end of its axis (with `text-anchor`). #617 draws the shape only.
3. `core/date-time.js`, and the React attributes that feed it: #641 only.

Per the duplicate rule, #617, #619 and #620 are the originals and stay. This task writes the extra behavior on top of them.

## Goal

After #617 and #620 are on master, add to master: (1) the live gauge, (2) the radar labels past the axis ends, (3) the date-time twin. Nothing else from #641.

## Read first

1. `git fetch origin pull/641/head` and use `FETCH_HEAD` (it is `cb62c2e` at the time of writing). Read:
   - `git show FETCH_HEAD:core/gauge.js`
   - `git show FETCH_HEAD:core/radar.js`
   - `git show FETCH_HEAD:core/date-time.js`
   - `git diff origin/master FETCH_HEAD -- components/ui/radar.js components/ui/date-time.js components/ui/gauge.js core/components.js`
2. `core/ring.js` on master (the helpers `fraction`, `angle`, `polar`). Use them; do not write polar or clamp math.

## Exact steps

1. Branch from master, after #617 and #620 have merged: `claude/079-gauge-radar-date-time`.
2. **Gauge.** Replace `core/gauge.js` on master with the version in `FETCH_HEAD` (the `fill` function and `setupGauge` with `MutationObserver`). Keep the rule that the markup stays as the server wrote it. Its teardown returns `() => watch.disconnect()`.
3. **Radar.** Take the label placement from `FETCH_HEAD:core/radar.js` (the `at`, `radius`, and the `labels.forEach` block that sets `x`, `y` and `text-anchor`). Keep the shape code from #617 on master. The two must produce one function `setupRadar(svg)` that does both. Read `components/ui/radar.js` on `FETCH_HEAD` for the `data-maximum` attribute: #641 adds it to the svg. Apply that one-line change to `components/ui/radar.js` on master too, then run `npm run markup` so `markup/reference.json` gets the attribute.
4. **Date-time.** Copy `core/date-time.js` from `FETCH_HEAD` as it is. Copy the React attribute changes from `components/ui/date-time.js` (the diff above) into master's file: `data-value`, `data-show`, `data-locale`, `data-time-zone`, `data-end`, `data-now`, for single, relative and range. If `core/components.js` on `FETCH_HEAD` has a `define('date-time', ...)` line and master does not, add that same line. Do not copy the rest of `core/components.js` from #641.
5. **Do not copy** from #641: `core/contact.js` (#619 is on master), `core/pagination.js` (#620 is in its own PR), `core/code-tabs` or any graph file (not in task 030).
6. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Then run the unit test for the ring helpers: `node --test tests/unit/ring.test.mjs`. Paste its pass count.
7. Do not hand-edit `dist/`, `markup/reference.json` or `markup/settings.json`. The scripts write them.

## Checks

- `npm test` passes.
- `node --test tests/unit/ring.test.mjs` passes.
- `npm run cases`: the gauge, radar and date-time cases work at 375, 768 and 1280 px, light and dark. In the radar case, each axis label sits outside the shape, at the end of its axis. In the date-time cases, the text matches `data-value`. Playwright and axe (serious and critical) pass for each.
- Gauge check, in the browser console on the cases page: `document.querySelector('[data-component="gauge"]').setAttribute('aria-valuenow', '50')` changes `--gauge-value` on that element to `0.5` (when max is 100). Paste what the console prints.

## Done when

- The three behaviors are on master in `core/` and in `dist/marccent.js`.
- The PR body names what it took from #641 (the three items), what it left out (contact, pagination, code-tabs, graph), and says `Closes #782`.
- Hub closes #641 after this PR merges, with a comment pointing to the merge. The PR body says `Refs #641`.

## Notes

- #641's PR body says "2 of 7 not done" (code-tabs and graph). Task 030 lists six components, not seven, and graph is not in its list (task 064 dropped graph). The two counts do not match. Code-tabs and graph are not part of this task.
- If the markup for date-time on master already has the attributes, say so in the PR body and copy only the core file.
