# Task 006: remove the Parallax block from marccent-blocks (after marccent-theme task 173)
Status: blocked
Repo: marccent-blocks
Issue: none yet (Hub opens one with label `code`, `project: marccent-blocks` when this file merges)
Blocked by: marccent-theme task 173 (issue #1031) merged to master. Core first (AGENTS.md rule 7).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-blocks
Refs: marccent-theme #1031

## Goal
Parallax is removed from the theme (task 173). Remove the block that wraps it. The divider's `parallax` scroll option stays: it is a divider setting in the Section block, not the Parallax block.

## Every use (on master at 2026-12-16)
| File | Action |
|---|---|
| src/blocks/parallax/index.js | delete the folder src/blocks/parallax/ (with its two other files below) |
| src/blocks/parallax/render.php | delete (same folder) |
| src/blocks/parallax/block.json | delete (same folder) |
| src/runtime/islands/parallax.js | `git rm` |
| tools/settings-map.json | lines 251 to 253: delete the `"parallax": { "component": "Parallax" }` object. Keep the JSON valid. |
| settings-upgrade.json | line 319: delete the `"marccent/parallax": { ... }` object. Keep the JSON valid. |

## Keep (do NOT remove)
- inc/markup.php lines 232 to 233 (`'parallax' === $scroll`): the divider's scroll option.
- src/blocks/section/index.js line 34 (`SCROLLS` option `parallax`): the divider's scroll option.

## Steps
1. Branch `claude/blocks-remove-parallax` from master.
2. Make the edits in the table.
3. Scan: `grep -rn -i "parallax" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=vendor`. Every hit must be in "Keep" or be a changelog line. List every hit in the PR body.
4. Run the repo's own checks (`composer test` or the repo's test command, as in its README). Paste the last 20 lines.
5. Push, wait for green checks, report the head SHA on the PR.

## Pass when
- The scan prints only the two "Keep" hits (and changelog lines, if the repo keeps them).
- The repo's checks pass.
