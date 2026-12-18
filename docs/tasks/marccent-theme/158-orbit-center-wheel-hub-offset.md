# Task 158: Orbit settings the renderer never emits: center, wheel, hub, offset
Status: open
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, milestone 1.0, when this PR merges)
Branch base: master (after PR #955, task 138, merged as 02112da)
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why this task exists

`markup/settings.json` declares four Orbit settings that `scripts/markup-renderers/visuals.mjs` (function `orbit`, around lines 42 to 76) never reads: `center`, `wheel`, `hub` and `offset`. The React Orbit rendered `center` and `wheel`; `components/visuals/effects.js` was deleted in PR #955 (task 138), so these now do nothing on the cases page and on any site that sets them. The PR #955 body records the `center` and `wheel` gap. Task 158 closes it before 1.0. Removing React goes before 1.0 (AGENTS.md, 2026-12-14), so the settings must work in plain JS.

## What each setting must do (the settings text in markup/settings.json is the contract)

1. `center` (text, "Image fixed in the middle"): when set, render an `<img>` with `src` set to the value, `alt=""`, `class="orbit-center"`, placed inside the orbit stack (`.orbit-stack`) after the ring and before the hub, fixed in the middle (the same centring the hub uses; use the class the React Orbit used, which is `orbit-center`; check `styles/components/orbit.css` for an existing rule, and add none unless the centring is missing).
2. `wheel` (text, "Image that turns to face the picked item (drawn pointing right at 0deg)"): when set, render an `<img>` with `src` set to the value, `alt=""`, a `style="rotate:0deg"` attribute, as a DIRECT child of `.orbit-stack` (the player in `core/orbit.js` line 44 finds it with `:scope > img` and reads `img.style.rotate`). The player already turns it; the renderer only has to emit it.
3. `offset` (number, default 0, "Degrees added to the wheel's turn, when the wheel image doesn't point right"): add `offset` to the wheel's turn. Emit it as `data-wheel-offset="<n>"` on the root `[data-component="orbit"]` only when it is not 0, and make `core/orbit.js` add it to the turn in the function that sets `wheel.style.rotate` (line 94). Default 0 means no change to existing output.
4. `hub` (boolean, default true, "false: no title / text there"): when `hub` is false, render no `.orbit-hub` div (the renderer line 68 to 70 builds it only when `hub` is not false). The player (`core/orbit.js` line 45) already handles a missing hub (`if (hub)`). Default true means no change to existing output.

Do not change the settings text or defaults in `markup/settings.json`. Only the renderer and `core/orbit.js` change, plus cases and tests.

## Steps

1. Read `markup/settings.json` line 46 (the Orbit entry) and `scripts/markup-renderers/visuals.mjs` lines 42 to 80. Write down each of the four settings and where the renderer reads or ignores it.
2. Read `core/orbit.js` lines 37 to 100 (the setup, the hub lookup at line 45, the wheel lookup at line 44, the turn at line 94).
3. Edit `scripts/markup-renderers/visuals.mjs` `orbit()`: emit `center`, `wheel`, `offset` (as `data-wheel-offset`), and skip the hub when `hub === false`. Keep every other output byte-identical when these settings are absent or default (run step 6 and check `markup/reference.json` shows no diff except the new cases).
4. Edit `core/orbit.js`: read `data-wheel-offset` on the root and add it to the wheel turn. Add a unit test only if the turn calculation is extracted into a pure function; otherwise the e2e test covers it.
5. Add cases to `markup/cases.json` under key `orbit` (the existing orbit case list starts at line 1147): one case with `center` and `wheel` set (use the image paths the other orbit cases use, or an existing asset in `public/` or the cases page; do not add a new image file), and one with `hub: false`. Add `offset` to the wheel case with a non-zero value.
6. Run `npm run markup`, then `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each into the PR body.
7. Add a Playwright check (no login) in `tests/e2e/orbit.spec.mjs` (or the existing orbit spec): (a) the center image is present in the middle at 375, 768 and 1280 px; (b) the wheel image turns when an item is picked, and with `offset` 90 it turns 90 degrees more than without; (c) with `hub: false` there is no `.orbit-hub`. Axe serious and critical pass on the new cases.
8. Open the PR with `Refs #221` (not Closes, the issue is opened by Hub). Do not merge; Hub merges under the gate.

## Removal process

None. This task removes nothing. If a step finds an unused import or file, list it in the PR body and do not delete it here.

## Done when

- The four settings render or act as the text in markup/settings.json says, with a case for `center` and `wheel`, a case for `hub: false`, and the e2e checks in step 7 passing at 375, 768 and 1280 px.
- Every command in step 6 passes, and the output is in the PR body.
- The PR body lists the default-output check: `markup/reference.json` changes only in the new cases.
