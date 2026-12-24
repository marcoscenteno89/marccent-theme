---
name: js-code-cleanup-classes
description: Todo: at the end of the vanilla migration, a JS code cleanup that uses classes where several functions share state
---

# Todo: JS code cleanup at the end, classes where they fit

Source: Marcos, 2026-12-10 (project thread). He wants classes used "when several functions are handled better by a class instance". He said it is part of the JS code cleanup at the END, after the vanilla migration.

## What to do later

1. Only after task 021 (React deleted) and the rest of the vanilla migration in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) have merged.
2. Find the `core/` and `lib/` files where several exported functions share state (for example `core/store.js`, already a class). Write those as one class instance each.
3. Pure helpers stay plain exported functions (`core/ring.js` is the example). Do not wrap them in a class.
4. Do not rewrite a working file only for this style. Change the files in the cleanup round, with tests passing before and after.

## Not yet

- No coding rule is changed now. Agents do not apply this while the migration runs.
- Owner: Hub writes the cleanup task when the migration is done. Give to: Marcos (confirm the end-of-migration timing).
