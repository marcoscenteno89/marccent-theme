# Task 007: Re-pin marccent-theme to the tag that has no util dependency
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks#25
Branch base: master
Give to: Code in marccent-blocks
Blocked by: marccent-theme#1168 (task 219 in marccent-theme, and the theme tag Marcos cuts after it)
Needs Marcos: Cut the marccent-theme tag that contains task 219, and tell Hub its name.
Decision: none

## Goal

marccent-theme stops depending on `@marccent/util` (task 219). Re-pin marccent-theme here so the lockfile drops `@marccent/util`. Nothing else changes.

## Files

- `package.json` (the `marccent-theme#...` pin)
- `package-lock.json` (regenerated)

## Exact steps

1. Wait until Hub sets this task to `Status: open` and gives the tag name (for example `v1.0.0-rc.NN`). Until then, do nothing.
2. In `package.json`, change the `marccent-theme` pin to that tag: `"marccent-theme": "github:marcoscenteno89/marccent-theme#<tag>"`. Use the exact spelling the file already uses for the pin.
3. Run `npm install` (not `npm ci`), so the lockfile updates.
4. Check that the lockfile no longer has util: `grep -c "@marccent/util" package-lock.json` must print `0`.

## Checks

1. `npm ci` then the repo's own checks (`npm test` or what CLAUDE.md names). Paste the last lines of the output.
2. `grep -c "@marccent/util" package-lock.json` prints `0`.

## Done when

- The pin names the new tag, the lockfile has no `@marccent/util`, and the checks pass.
- The PR body says `Refs #25`.

## Notes

- marccent-content and marccent-wp get the theme only through this plugin (`via`), so they need no change.
- Do not change code in this task. If a check fails, stop and report the output.
