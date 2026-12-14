# Task 148: CardFan to plain JS, delete card-fan.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/motion.mjs imports card-fan.js. Task 017 (carousels, done) and task 002 are unrelated to this.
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
