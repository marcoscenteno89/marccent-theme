# Task 224: remove console output from lib and core (rule 18)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1295
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: how core/ reports a failure (options in Notes)
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Remove every `console.*` call from `lib/` and `core/` (rule 18), and add a check that fails on any new one.

## Files
- lib/util/util.js (line 11: `console.log`)
- lib/util/class.js (line 18: `console.log`)
- core/calendar.js (line 48: `console.warn`) and core/enhance.js (lines 55 and 81: `console.error`): PART 2, see Needs Marcos
- scripts/console-check.mjs (NEW): fails on any `console.` in `lib/` or `core/`
- package.json: add the check to `npm test`

## Exact steps
1. Create branch `claude/224-no-console` from master.
2. Run `grep -rn "console\." lib core --include=*.js` and paste the output in the PR body. Expect 5 lines.
3. PART 1 (lib/): replace the two `console.log` calls. For `lib/util/util.js:11`, the localStorage check should return a value, not log. For `lib/util/class.js:18`, return the failure to the caller. Add or update the unit test in `tests/unit/` for each.
4. PART 2 (core/): do NOT change the three core calls until Marcos answers the question below. Leave them. Note in the PR body that they remain.
5. Write `scripts/console-check.mjs` that fails on any `console.` in `lib/` and `core/`. Until PART 2 is done, the check allows exactly the three listed core lines, by file and line text, in a constant at the top of the script, with a comment naming this task.
6. Add the script to `npm test`. Run `npm test` and paste its last lines.
7. Open the PR. Body starts with `Closes #N`.

## Checks
- `grep -rn "console\." lib --include=*.js` prints nothing after the PR.
- `node scripts/console-check.mjs` passes.
- `npm test` passes.

## Done when
PART 1 is on master, the check is in `npm test`, and PART 2 is either done or waiting on Marcos's answer below.

## Notes
Needs Marcos: how core/ should report a failure. Options: (a) throw an error the caller catches; (b) dispatch a DOM event (for example `marccent:error`) that the page may listen to; (c) keep console output in core/ and change rule 18. Recommended: (b), so a developer can see it and a visitor sees nothing extra. Blocked until he answers.
