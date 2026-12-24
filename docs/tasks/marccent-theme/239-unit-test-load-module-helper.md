# Task 239: share the identical `loadModule` test helper
Status: open
Repo: marccent-theme
Issue: marccent-theme#1381
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

Three unit test files define the same `loadModule` function. Move it into one helper module under `tests/unit/helpers/`. The only difference between the copies is the prefix given to `mkdtemp`; that becomes a parameter. No test changes result.

## Read first (the comparison, done on master 9e6000d)

The function body is identical in `tests/unit/palette-cards.test.mjs`, `tests/unit/palette-swatches.test.mjs` and `tests/unit/theme-toggles.test.mjs`: esbuild `build` with `bundle: true`, `write: false`, `format: 'esm'`, `platform: 'node'`, loader `.js: 'jsx'`, `.css: 'empty'`, define `process.env.NODE_ENV` as `"test"`, then writes `bundle.mjs` into a temp directory and imports it. The three copies differ only in the `mkdtempSync` prefix (`palette-cards-`, `palette-swatches-`, `theme-toggles-`).

Also identical in all three: the `ROOT` constant above it, which is `join(dirname(fileURLToPath(import.meta.url)), '..', '..')`. In the helper, the path is one level deeper, so it needs three `..`.

## Files

1. NEW `tests/unit/helpers/bundle-module.mjs`:
   - `ROOT` = `join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')`.
   - `export async function loadModule(source, prefix)`: the same body as the three copies, with `mkdtempSync(join(tmpdir(), prefix))`.
   - Imports: `build` from `esbuild` (copy the import line from one test file), and the `node:fs`, `node:os`, `node:path`, `node:url` imports the body needs.
2. `tests/unit/palette-cards.test.mjs`, `tests/unit/palette-swatches.test.mjs`, `tests/unit/theme-toggles.test.mjs`: delete the local `ROOT` (only if it is used nowhere else in the file; check with grep) and the local `loadModule`; import `{ loadModule }` from `./helpers/bundle-module.mjs`; change each call to `loadModule(source, 'palette-cards-')` (and the matching prefix for each file). Remove imports that are now unused (`esbuild`, `mkdtempSync`, `writeFileSync`, `tmpdir`, `pathToFileURL`) only if grep shows no other use in that file.

## Exact steps

1. `grep -n "loadModule\|ROOT" tests/unit/palette-cards.test.mjs tests/unit/palette-swatches.test.mjs tests/unit/theme-toggles.test.mjs` and paste the output in the PR body.
2. `git checkout -b claude/239-unit-load-module master`
3. Make the edits above.
4. Run `node --test tests/unit/*.test.mjs` before and after; the test count must not change (paste the `# tests` and `# pass` lines both times).
5. Commit, push, open the PR (body starts with `Closes #1381`), stop.

## Checks

- `node --test tests/unit/*.test.mjs`: same number of tests, all pass.
- `npm test` passes.
- `grep -rn "async function loadModule" tests/unit` prints one line (the helper).

## Done when

One `loadModule` definition exists under `tests/unit/helpers/`, the three tests import it, and the checks pass.

## Notes

- Helper files under `tests/unit/helpers/` do not end in `.test.mjs`, so `node --test tests/unit/*.test.mjs` does not run them as tests. Confirm with the test count.
- MDN is not needed: no browser API is used or changed.
