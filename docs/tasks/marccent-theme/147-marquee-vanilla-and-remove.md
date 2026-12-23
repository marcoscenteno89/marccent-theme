# Task 147: Marquee to plain JS, delete marquee.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Marquee is React-only. It scrolls its content (duration, reverse, label, content). Write `define('marquee', ...)` (CSS keyframes go in styles/base/animations.css, the rule) and delete components/widgets/marquee.js.

## Steps
1. Read components/widgets/marquee.js. Keep the duration (seconds for one copy to pass) and reverse behavior.
2. Move the keyframes into styles/base/animations.css. Do not put keyframes in a component file.
3. Add a Marquee case in markup/cases.json and tests/e2e/marquee.spec.mjs (duration sets the animation time; reverse flips the direction; reduced motion stops it).
4. Removal scan: `grep -rn "marquee\|Marquee" components lib core scripts tests markup docs`.
5. Delete components/widgets/marquee.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/widgets/marquee.js`: `git grep -n -E "widgets/marquee\.js|from '\./marquee'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/widgets/marquee.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/widgets/marquee.js`. Done only when the scan is clean and the PR is merged.
