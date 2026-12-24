# Task 027: vanilla JS for DataTable (filter, sort, page)
Status: done (PR #551 merged; define('data-table') is on master, core/components.js). Hub, 2026-12-11.
Dependency: No task before it. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #263 (marccent-theme: React data-table has no task, vanilla JS migration; part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

`DataTable` gets a plain-JS setup in `core/`, wired with `define()`, so the table filters, sorts and pages with no React.
The rules already exist in `core/data-table.js` (`tableRows`, `nextSort`, `ariaSort`, `sortIcon`, `rangeText`). Do not
change those rules. The React file `components/ui/data-table.js` stays in place until task 021 deletes it.

## Why open

No task before it. It touches only `core/data-table.js`, `core/components.js` and the markup/cases for data-table. It
does not depend on tasks 014 to 020. It does add one `define()` line to `core/components.js`, which every core task
also edits: start it after the PR before it in the queue merges (see the order in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24)), or
rebase after it.

## Components in this task

- `components/ui/data-table.js` (the React file to port; deleted in task 021)

## Exact steps

1. Read `components/ui/data-table.js`. It renders: an `Input` (type search, name `filter`, label `Filter <label>`) when
   `search` is true; a `div` with `data-component="data-table"`, `data-page-size`; a `table` with a visually hidden
   `caption`; header buttons with `data-component="button"`, `data-name`, `data-sort` for each sortable column; body
   cells with `data-value`; a `Pagination` when `pageSize > 0` and there is more than one page; and a `p aria-live="polite"`
   with the range text.
2. Check `markup/reference.json` for `data-table`. If the markup in the React file is not in the reference, stop and
   tell Marcos in the PR body (do not invent markup).
3. In `core/`, write `dataTable(root)`:
   - Read the rows and columns from the server-rendered markup (the `<tbody>` rows and the `<th>` headers, and their
     `data-value`). Keep the same classes and attributes the React version renders, so `markup/settings.json` is unchanged.
   - Filter: on `input` of the search box, call `tableRows(rows, { query, value, keys, sort })`, reset to page 1, and
     redraw the body.
   - Sort: on a header button click, set `sort = nextSort(sort, key)`; update `aria-sort` with `ariaSort`, and the icon with
     `sortIcon`.
   - Page: use the existing `Pagination` plain-JS setup if one exists in `core/` (grep `core/` for `pagination`). If none
     exists, stop and open an issue for it; do not write a second pagination.
   - Status line: set its text with `rangeText(current, size, shown.length)`.
4. Register it: `define('data-table', dataTable);` in `core/components.js`.
5. Run `npm run markup`, `npm run build`, `npm test`. Paste the output into the PR body. Check `git diff --stat dist/`
   and say what changed.
6. On the cases page, check the data-table case at 375, 768 and 1280 px: the filter narrows the rows, a header click
   sorts ascending, then descending, then back to the original order, and the status line changes.

## Checks

- `npm test` passes (paste the last lines of the output).
- `npm run build` runs, and `dist/marccent.js` contains `data-table`.
- The data-table case works at the three widths (Chrome checks it on the PR head, see the Chrome task that Hub writes).

## Done when

- `dataTable` is in `core/` and registered with `define('data-table', ...)`.
- The React file is untouched (task 021 deletes it).
- The PR body lists the checks you ran with their output, and the case result at 375, 768 and 1280 px.

## Notes

- Not blocked. Default for every open question: keep the current markup and the current props. Nothing here needs Marcos.
- Give to: Code in marccent-theme.
