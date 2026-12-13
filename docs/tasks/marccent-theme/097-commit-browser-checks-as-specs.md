# Task 097: Commit the no-login browser checks as Playwright specs in tests/e2e so CI runs them
Status: open
Repo: marccent-theme
Issue: #802
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
The browser checks in tasks 080 to 096 run by hand today. Commit them as Playwright specs under `tests/e2e/`, so CI runs them on every PR and the queue agents only need to read the result.

## Steps
1. Add one spec per cases-page check: `tests/e2e/browser-checks/<name>.spec.mjs`. Each spec opens the cases page, sets the width (375, 768, 1280) and the colour scheme (light, dark), runs axe, and fails on any axe violation or console error.
2. Start with the calendar (task 096 is the master check): its spec is the first one.
3. Add the new specs to the existing e2e script in `package.json`. Do not remove or skip existing tests.
4. Run `npm test` and the new specs; record the output in the PR body.

## Pass when
The new specs pass on master and on one open PR head, and `npm test` is green.

## Fail when
Any existing test is skipped or changed to pass. Any new spec that fails on master without a tracked issue.

## Report to
Marcos (in the PR body).

## Carried findings: test cases to add (Hub, 2026-12-13)
These are the unchecked items from the chain of Chrome reports (#485, #494, #497, #511, #525 and their follow-ups #529, #546, #553, #513, #531, #552, #516, #536, #556, #530, #540, #548). Each case is one Playwright test in `tests/e2e/browser-checks/`, at 375, 768 and 1280 wide and in light and dark, with axe and console checks where the case says so. Timed cases use real waits, not single reads. Use the IDs in PR and issue comments.

- **C1 Orbit cadence and holds.** The lit item moves on about every 4 seconds. It holds for 9 seconds while the pointer is over the Orbit, while an item has Tab focus, and while the Orbit is off screen, and moves on within 5 seconds after each ends. With reduced motion it stays still. (#485, #529, #553)
- **C2 Orbit step 2.** The lit item moves from Plan to Build, then Launch, after about 12 seconds. (#546)
- **C3 Clock cases (digital and flip faces).** At 375, 768 and 1280 in light and dark: no horizontal scroll, no console errors, no clipped digits, no overlap. (#494, #513, #531, #552)
- **C4 Flip face 24-hour digits.** At 1936, 1442, 375, 768 and 1280: the six digits and two colon dots are drawn after the 2-second settle and match the local time. A digit that reads as 1 or 8 at 1442 dark is a failing read, so the check must compare against the time text, not the image. (#531, #552)
- **C5 Analog face.** At 375, 768 and 1280, light and dark: marks, hands and rim are inside the rounded square, and the top rim is on screen. (#531, #552)
- **C6 Digital clock first read.** Right after reload, before any scroll, the digital clock's text is not blank and its datetime is set. Today it is a single space with an empty datetime. Marcos decides whether this is a fail; the test records it either way. (#536, #556)
- **C7 Clock seconds on the boundary.** Over a 60-second wait with at least 10 timed samples, each displayed second changes within 50 ms of the whole second, and no sample shows the previous second. (#497, #516, #536, #556)
- **C8 Countdown.** Counts 5, 4, 3, 2, 1, 0 at one-second steps. The number fits its box on one line at 375, 768 and 1280. (#511, #530)
- **C9 Parallax.** Moves on scroll, no horizontal scrollbar at 375, 768 and 1280. Its translate depends only on the current scroll position: the same position gives the same value after a fresh load and after scrolling back. Today it reads 79.8 px after a fresh load and 4.6 px after scrolling back. (#511, #530)
- **C10 Scenery.** The ground meets the card's bottom border with no band: measured gap is 0 px. Today the gap is 17.3 px at 1442 dark (16 px padding plus 1.33 px border), and a 12 px band at 1936 light. Run light and dark, and 375, 768 and 1280 for horizontal scroll. (#511, #525, #540, #548)
- **C11 Animation picker.** First check whether the cases page renders the picker at all. If it does not, the result is BLOCKED, not FAIL. The #525 report calls it FAIL (it saw only the "snow" and "fire in its own colors" labels). The #548 report calls it BLOCKED. When it renders: a 16:9 stage with the name over it, cards about 160 px tall, the picked card with a primary-coloured border, and a gradient Play button. (#525, #540, #548)
- **C12 Widths for #animation and #scenery.** Only 1936 px was run. Run 375, 768 and 1280 too, for single-column cards, the sideways carousel, and horizontal scroll. (#525, #548)

Open tasks that are not carried here: #498 (HexFlip hover, follow-up to #391) and #627 (code-tabs onChange, follow-up to #611). Both stay open as their own tasks.
