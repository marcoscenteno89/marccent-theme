# Task 003: SettingsPanel generated from settings (#21, Option A), with the role fonts in site settings
Status: open
Repo: marccent-theme
Issue: marccent-theme#21
Branch base: master
Give to: Code in marccent-theme

## Goal

Finish issue #21 (T-022: Admin and editor screens are hand-built) with Option A: the theme's `SettingsPanel` is generated from the settings files, and each adapter passes only its own controls. Marcos ruled 2026-11-12 that #21 gets done.

Marcos decided on 2026-11-20 that the four role fonts (body, heading, display, mono) live in the site settings, so the panel generates their controls like every other setting. This replaces the ad-hoc `theme.fonts` path that PR #155 added to `core/apply.js`.

Reference only: `948b6a4` (settingsFields and SettingsPanel) and `d676305` (site-wide settings, the role-font file). Read them with `git show 948b6a4:components/theme/settings-panel.js` and `git show d676305:markup/site-settings.json`. Do not copy commits into the branch. The code is written new in plain JS under `core/` or `lib/`: no React, no `'use client'`, no `../ui/` imports.

Do not change `docs/PRODUCT-LINE.md`, even though `d676305` touches it.

## Pieces

Split on 2026-12-23 (#21). Each piece is its own issue. Each piece's PR says `Part of #21`. Only the last piece's PR may say `Fixes #21`, and only when its gap list is empty.

1. **Rewrite task 003's steps for plain JS** — issue #1229 (this change, docs only). Depends on: nothing.
2. **settingsFields: a component's settings as form fields (plain JS)** — issue #1230. Depends on: piece 1. Creates `core/settings-fields.js` and `tests/unit/settings-fields.test.mjs`.
3. **SettingsPanel: draw the generated fields in the DOM (plain JS)** — issue #1231. Depends on: piece 2. Creates `core/settings-panel.js` and `tests/e2e/settings-panel.spec.mjs`.
4. **Role-font settings and the choicesFrom 'fonts' source** — issue #1232. Depends on: nothing (independent of pieces 2 and 3). Creates `markup/site-settings.json`; changes `scripts/conformance.mjs`. See "Role-font entries" below.
5. **Apply step: roles come from the four font\* site settings; remove theme.fonts** — issue #1233. Depends on: piece 4. Changes `core/apply.js`; new `tests/unit/apply-roles.test.mjs`. See "Apply step" below.
6. **Option A check and PR: every setting shows in the generated panel** — issue #1234. Depends on: pieces 2, 3, 4 and 5. Changes `scripts/conformance.mjs` or adds a test file in `tests/unit/`; the PR body holds the gap list.

Pieces 2 and 4 can run in parallel. Piece 5 waits for piece 4. Piece 6 runs last.

## Role-font entries

Piece 4 adds four entries to `markup/site-settings.json` under `settings`, one per role. Each is a registry font id from `markup/fonts.json`, or empty for the style's own font:

- `fontBody`: `{"type": "text", "about": "The body font: a registry font, or empty for the design style's", "choicesFrom": "fonts", "sanitize": "class"}`
- `fontHeading`: the same, `about`: "The heading font: a registry font, or empty for the design style's"
- `fontDisplay`: the same, `about`: "The display font: a registry font, or empty for the design style's"
- `fontMono`: the same, `about`: "The monospace font: a registry font, or empty for the design style's"

Use the field names above exactly. Piece 5 reads them by these names.

`choicesFrom: "fonts"` is a new source. Its choices are the keys of `markup/fonts.json` (the registry), with `''` as the first choice (None). Add the check to `scripts/conformance.mjs` next to the existing `choicesFrom` handling (`git grep -n choicesFrom -- scripts`).

## Apply step

Piece 5:

1. In `core/apply.js`, the line `const roles = theme.fonts ?? defaults.fonts ?? {};` (from #155) is replaced. The roles come from the same object as `theme.design`, the site settings. Find where `theme.design` is built (`grep -rn "design" core/ lib/ | head`) and read the four `font*` keys from it. Map them to the roles: `fontBody` to `body`, `fontHeading` to `heading`, `fontDisplay` to `display`, `fontMono` to `mono`.
2. Keep `fontVars`, `fontsFor` and `loadFonts` in `lib/fonts.js` as they are. Only the source of `roles` changes.
3. Remove the `defaults.fonts` fallback. If the defaults file has no `fonts` key, nothing is needed.
4. If the theme object has no `font*` keys yet, add them there. Report the exact path you find. Do not guess a path.

## Files

Pieces 2 to 6 create or change: `core/settings-fields.js`, `core/settings-panel.js`, `core/apply.js`, `lib/fonts.js` (only if the `roles` source needs it), `markup/site-settings.json`, `scripts/conformance.mjs`, and the new tests named in the pieces above.

## Checks

Each piece's PR pastes the output of its own checks. Piece 6 pastes all of them:

- `npm test`. Paste the output. Expected: exit 0.
- `npm run conformance`. Paste the output. Expected: exit 0, and the four `font*` settings pass the settings check (type, sanitize, choices).
- `npm run build`, then `npm run build` again, then `git diff --exit-code -- dist`. Paste the output. The second diff must be empty.
- Show that `theme.fonts` no longer appears: `git grep -n "theme.fonts" -- core lib`. Paste the output. Expected: no lines.

## Done when

- Each piece's PR has its checks pasted, and no PR changes `docs/PRODUCT-LINE.md`.
- The four `font*` entries are in `markup/site-settings.json`, `core/apply.js` reads them, `theme.fonts` is gone, and the check output is pasted in piece 6's PR.
- The gap list is in piece 6's PR body.
- Give Hub: the branch, the PR link, the gap list, the check output. Hub verifies CI and merges.

## Chrome check (after the PR is merged, not in this task)

On wp.localhost, with the site settings in wp-admin:
1. Set the body font to a registry font that differs from the design style's (for example `fraunces`). The body text renders in it, not the style's font.
2. Set the heading font to another (for example `bangers`). The headings render in it.
3. Clear both. The style's own fonts come back.
4. The page's `<head>` has a `<link data-font>` for each font chosen, and none for an unchosen one.

Chrome reports to Marcos. Hub then sets this task to `done`.

## Notes

- rc.26 is tagged (`v1.0.0-rc.26` at `ba5aa11`, PR #178). Unblocked: Status is `open`.
- The four role fonts are the only new settings. Anything beyond #21 is an issue, not part of this change.
- The Decisions line for this choice is in PRODUCT-LINE.md section 9 (added in the same docs PR as this task).

## Queue note (Hub, 2026-12-01)

Queued behind the vanilla JS migration (Marcos, 2026-12-01: "give vanilla js priority"). Resume only after task 021 merges. Hub changes this Status line.
