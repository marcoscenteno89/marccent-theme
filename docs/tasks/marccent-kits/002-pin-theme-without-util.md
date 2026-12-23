# Task 002: Re-pin marccent-theme to the commit that has no util dependency
Status: blocked
Repo: marccent-kits
Issue: marccent-kits#1
Branch base: master
Give to: Code in marccent-kits
Blocked by: marccent-theme#1168 (task 219 in marccent-theme, merged to master)
Needs Marcos: none
Decision: none

## Goal

marccent-theme stops depending on `@marccent/util` (task 219). Re-pin marccent-theme here, by commit, so the lockfile drops `@marccent/util`. Nothing else changes.

## Files

- `package.json` (the `marccent-theme#...` pin)
- `package-lock.json` (regenerated)

## Exact steps

1. Wait until Hub sets this task to `Status: open` and gives the commit. Until then, do nothing.
2. In `package.json`, change the pin to that commit: `"marccent-theme": "github:marcoscenteno89/marccent-theme#<commit>"`. Use the full commit SHA that Hub gives.
3. Run `npm install` (not `npm ci`), so the lockfile updates.
4. Run `grep -c "@marccent/util" package-lock.json`. It must print `0`.

## Checks

1. `npm ci` then the repo's checks. Paste the last lines of the output.
2. `grep -c "@marccent/util" package-lock.json` prints `0`.
3. `node scripts/affected.mjs` is not needed here. Do not run it.

## Done when

- The pin names the new commit, the lockfile has no `@marccent/util`, and the checks pass.
- The PR body says `Refs #1`.

## Notes

- Do not change code in this task. If a check fails, stop and report the output.
