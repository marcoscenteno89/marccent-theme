# Todo: marccent-blocks, the Blur and Goo renames (parked until the core work is done)
Set 2026-12-14, Marcos: core first, Blocks later. Read with docs/todo/marccent-blocks.md (PR #950), which has the pin bump and the Scenery and Stat card items.
Status: parked. Start only after tasks 155, 156 and 157 (marccent-theme) are on master and the pin contains them.

## Items

1. **Countdown block** (`src/blocks/countdown/` block.json, index.js, render.php, and `src/runtime/index.js` if it names `goo-digit`): the countdown emits `goo-digit`. Change it to `blur-digit` (task 157). Check with `grep -rn "goo-digit\|gooid\|hover-goo" . --exclude-dir=node_modules --exclude-dir=.git`. Do not grep for `goo` alone: it matches "Google" in the map and form blocks.
2. **Any Blocks block that uses `hover-goo` or the goo filter**: the Card hover choice keeps `hover-goo` as an alias, so nothing breaks at once. Move each to `hover-blur` after the pin (task 156). Removing the alias is an open question for Marcos, not decided here.
3. Order: after the pin bump in docs/todo/marccent-blocks.md item 1.
