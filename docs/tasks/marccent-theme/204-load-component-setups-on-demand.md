# Task 204: load each component's JavaScript only where it is on the page (only after Marcos's decision and a benchmark)

Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1097
Branch base: master
Give to: Code in marccent-theme
Blocked by: Marcos's decision card "Load each component's JavaScript only on pages that use it?" (posted 2026-12-17); and the benchmark the decision depends on (not yet written)
Needs Marcos: Choose one: load on demand, keep everything loaded, or measure first (recommended).
Decision: none

## Goal
`core/components.js` imports 40 component setups statically, so `dist/marccent.js` (118 KB minified, 40 KB gzipped) runs on every page. If Marcos chooses on-demand loading: load a setup only when the page has its `data-component`, through a dynamic import in the engine.

## Notes
- Until the decision is in this file, do nothing here.
- Measure first: write a benchmark of the page weight and time-to-ready for a page with one component, before and after. Compare to similar frameworks when Marcos asks for the benchmark.
- Every lazy setup needs a test at 375, 768 and 1280 (the cases page), and must keep the `define` API working.
- Found by the 2026-12-17 optimization audit.
