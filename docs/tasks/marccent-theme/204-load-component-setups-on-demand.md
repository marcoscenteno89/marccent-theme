# Task 204: load each component's JavaScript only where it is on the page (only after Marcos's decision and a benchmark)

Status: open
Repo: marccent-theme
Issue: marccent-theme#1097
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (the baseline measurement is step 1 of this task)
Needs Marcos: none
Decision: none

## Decision (Marcos, 2026-12-17, card "Load each component's JavaScript only on pages that use it?"): Load on demand.

## Goal
`core/components.js` imports 40 component setups statically, so `dist/marccent.js` (118 KB minified, 40 KB gzipped) runs on every page. If Marcos chooses on-demand loading: load a setup only when the page has its `data-component`, through a dynamic import in the engine.

## Exact steps
1. Baseline: record `dist/marccent.js` size (minified and gzipped) and the time to ready on a page with one component, before any change. Paste the numbers in the PR body.
2. Change the engine so each component's setup loads by dynamic import when its `data-component` is on the page. Keep the `define` API working.
3. Run `npm test`, then the cases page at 375, 768 and 1280 for every component.
4. Paste the after numbers in the PR body.

## Notes
- Measure first: write a benchmark of the page weight and time-to-ready for a page with one component, before and after. Compare to similar frameworks when Marcos asks for the benchmark.
- Every lazy setup needs a test at 375, 768 and 1280 (the cases page), and must keep the `define` API working.
- Found by the 2026-12-17 optimization audit.
