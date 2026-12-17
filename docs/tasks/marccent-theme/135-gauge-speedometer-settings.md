# Task 135: Gauge speedometer settings (minimum, sweep angle, start angle, needle animation)
Status: open
Repo: marccent-theme
Issue: a new issue is opened from this task (label code, project marccent-theme)
Blocked by: PR #617 (task 117, gauge and radar setup) merged first. Marcos's order: #617 merges first, then this.
Priority: top of the queue (Marcos, 2026-12-17: "start now, I want this merged in an hour").
Needs Marcos: one open card, the Gauge markup choice: keep master's markup (Hub recommendation) or carry PR #641's removal of the --gauge-* variables and motion-needle-sweep class. Until Marcos decides, do the parts that do not depend on it: the four props, styles/base/animations.css, the needle behaviour, and the cases. Do NOT remove or change any --gauge-* variable in the markup. Freeze exception decided by Marcos (card "Before 1.0, now", 2026-12-13); recorded in docs/PRODUCT-LINE.md section 9, Decisions.
Branch base: master (after #617 has merged)
Give to: Code in marccent-theme

## Goal

Gauge with face="speedometer" gets four settings, so a speedometer can be tuned without code:

- `min` (number, default 0): the value at the start of the dial.
- `sweep` (number, degrees, default 180): how far the dial turns from start to end.
- `start` (number, degrees, default 180): the angle where the dial starts (180 = left, the current look).
- `animate` (boolean, default true): turns the needle motion on or off (see Needle behaviour below). With false, the needle sits at the value at once.

## Needle behaviour (Marcos, 2026-12-17, decision card; recorded in the decision log)

- The value lives in the markup: `aria-valuenow` (the current value) and `aria-valuemax` (the top of the range), with `aria-valuemin` from `min`. JS may change `aria-valuenow` to move the needle. Native attributes first (rule 13).
- Sweep in on scroll: the needle starts at `min` while the gauge is not in view, then moves once to its real value when the gauge scrolls into view. It is decorative but honest.
- Move on change: when JS changes `aria-valuenow`, the needle eases to the new value.
- No hover movement. Do not add any hover motion to the needle.
- Without JS, or with `prefers-reduced-motion: reduce`, the needle shows the real value at once, with no motion.
- Motion keyframes and classes live only in styles/base/animations.css.
- Scope: the two-marker comparison ("your plan" against "the next plan") is after 1.0. Do not build it in this task.

Browser APIs to use (check on MDN before writing the code, and name the MDN page checked in the PR body): IntersectionObserver (for the sweep on scroll) and the `prefers-reduced-motion` media query. Cloud threads cannot reach developer.mozilla.org (proxy 403, 2026-12-17). If the thread cannot reach MDN, say so in the PR body and stop at this point for the MDN step; do not write from memory and call it checked. Gauge markup choice (keep master's markup vs carry #641's removal of --gauge-* variables) is NOT decided here; this task keeps master's markup, as the Hub's recommendation until Marcos decides.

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
- The needle does not start at zero on a scroll-in, or it moves on hover.
- Reduced motion or no-JS does not show the real value at once.
- Any check fails after one re-run.
