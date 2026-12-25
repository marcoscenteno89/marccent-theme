# Todo: marccent-blocks, after core is done (kept out of the active queue)
Set by Marcos, 2026-12-14: "make a todo for later; marccent-theme comes first, blocks come later."
Status: parked. Start only when the core (marccent-theme) work is done.
Repo: marccent-blocks
Give to: Code in marccent-blocks (later)
Blocked by: core work (marccent-theme). Do not queue these items before then.

## Items, in order

1. **Bump the theme pin in Blocks to the marccent-theme commit that holds PR #945 and later (currently pinned tests fail on 0057af3).** Issue: create one on marccent-blocks labelled `project: marccent-blocks`. Code's findings on pin 0057af3: `test:settings` and `test:blocks` fail.
2. **Fix the settings that go red on the bump:**
   - Clock (face setting),
   - DataTable (rows setting),
   - Orbit (period, tilt, direction, and the upgrade step at version 5),
   - `tools/deprecated.test.js`.
   Do these in the same PR as item 1 or right after it.
3. **Remove the Scenery block** (task 005, `docs/tasks/marccent-blocks/005-remove-scenery-block.md`, marccent-blocks issue #20). Runs only after the Scenery removal (theme PR #920) is on the pinned theme, which item 1 covers.
4. **Rebuild the Stat card block on the StatCard pattern** (task 006, `docs/tasks/marccent-blocks/006-rebuild-stat-card-block-on-pattern.md`, marccent-blocks issue #21). Runs after the pattern merged and the theme StatCard removal (PR #939) is pinned.

5. **Vanilla islands: the front end and the editor previews stop using React components** (task 008, `docs/tasks/marccent-blocks/008-vanilla-islands.md`, issue #39). Blocked by theme tasks 131, 146, 148, 150, 161, 164, 021 and 098 / 018b-d (see the task). Replaces item 4 of the old task 004 (`004-react-islands-after-021.md (removed 2026-12-24)`, dropped 2026-12-24).
6. **Remove the last React leftovers from Blocks** (task 009, `docs/tasks/marccent-blocks/009-remove-react-islands.md`, issue #40). Runs after 008, 003, 005 and 006.

## Notes

- Blocks stays out of the active queue until core is done.
- Task 005 is blocked by core work (see its header).
