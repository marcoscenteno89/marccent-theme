# Task 029: vanilla JS for Layout (HexGrid, HexFlip, Timeline, StatCard)
Status: done (vanilla part: markup and CSS only, no code). `components/widgets/layout.js` is removed by task 021, which is not done. Not reopened (Hub, 2026-12-11).
Dependency: Prefer after PR #381 and PR #482. If either is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #265 (marccent-theme: React layout has no task, vanilla JS migration; part of #221; see also #201)
Branch base: master
Give to: Code in marccent-theme
Notes: blocked until PR #381 (layout markup cases and e2e test, refs #201) and PR #482 (HexFlip hover and focus, #391) are both merged. Both change `components/widgets/layout.js` or its cases.

## Goal

Every part of `components/widgets/layout.js` that needs behavior gets a plain-JS setup, wired with `define()`. Parts that
are pure markup and CSS get no code. Then `components/widgets/layout.js` can be deleted in task 021.

## Why blocked

PR #381 adds the markup case and e2e test for layout. PR #482 changes HexFlip's hover and focus in the same file. Porting
while both are open would conflict with both.

## Components in this task

- `components/widgets/layout.js`: `HexGrid` (static placement, computed inline styles), `HexFlip` (the hover and focus
  turn; it uses `useState`), `Timeline` and `StatCard` (check each).

## Exact steps

1. Read `components/widgets/layout.js`. Write down, in the PR body, which exports call `useState`, `useEffect` or any
   event handler. Those are the only parts that need a setup. The others are markup.
2. For each export that needs behavior: write its plain-JS setup in `core/` against the markup in `markup/reference.json`.
   Keep the classes and settings unchanged (`markup/settings.json`).
3. For each export that is pure markup: write nothing. Say so in the PR body, and confirm that the markup case renders
   the same before and after (`npm run markup`, then `git diff markup/reference.json` must show no change for layout).
4. Register each setup with `define()` in `core/components.js`.
5. Run `npm run markup`, `npm run build`, `npm test`. Paste the output. Run `git diff --stat dist/` and say what changed.
6. On the cases page, check the layout cases at 375, 768 and 1280 px: the HexFlip turns on hover and on keyboard focus;
   the rest looks as before.

## Checks

- `npm test` passes (paste the last lines of the output).
- The layout cases work at the three widths.
- The PR body lists every export and whether it got a setup or is pure markup.

## Done when

- Every export that needs behavior is registered with `define()`.
- The React file is untouched (task 021 deletes it).
- The PR body has the list above and the check output.

## Notes

- Default for open questions: keep the current look and behavior. Center slot (#192) is parked and is not in this task.
- Give to: Code in marccent-theme.

## Record (Hub, 2026-12-10): checked against master, no code needed

| Export in components/widgets/layout.js | Behaviour on master | Needs a core setup? |
|---|---|---|
| HexGrid | Static placement and inline styles (markup). No useState, useEffect or handler in the file. | No. Markup only. |
| HexFlip | Markup with `tabindex="0"`; the turn on hover or focus is CSS in styles/hovers.css (`[data-component="hex-flip"]:is(:hover, :focus-visible)`). No useState in the file. | No. CSS only. |
| Timeline, TimelineItem | Markup and CSS. No state or handler. | No. |
| StatCard | Markup and CSS. No state or handler. | No. |

The cases exist on master: hexGrid, hexFlip, timeline and statCard in markup/cases.json. PR #381 (layout cases and e2e) is merged. PR #482 (the old HexFlip hover PR) was closed, not merged; its work moved to task 059.

Two things this record does not fix:
- The hex-flip rule is still a component-named hover selector in styles/hovers.css (lines 612 to 626). PRODUCT-LINE section 4 rule 12 (#689) and task 059 remove it, replacing it with the generic `hover-flip-x`. Task 059 is in progress; it is not part of this task.
- Reduced motion for the HexFlip turn: covered by the rule in hovers.css, not by this task.

Conclusion: every export is markup or CSS. Task 029 needs no code. Issue #265 closes with this record.
