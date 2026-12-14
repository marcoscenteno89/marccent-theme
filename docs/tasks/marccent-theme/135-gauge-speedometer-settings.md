# Task 135: Gauge speedometer settings (minimum, sweep angle, start angle, needle animation)
Status: open
Repo: marccent-theme
Issue: a new issue is opened from this task (label code, project marccent-theme)
Blocked by: PR #617 (task 117, gauge and radar setup) merged first. Marcos's order: #617 merges first, then this.
Needs Marcos: none. Freeze exception decided by Marcos (card "Before 1.0, now", 2026-12-13); recorded in docs/PRODUCT-LINE.md section 9, Decisions.
Branch base: master (after #617 has merged)
Give to: Code in marccent-theme

## Goal

Gauge with face="speedometer" gets four settings, so a speedometer can be tuned without code:

- `min` (number, default 0): the value at the start of the dial.
- `sweep` (number, degrees, default 180): how far the dial turns from start to end.
- `start` (number, degrees, default 180): the angle where the dial starts (180 = left, the current look).
- `animate` (boolean, default true): the needle moves from `min` to the value when the page shows it, using a motion class in styles/base/animations.css. With false, the needle sits at the value.

The current look must not change when no new setting is given. The ring face is not touched.

## Files (all of them)

- components/ui/gauge.js: take the four props; set `--gauge-min`, `--gauge-sweep`, `--gauge-start` on the root style; the value fraction becomes (value - min) / (maximum - min), clamped 0 to 1 (use core/ring.js `fraction` only if the file already imports core; the markup is CSS-driven, so keep the value as --gauge-value).
- styles/components/gauge.css: needle and ticks use `--gauge-start` and `--gauge-sweep` (the rotation is `calc(var(--gauge-start) + var(--gauge-value) * var(--gauge-sweep))`). Do not add a keyframes block here.
- styles/base/animations.css: one generic class for the needle sweep (name it `motion-needle-sweep`); the gauge uses it. Rule: every animation lives in this file.
- markup/settings.json: the four settings on the Gauge entry, with types, defaults, `sanitize` and `about`.
- markup/cases.json: one case "a speedometer with a sweep of 270" (sweep 270, start 135) and one "a speedometer that does not animate" (animate false).
- markup/reference.json: regenerate with `npm run markup`; never edit by hand.
- scripts/markup.mjs: only if the new cases need a renderer entry (check first).
- tests/e2e/gauge.spec.mjs: add the two cases to the existing test (light and dark, 375, 768, 1280; axe; no console errors).
- docs/specs/ or docs/PATTERNS.md: no change unless the spec names Gauge settings. Check with grep.

## Steps

1. Confirm #617 is merged on master.
2. Make the changes above. Keep the existing ring face and the existing default look.
3. Run `npm run markup`, then `npm run markup -- --check`, `npm run conformance`, `npm test`. Paste the tail of each in the PR body.
4. Playwright (no login needed, so Playwright, not Claude in Chrome) on http://localhost:4321/#gauge at 375, 768, 1280 in light and dark: screenshots at deviceScaleFactor 2.
5. Report in the PR body: each setting and its default, the grep for `--gauge-` and for "speedometer" before and after, and the test output.

## Fail when

- A default look changes (the ring face or the speedometer with no new setting).
- The animation is outside styles/base/animations.css.
- Any check fails after one re-run.
