# Task 004: move the marccent-theme pin from a commit to the rc.28 tag (after the tag exists)
Status: blocked
Repo: marccent-blocks
Issue: marccent-theme#503 (the consumers of dist/)
Branch base: master
Give to: Code in marccent-blocks
Blocked by: core tasks 052 to 058 (docs/tasks/marccent-theme/052-*.md to 058-*.md, all Status open on master) and the open core PRs listed as "needed for 1.0" in docs/triage/2026-12-09.md, List 1. Do not start until those are done.
Needs Marcos: none

## Why

`package.json` line 21 pins the theme by commit: `"marccent-theme": "github:marcoscenteno89/marccent-theme#e830d27c388933d3cf3607c07d6624792fe89164"`. `docs/RELEASES.md` says this package pins by tag (`#v<version>`), so the pin is out of line with the rule. A git install runs the theme's `prepare` script (added in task 048, marccent-theme `package.json`), which builds `dist/` after the install. So this package needs no release asset: a tag pin is enough.

## Steps

1. Branch `claude/blocks-pin-rc28` from master.
2. `package.json` line 21: change the value to `"github:marcoscenteno89/marccent-theme#v1.0.0-rc.28"`.
3. `npm install` (or `npm ci` after updating the lockfile). Check that `node_modules/marccent-theme/dist/marccent.js` exists after the install. If it does not, stop and report: the `prepare` step did not run.
4. Run the package's checks: `npm test` (the scripts in `package.json`, including `test:markup`, which reads `node_modules/marccent-theme/markup/reference.json`). Paste the output.
5. `build/marccent-theme.json` (read by `inc/theme.php` line 18) is written by the build. Rebuild it and commit it only if the build changes it, and say so.
6. The PR says `Closes` nothing; it says "Moves the theme pin to rc.28 (task 004)".

## Done when

- The pin is `#v1.0.0-rc.28`, the tests pass, and the output is in the PR body.
