# Task 216: Orbit `radius` and `wedge` settings (issue #1148)
Status: open
Repo: marccent-theme
Issue: #1148 (labels `code`, `project: marccent-theme`). The PR says `Closes #1148`.
Blocked by: none
Needs Marcos: `pointer` (the pointer colour) and the pointer fade are NOT in this task. They are a styling choice and need Marcos's OK first. Add them only after he says so.
Branch base: master
Freeze: freeze-safe. Parity with the deleted React Orbit, whose `style` prop set `--orbit-radius`, `--wedge` and others. Adding the two settings to markup is restoring what the React Orbit had. The pointer colour and fade are left out.
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_custom_properties_for_cascading_variables (CSS custom properties; check before writing). If developer.mozilla.org cannot be reached from the cloud, say so in the PR body and stop at the MDN step.
Give to: Code in marccent-theme

## Goal
An Orbit can set its ring radius and pointer wedge from markup: `radius` and `wedge`.

## Steps
1. In `markup/settings.json`, Orbit entry: add `"radius": {"type": "text", "default": "", "sanitize": "text", "about": "The ring's radius, a CSS length; default 40cqi"}` and `"wedge": {"type": "number", "about": "The pointer's width in degrees", "sanitize": "number"}`. Use the same format as the other Orbit settings and keep the file valid JSON.
2. In `scripts/markup-renderers/visuals.mjs`, function `orbit`: when `f.radius` is set, add `--orbit-radius:${f.radius}` to the root element's `style`. Keep the existing tilt `rotate` and `scale` in the same attribute.
3. When `f.wedge` is set, add `--wedge:${f.wedge}deg` to the same style. The pointer already reads `var(--wedge, ...)` (line 68), so no CSS change is needed.
4. Add one case to `markup/cases.json` under `"orbit"` with `radius` and `wedge` set. Run `npm run markup`.
5. Run `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.

## Pass when
- The case renders with the custom radius: `--orbit-radius` is on the root element.
- The case renders with the custom wedge: `--wedge` is on the root element.
- `npm test` exits 0; screenshots at 375, 768 and 1280 (deviceScaleFactor 2) in the PR body.

## Report to
The PR body and issue #1148.
