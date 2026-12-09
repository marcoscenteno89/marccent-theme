# Task 023: move the site template into marccent-theme docs, for every adapter
Status: done
Repo: marccent-theme
Issue: #241
Branch base: master
Give to: Code in marccent-theme

## Goal

The site template's rules (today `wp/new-site-template`, in the `wp` repo) live in marccent-theme `docs/`, one file per topic, so
that every adapter and every site reads the same rules. Rules that only one adapter needs are marked with that adapter's name.

## Why this is blocked

1. The `wp` repo is not in the Code workspace for marccent-theme, and Code has no way to read it from here.
2. The template's files are needed before anything can be copied. Nothing in this task can be done from marccent-theme alone.

## Steps (when unblocked)

1. Get the template's files: Marcos gives access to the `wp` repo, or pastes each file of `wp/new-site-template/docs/` (and any rule files) into `docs/tasks/marccent-theme/023-site-template-source/`. Record which way was used in the PR body.
2. Create `docs/site-template/` in marccent-theme. Put one file per topic there. Copy the rules as written; do not reword them (a rewording is a separate change).
3. Mark every rule that applies to one adapter only with that adapter's name at the start of its line, for example `(marccent-wp only)`. A rule with no mark applies to every adapter and every site.
4. In `docs/SITE-BUILD.md` and `docs/SITES.md`, replace every mention of `wp/new-site-template` as the only home of the rules with a link to `docs/site-template/`.
5. Add a `docs/site-template/README.md` index: one line per file, and which adapters each file applies to.
6. Run `npm test`. Paste the output into the PR body.

## Checks

- `ls docs/site-template/` lists the files; `grep -c "(marccent-wp only)" docs/site-template/*.md` shows the WordPress-only marks.
- `npm test` exits 0.

## Done when

- Every rule file of the template is in `docs/site-template/`, or is listed in the PR body as "not moved, reason".
- No file in marccent-theme names `wp/new-site-template` as the only home of the rules.
- The `wp` repo's template points to `docs/site-template/` and keeps no second copy (a separate change in the `wp` repo, listed as a dependent in the PR body).
- The PR lists every dependent from `npm run affected` and says what each needs.

## Notes
- Status detail, moved out of the header (2026-12-09 cleanup): PR #257, merge fb9eceb; Issue #241.

Blocked until Marcos gives access to the `wp` repo or pastes the template's files (step 1). Hub changes the status to `open` then.
Location `docs/site-template/` is Hub's choice; Code follows it unless the template's files show a reason not to, and then stops and asks.
