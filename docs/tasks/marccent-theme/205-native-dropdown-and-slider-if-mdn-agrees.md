# Task 205: use native HTML and CSS for the dropdown close and the slider pager, only if MDN confirms each feature

Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1098
Branch base: master
Give to: Code in marccent-theme
Blocked by: MDN answers (see Notes); not yet read from the cloud container, which is blocked from developer.mozilla.org
Needs Marcos: none
Decision: none

## Goal
Two places re-implement what the platform may do:
1. `core/close-menus.js` closes `<details>` dropdowns on outside click and Escape. Check whether `<details name="...">` (one open at a time) replaces part of it.
2. `core/slider-pager.js` drives prev, next and dots with JavaScript click handlers. Check whether CSS scroll-snap, `::scroll-button()` and `::scroll-marker` replace part of it.

## MDN pages to check (mark "MDN page checked: <url>" for each)
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details (the `name` attribute)
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap_module
- https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-button
- https://developer.mozilla.org/en-US/docs/Web/CSS/::scroll-marker
- Support tables on each page (the browsers the theme must support are in docs/TESTING.md).

## Rule for this task
Native first (docs/PRODUCT-LINE.md section 4, rule 13). If an MDN page does not confirm the feature for every browser the theme supports, do not change the code: write the result in the PR body and stop.

## Exact steps (after the MDN answers are in Notes)
1. Record the answer for each page in Notes, with its URL.
2. Only for a feature MDN confirms: change the one component, keep its markup contract, add or update its case and test.
3. Run `npm test` and the e2e tests for dropdown and slider pager at 375, 768 and 1280.
4. Open the PR. Body starts with `Closes #N` once the issue exists.

## Notes
Not checked yet. Found by the 2026-12-17 optimization audit.
