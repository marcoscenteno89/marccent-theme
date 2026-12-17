# Task 206: the gauge uses a native progress element (replaces the role=meter div)

Status: blocked
Repo: marccent-theme
Issue: none (Hub opens one with label `code`, `project: marccent-theme`, milestone 1.0, when this file merges)
Branch base: master (after task 135 is merged; see Blocked by)
Give to: Code in marccent-theme
Blocked by: task 135 (Gauge speedometer settings, PR #1090, issue #1089). Do not edit task 135.
Needs Marcos: the sweep and start angle card (still open): keep the `--gauge-sweep` and `--gauge-start` settings, or remove them as PR #641 did. Do step 1 first; the answer to that card decides step 4.

## Decision (Marcos, 2026-12-17, typed in the project thread: "gauge uses <progress> and its properties")
The gauge outputs a native `<progress>` element and reads its `value` and `max` attributes. This is rule 13 (native HTML first; JS only adds what HTML lacks). This task replaces the earlier plan to use `<meter>` (the old version of this file, and decision D-030, which kept the role=meter div). The docs did not record the progress decision before this task; this task records it.

## Goal
The gauge renders `<progress>` in place of `<div data-component="gauge" role="meter" aria-valuenow aria-valuemin aria-valuemax>`. Its value and maximum come from the element's own `value` and `max` properties. The dial drawing stays CSS (ring and speedometer), drawn on top of the element.

## Facts to respect (MDN, checked 2026-12-17)
- Page: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress . Quote it in the PR body as `MDN page checked:` with the URL.
- `max` must be a number greater than 0. Default 1.
- `value` must be between 0 and `max`. Minimum is always 0. The `min` attribute is NOT allowed on `<progress>`.
- No `value` attribute means indeterminate. Do not leave a gauge without a value.
- The element has the implicit role `progressbar`, not `meter`. The `role="meter"` and `aria-value*` attributes go away. The element's own properties replace them.
- MDN does not say how to draw a circle with it. The dial is CSS on top (appearance none, and a ring or needle fed from a variable). Check it visually.

## Mapping the gauge's minimum
The gauge has a `min` (default 0) and `maximum` (default 100). `<progress>` has no min, so write:
- `max` = maximum - min
- `value` = value - min
Example: value 60, min 0, maximum 100 gives `<progress max="100" value="60">`. Value 30, min 10, maximum 110 gives `<progress max="100" value="20">`.
Clamp value to between min and maximum first, as today.

## Steps
1. Wait for task 135 to merge. Do not start before. If the angle card is still open, stop here and report it.
2. Read the current markup and code: `components/ui/gauge.js`, `core/gauge.js`, `styles/components/gauge.css`, `markup/reference.json` (gauge entries), `markup/cases.json` (gauge cases), `tests/e2e/gauge.spec.mjs`. Record every place that names `role="meter"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` (`git grep -n -E 'aria-value(now|min|max)|role="meter"' -- components core styles markup tests scripts`). Write the list in the PR body. Every hit must be changed or be listed as kept, with a reason.
3. `components/ui/gauge.js`: render `<progress>` with `max` and `value` from the mapping above. Keep the number text and the label. Put the `label` on the element as its accessible name (`aria-label`, or a `<label>` wrapper, whichever the component already uses for other elements).
4. Keep or remove `--gauge-min`, `--gauge-sweep`, `--gauge-start` per the angle card's answer. Do not change them before that answer.
5. `core/gauge.js` (the plain-JS twin): read `value` and `max` from the element's properties (`el.value`, `el.max`), not from aria attributes. Set `--gauge-value` as the fraction `value / max` clamped 0 to 1. Keep the watcher for changes (value or max changes re-run it). Use `core/ring.js` `fraction` only if the file already imports core.
6. `styles/components/gauge.css`: the dial is drawn on top of the element. Set `appearance: none` on the progress element and draw the ring or needle from `--gauge-value`. Put any new animation in `styles/base/animations.css`. Put any hover in `styles/hovers.css`.
7. `markup/reference.json`: run `npm run markup`, then `npm run markup -- --check`. Do not edit it by hand.
8. Tests: update `tests/e2e/gauge.spec.mjs` so it reads `value` and `max` from the element, not the aria attributes. Add one case with min above 0 (value 30, min 10, maximum 110).
9. Run `npm test` and `npm run cases`.
10. Browser check (Playwright, no login, so not Claude in Chrome): http://localhost:4321/#gauge at 375, 768 and 1280, light and dark. Screenshot at deviceScaleFactor 2. Run axe on the gauge section. Record console errors.

## Pass when
- No `role="meter"` or `aria-value*` attribute remains in the gauge code, markup or tests (except the kept hits in step 2, with a reason).
- The element is `<progress>` with `max` and `value` as in the mapping. A min above 0 case is correct.
- `npm test` and `npm run markup -- --check` pass.
- Zero axe violations and zero console errors in all six combinations. The dial looks the same as before (compare the screenshots against master's). Any visible change: FAIL, and report it.

## Report to
The PR body: the grep output before and after (step 2), the `MDN page checked:` line, the mapping test output, `npm test` result, and the six-combination browser result with screenshot file names.

## Concern to report, not to decide
MDN describes `<meter>` as the element for a value within a known range, which is what a gauge shows. `<progress>` is described as task completion. If the dial cannot be drawn cleanly on `<progress>`, stop after step 6 and report it. Do not switch to `<meter>` on your own.
