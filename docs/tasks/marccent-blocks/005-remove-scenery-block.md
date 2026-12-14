# Task 005: remove the Scenery block from marccent-blocks
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks (issue created with this task; label `code`)
Branch base: master
Give to: Code in marccent-blocks
Blocked by: a marccent-theme tag, or a pin bump, that contains commit 44cf113 (task 104, Scenery removed from the theme, PR #920). Do not start until `package.json` pins a theme version that contains 44cf113.
Needs Marcos: none

## Why

Marcos approved removing Scenery with no replacement (2026-12-14). The theme removed the component in task 104 (PR #920, commit 44cf113). This repo still has the block, its island and its settings entries, so it would render a component that no longer exists.

## Uses found (before-delete scan, 2026-12-14, on master of marccent-blocks)

Every file that names `scenery` or `Scenery`:

1. `src/blocks/scenery/block.json` (delete the whole folder)
2. `src/blocks/scenery/index.js` (delete the whole folder)
3. `src/blocks/scenery/render.php` (delete the whole folder)
4. `src/runtime/islands/scenery.js` (delete)
5. `tools/settings-map.json`: the `"scenery": {` entry at line 278 (`"component": "Scenery"`). Remove that key and its whole object. Keep the JSON valid (watch the trailing comma).
6. `settings-upgrade.json` (repo root): the `"marccent/scenery": {` entry at line 389. Remove that key and its whole object. Keep the JSON valid.

If a later scan finds another file, add it to this list in the same PR.

## Steps

1. Branch `claude/blocks-remove-scenery` from master.
2. Delete the files in items 1 to 4 above.
3. Edit items 5 and 6: remove only the `scenery` / `marccent/scenery` entry. Do not change any other entry.
4. Run `grep -rn -i "scenery" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=vendor`. It must print nothing, except the changelog if the repo keeps one (say which line it is).
5. Check the JSON files still parse: `node -e "JSON.parse(require('fs').readFileSync('settings-upgrade.json'))"` and the same for `tools/settings-map.json`. Paste the output.
6. Run the package's checks (`npm test`, the same commands as task 004, step 4). Paste the output.
7. Commit, push, open the PR. The PR body lists each file deleted or edited, the grep output (step 4) and the test output. It says `Closes #<issue>`.
8. Do not merge. Hub merges under the gate.

## Done when

- No file in the repo names Scenery (grep in step 4 prints nothing except a changelog line).
- The JSON files parse and the tests pass, with the output in the PR body.
- The PR body lists every removed file.
