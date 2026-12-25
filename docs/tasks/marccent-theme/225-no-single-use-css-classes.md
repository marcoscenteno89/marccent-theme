# Task 225: add check for single-use CSS classes (rule 19)
Status: done (warn only, per Marcos 2026-12-24); 22 existing component-part classes listed as exceptions to replace later
Repo: marccent-theme
Issue: marccent-theme#1296
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none (fail-or-warn answered: warn only)
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Check that no CSS class is used in only one place without an exemption (rule 19). Use generic classes instead, and exempt a component's own root and state classes.

## Files
- scripts/single-use-classes.mjs (NEW): counts each class in `styles/` and `markup/`
- scripts/single-use-classes.exceptions.json (NEW): the exempt names, each with its reason
- package.json: add the check to `npm test` only after step 4 passes

## Exact steps
1. Create branch `claude/225-single-use-classes` from master.
2. Write `scripts/single-use-classes.mjs`. For each class selector in `styles/**/*.css`, count the places that use it: rule selectors, `markup/*.json` class strings, and `core/*.js` `classList` calls. A class used in only one place fails, unless it is listed in the exceptions file.
3. Exemptions: the root class of each component (its name equals its component folder or settings key), and its state classes (`is-*`, `has-*`, `open`, `active`). Each exemption is one line in the JSON, with its reason.
4. Run `node scripts/single-use-classes.mjs`. Paste the full output in the PR body. For each failing class, either use an existing generic class (`utilities.css`, a variant, a setting) or add the exemption with a reason. Do not add a new single-use class.
5. Add the check to `npm test` when step 4 prints no failures.
6. Run `npm test` and paste its last lines.
7. Open the PR. Body starts with `Closes #N`.

## Checks
- `node scripts/single-use-classes.mjs` prints no failing class.
- Every exemption has a reason.
- `npm test` passes, with the check in it.

## Done when
The check is on master in `npm test`, the output is clean, and the PR is open with the output pasted.

## Notes
Rule 19 is Marcos's, typed in the project chat on 2026-12-24: "try to not use single class css instances, instead use generic classes to cover the gaps". He wrote "try to", so the check's hard fail is his call: Needs Marcos to confirm fail or warn-only before this task's check goes into `npm test`. Rule 9 (width) and rule 10 (no reach into another component) still apply to any generic class that is added.
