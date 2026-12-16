# Task 148: CardFan to plain JS, delete card-fan.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
CardFan is React-only: Cards fanned out at `spread` degrees, with a `label`. Write `define('card-fan', ...)` (or markup-only if no JS is needed for the fan; check whether it toggles on hover or focus) and delete components/widgets/card-fan.js.

## Steps
1. Read components/widgets/card-fan.js and the CardFan entry in markup/settings.json.
2. If it has state (open on hover or focus), port it to core/. Keep the spread as a CSS custom property.
3. Add a CardFan case and tests/e2e/card-fan.spec.mjs (spread sets the angle; label is read).
4. Removal scan: `grep -rn "card-fan\|CardFan" components lib core scripts tests markup docs` and list every hit. Its CSS (card-fan) is not a hover file; leave the CSS alone.
5. Delete components/widgets/card-fan.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/widgets/card-fan.js`: `git grep -n -E "widgets/card-fan\.js|from '\./card-fan'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/widgets/card-fan.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/widgets/card-fan.js`. Done only when the scan is clean and the PR is merged.
