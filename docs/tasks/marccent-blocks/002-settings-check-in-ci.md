# Task 002: check every block against the theme's settings.json in CI
Status: blocked
Repo: marccent-blocks
Issue: none
Branch base: the repo's default branch
Give to: Code in marccent-blocks

Blocked until task 001 (`docs/tasks/marccent-blocks/001-widgets-t018-on-next-tag.md`) is merged. Task 001 pins the theme to `v1.0.0-rc.26`. This task checks the blocks against that pin, so it must come after. Hub changes this Status to `open` when 001 is merged.

## Goal

Marccent Blocks takes its settings from marccent-theme's `markup/settings.json`, through the package pin, with no copy inside Blocks. Every block's `block.json` must match that file, and CI must fail if they differ. Today `npm test` runs the check (`test:settings`: `node tools/settings.mjs`), but task 001 only checks the nine T-018 widgets by hand. This task makes the check run on every block, in CI, on every push.

## Steps

1. Read `tools/settings.mjs` and `tools/settings-map.json`. The check reads `node_modules/marccent-theme/markup/settings.json`. Confirm that path is the pinned package, not a copy in the repo: `find . -name settings.json -not -path "*/node_modules/*"` must print nothing.
2. Run `npm run test:settings` on the branch after task 001 is merged. Paste its full output in the PR body.
3. For every block in `src/blocks/` that the check reports, do NOT edit `block.json` by hand. Write each difference in the PR body (block, setting, what `block.json` has, what `settings.json` says). Marcos decides on `--write`.
4. Open the CI workflow (`.github/workflows/`). If CI does not run `npm test` (or `npm run test:settings`) on every push and pull request, add that step. If it already does, say so with the line number.
5. Run `npm test` and paste the output.

## Checks

- `npm run test:settings` prints a clean result, or lists the differences from step 3 in the PR body.
- `npm test` passes, or each failure is written in the PR body with its output.
- `find . -name settings.json -not -path "*/node_modules/*"` prints nothing.

## Notes

- The PR does one thing: the CI step and this check. Fixing the differences is a separate task, once Marcos has decided on them.
- Do not pin a commit. The pin is a tag (task 001).

## Done when

- CI runs the settings check on every push and pull request, and the run is green or its differences are listed in the PR body for Marcos.
