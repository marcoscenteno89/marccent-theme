# Task 219: Copy the code we use from @marccent/util into marccent-theme, and drop the dependency
Status: open
Repo: marccent-theme
Issue: marccent-theme#1168
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

marccent-theme depends on the `util` repo (`github:marcoscenteno89/util#v2.1.1`). Marcos decided to stop using that repo. Copy the code the theme uses into the theme, then remove the dependency. Nothing changes in behaviour. Only the place the code comes from changes.

## Files

Read these first, in the theme:
- `package.json` (line 119 is the dependency)
- `package-lock.json` (root entry and `node_modules/@marccent/util`)
- `lib/singleton.js` (lines 1-2 import from `@marccent/util/class`)
- `core/canvas.js` (lines 1-3 import from `@marccent/util/canvas`; line 4-6 is a comment that names it)
- `core/canvas-background.js` (line 1 imports `Scene` from `@marccent/util/canvas`; line 26 is a comment that names it)
- `lib/grid_helper.js` (line 3 is a comment that says the helper "could move to @marccent/util")
- `docs/THREATS.md` (row T7 names the git dependency)

New files:
- `lib/util/canvas.js`
- `lib/util/class.js`

## Exact steps

1. Get the util source at the pinned tag, outside the theme:
   `git clone --branch v2.1.1 https://github.com/marcoscenteno89/util.git /tmp/util-v2.1.1`
   Check the commit: `git -C /tmp/util-v2.1.1 rev-parse HEAD` must print `a4d8810670bdf126c8bc70921c8a31f1aec00123`. If it does not, stop and report it.
   The license is ISC, copyright Marcos Centeno. The theme's `LICENSE` is also ISC, so keep the copyright line in the new files.

2. Create `lib/util/canvas.js` from `/tmp/util-v2.1.1/src/js/canvas.js`:
   - Start the new file with this header comment (exactly):
     ```
     /*
      * Copied from github.com/marcoscenteno89/util at tag v2.1.1 (commit a4d8810670bdf126c8bc70921c8a31f1aec00123),
      * the parts marccent-theme uses. ISC licence, copyright Marcos Centeno. Edit this file here, not in util.
      */
     ```
   - Then copy the source lines 1 to 604 (through the closing brace of `class Rect`). Check with `sed -n 600,604p` that line 604 closes `class Rect`.
   - Drop lines 605 to 756. Those are `Triangle`, `Polygon`, `Line` and `Orbit`, which the theme does not use.
   - Then copy lines 757 to 872 (`glowSprite`, `randomWanderPath`, `wander`, `metaballPath`).
   - Replace the export block (source lines 873 to 877) with:
     ```
     export {
       Scene, Flowfield, CanvasObject, Shape, Ellipse, Rect,
       createColor, linearGradient, radialGradient, randomPosition, canvasObserver,
       glowSprite, randomWanderPath, wander, metaballPath
     }
     ```
   - Check with `grep -n "Triangle\|Polygon\|Line\|Orbit" lib/util/canvas.js`. Each match must be inside a comment or a string. Report any other match.

3. Create `lib/util/class.js`:
   - Start with the same header comment as step 2, with `class.js` in place of `canvas.js` in the text: "the parts marccent-theme uses".
   - Add the one constant `Storage` needs: `const MS = { DAY: 24 * 60 * 60 * 1000 };`
   - Add `storageAvailable` copied from `/tmp/util-v2.1.1/src/js/util.js` (lines 33 to 41, the whole function, as a `const`).
   - Copy `class Color` from `/tmp/util-v2.1.1/src/js/class.js` (from line 4 through its closing brace, just before `class Loader` at line 149).
   - Copy `class Storage` (source lines 168 to 197), including the `storageAvailable = storageAvailable;` field.
   - Do NOT copy `Loader` (line 149 to 167). The theme does not use it.
   - End with `export { Color, Storage };`
   - Do not add any import. `Storage` uses `MS.DAY` and `storageAvailable`, both in this file now.

4. Change the imports:
   - `lib/singleton.js`: replace lines 1-2 with one line: `import { Color, Storage } from "./util/class";`
   - `core/canvas.js`: change the import source from `"@marccent/util/canvas"` to `"../lib/util/canvas"`. Keep the imported names as they are.
   - `core/canvas-background.js`: change the import source from `'@marccent/util/canvas'` to `'../lib/util/canvas'`.

5. Update the comments that name util:
   - `core/canvas.js` lines 4-6: say "Canvas animations on lib/util/canvas.js (copied from util 2.1.1)". Keep the rest of the comment.
   - `core/canvas-background.js` line 26: replace "(@marccent/util)" with "(lib/util/canvas.js)".
   - `lib/grid_helper.js` line 3: remove the clause "it could move to @marccent/util as is". Keep the rest.

6. Remove the dependency: run `npm uninstall @marccent/util`. Check that `package.json` no longer has the line, and that `package-lock.json` no longer has `@marccent/util` anywhere.

7. Docs:
   - `docs/THREATS.md` row T7: replace the sentence about the git dependency with: "`@marccent/util` was copied into `lib/util/` (no git dependency left)." Keep the rest of the row.
   - `CHANGELOG.md`: add one line under the top unreleased section: "Removed the `@marccent/util` dependency: the code the theme uses is in `lib/util/` (copied from util v2.1.1)." Do not edit older entries.

## Checks

Run in the theme, in this order. Paste each command and the last lines of its output in the PR body.

1. `npm ci` then `npm test`. It must pass with no failures. (It builds `dist/` first and runs conformance.)
2. `grep -rn "@marccent/util" --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist .` must print only the old lines in `CHANGELOG.md`. Anything else is a failure.
3. `npm ls @marccent/util` must print nothing about an installed package. (npm prints "(empty)" or the top-level name with no version.)
4. Canvas check: run `npm run cases`, open the cases page the script prints (port 4321), and confirm the canvas animations draw. Playwright or the browser is fine. Report which canvas cases you saw drawing, and any console error. A blank canvas or a page error is a failure.

## Done when

- `lib/util/canvas.js` and `lib/util/class.js` exist, with the header comment.
- No file in the repo except `CHANGELOG.md` names `@marccent/util`.
- `package.json` and `package-lock.json` have no util dependency.
- `npm test` passes, and check 4 shows the canvas cases drawing.
- The PR body says `Closes #1168`.

## Notes

- After this PR merges, Marcos cuts a theme tag (see docs/RELEASES.md). The three adapter tasks, marccent-blocks 007, marccent-kits 002 and marccent-patterns 139, then re-pin the theme. They are `blocked` until then.
- Only the theme uses util directly. Do not change any other repo in this task.
- If a step does not match the source (a line number is off, or a name is missing), stop and report the exact line. Do not guess.
