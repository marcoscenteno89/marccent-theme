# Task 210: Orbit's `start` setting picks that item (issue #1145)
Status: open
Repo: marccent-theme
Issue: #1145 (labels `code`, `project: marccent-theme`). The PR says `Closes #1145`.
Blocked by: none
Needs Marcos: none
Branch base: master
Freeze: freeze-safe. This restores old React behaviour (parity with the deleted components/visuals/effects.js, `git show 61b5ef0:components/visuals/effects.js`). It adds no new option; `start` already exists in markup/settings.json.
MDN page checked: not needed (no new browser API; the change is in the markup renderer).
Give to: Code in marccent-theme

## Goal
An Orbit with `start` set picks that item on load. Today the renderer always picks item 0.

## Steps
1. Open `scripts/markup-renderers/visuals.mjs`, function `orbit`. Line 73 shows `items[0]` in the hub; line 78 sets `picked: i === 0`.
2. Add `const start = f.start ?? 0;` near the top of `orbit`.
3. Change the hub to `items[start]`: title `esc(items[start].title)`, text `esc(items[start].text ?? '')`. Guard: if `items[start]` is missing, use `items[0]`.
4. Change `picked: i === 0` to `picked: i === start`.
5. Keep `data-start-angle` and the rest of the function as they are.
6. Add a case to `markup/cases.json` under `"orbit"`: three items and `"start": 1`. Run `npm run markup`.
7. In `tests/e2e/orbit.spec.mjs` add a test: the case's second item has `aria-pressed="true"` and the hub shows its title on load.
8. Run `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.

## Pass when
- The new case renders with item 2 picked and its title in the hub.
- The e2e test passes at 375, 768 and 1280 (screenshots at deviceScaleFactor 2 for the PR body).
- `npm test` exits 0.

## Report to
The PR body and issue #1145.
