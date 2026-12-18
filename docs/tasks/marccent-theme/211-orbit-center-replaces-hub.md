# Task 211: an Orbit's `center` image replaces the hub (issue #1146)
Status: open
Repo: marccent-theme
Issue: #1146 (labels `code`, `project: marccent-theme`). The PR says `Closes #1146`.
Blocked by: none
Needs Marcos: none
Branch base: master
Freeze: freeze-safe. Parity with the deleted React Orbit (`{!center && hub && items.length > 0 && (...)}`). It adds no new option.
MDN page checked: not needed (markup renderer and CSS hiding only).
Give to: Code in marccent-theme

## Goal
An Orbit with a `center` image shows that image in the middle and no hub (no title or text block).

## Steps
1. Open `scripts/markup-renderers/visuals.mjs`, function `orbit`. Line 73 has `const hub = items.length && f.hub !== false ? ... : '';`.
2. Change it to `const hub = items.length && f.hub !== false && !f.center ? ... : '';`.
3. Add a case to `markup/cases.json` under `"orbit"`: an Orbit with `"center"` set to an image and with items. Run `npm run markup`.
4. In `tests/e2e/orbit.spec.mjs` add a test: for the center case there is no `.orbit-hub` element, and `.orbit-center` is visible.
5. Run `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.

## Pass when
- The center case shows the image and no `.orbit-hub`, at 375, 768 and 1280 (screenshots at deviceScaleFactor 2 in the PR body).
- `npm test` exits 0.

## Report to
The PR body and issue #1146.
