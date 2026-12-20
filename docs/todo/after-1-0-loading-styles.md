# After 1.0: more loading styles, chosen by one setting

Status: not started. The work waits until the freeze ends (1.0.0 released, PRODUCT-LINE.md section 3). Issue #526 (marccent-theme, labels `after 1.0` and `project: marccent-theme`) tracks it. Written by Hub on 2026-12-06 from Marcos's request: "we need more loading options, same component with a drop down or something."

Marcos's idea, in plain words: no new components. The one `Loading` component offers more looks, and a single setting picks the look (a dropdown in the settings and the editor).

## What exists today (checked on master, commit f2964e1, 2026-12-06)

The dropdown already exists. Do not add a second one.

- `components/ui/loading.js`: props `require` (the children show once every value is truthy), `kind` (default `'spinner'`), `className`, `children`. A `spinner` renders `.square circle spinner`; every other kind renders `.loader-<kind>`.
- `markup/settings.json`, entry `Loading` (version 1): `kind` is a `text` setting with `choices`: `spinner`, `ring`, `dots`, `bars`, `pulse`, `orbit`, `bar`, `flip`. Sanitize: `class`. This list is the dropdown.
- `styles/components/loading.css`: one rule per `.loader-*` kind. `.spinner` is in the same file.
- `styles/base/animations.css`, lines 47 to 78: the keyframes. Lines 187 to 190: the reduced-motion block. Reduced motion does NOT stop a loader. It slows it to 3 s (the page still says it is busy). Keep that rule for new kinds.
- `markup/cases.json` and `markup/reference.json`: ONE case, "a spinner" (`kind: spinner`). The other 7 kinds have no case, so no test and no Chrome check covers them.
- Behavior: no JavaScript. `docs/VANILLA-MIGRATION.md` line 191 lists `ui/loading.js` as "none".

**The gap:** the dropdown exists, but 7 of its 8 choices have no case, so nobody checks them. That is the real work to finish.

## Proposed variants

| Kind | Status | What it is | Proposal |
|---|---|---|---|
| spinner | exists, default | pulsing dot | keep as the default |
| ring, dots, bars, pulse, orbit, bar, flip | exist, no case | the `.loader-*` looks | add one case each (step 1) |
| skeleton | new | a grey block with a light sweep, for a placeholder of content | add (CSS only, see below) |
| progress | not a Loading kind | shows a number from 0 to 100 | do NOT add here: Loading has no value input. Marcos decides if it becomes its own component (decision 3) |
| ring | already exists | the ring with a gradient | not new (the coordinator's list named it; it is already there) |

Recommended new variant: `skeleton` only. Keep the set small. Each new kind needs a case, a look at 3 widths and dark mode, and a reduced-motion check.

## How the dropdown maps to settings.json

- `kind` stays `type: text`, `sanitize: class`. Each kind is one entry in its `choices` array, in the same order as the CSS file.
- Add `"skeleton"` to the `choices` array, and to the list in the JSDoc of `components/ui/loading.js` (the `kind` line), in the same PR.
- The adapters (Marccent Blocks for WordPress) read `choices` and show the dropdown. Adapters only translate (PRODUCT-LINE.md rule 4). Do not write a dropdown by hand in an adapter.
- Code checks PRODUCT-LINE.md section 5 (the settings rules) and reports whether adding a choice changes `version`. Do not bump it without Marcos's OK.

## Reuse (do not write new tokens)

- Tokens: `--primary`, `--secondary`, `--radius`, `--spinner-duration` (already in `styles/tokens/`). Use `currentColor` for the text-colored kinds, as the existing `.loader-dots` does.
- Keyframes: add the new one to `styles/base/animations.css` next to the others. Add its class to the reduced-motion selector list (lines 189 to 190), with the same slower timing.
- Sizing: a loader is a block that fills its parent (PRODUCT-LINE.md section 4, rule 9). Components set no width and no outer margin. Use the existing `.self-stretch` and `.w-100` utilities where a parent shrinks it. Do not add `width` to `.loader-skeleton`.
- Layer: new rules go inside `@layer components` in `styles/components/loading.css`, as the others do.
- No `styles/site.css` (PRODUCT-LINE.md rule 4.1 bans it). No inline styles on a loader.

## Tests (TESTING.md, tier 1)

- Cases: one case per kind in `markup/cases.json`, `loading` array, each with `fields: { "kind": "<name>" }`. Then `npm run cases` and `reference.json` must match (`npm test` runs `markup.mjs --check`).
- Each case at 375, 768 and 1280, in light and dark: loads, no console errors, no horizontal scroll, screenshot.
- axe: no serious or critical violation. A loader has `role="status"` and `aria-label="Loading"`; keep both.
- Reduced motion: the Playwright run with `prefers-reduced-motion: reduce` must show each kind still running (slower), as the existing kinds do. Playwright, not Chrome (Chrome cannot emulate reduced motion, Marcos's rule 2026-12-01).
- Unit tests: none needed. `Loading` has no logic beyond picking a class.
- Chrome checks the cases page once the cases exist: `/#loading` on the head commit, one kind at a time.

## What Marcos must decide

1. **Which new variants.** Recommended: `skeleton` only. Other options: none, or `skeleton` plus `progress` as a separate component (decision 3).
2. **The default.** Recommended: keep `spinner`. Changing it changes every site that does not set `kind`.
3. **`progress`.** Recommended: no. It needs a value, so it is a different component (a Progress bar), and a new public component needs its own tests. Options: (a) leave it out; (b) its own `after 1.0` issue; (c) use StatCard's `fill` (already a 0 to 100 ring) and nothing new.
4. **The 7 missing cases.** These finish an existing feature, so they can go in before 1.0 as a `bug`/`feature` issue instead of waiting. Recommended: before 1.0, since the freeze allows finishing what exists (PRODUCT-LINE.md section 3). Marcos decides; Hub then moves the cases out of this todo.

## Order

1. Freeze ends (1.0.0 released). Or, if Marcos decides (decision 4), the 7 cases go in earlier as a `feature`.
2. Add `skeleton` (CSS, keyframe, reduced-motion entry, `choices`, JSDoc, one case).
3. Run `npm test` (conformance included). Chrome checks `/#loading` on the head commit. Merge gate as in AGENTS.md.
4. Adapters (Marccent Blocks, then the others) only after the theme release (PRODUCT-LINE.md section 4.4). Marccent Blocks picks the new choice up from `settings.json` through its pin.

## Must not

- Do not add a second dropdown, a new component, or new JavaScript for these looks.
- Do not stop a loader under reduced motion. Slow it, as the others do.
- Do not add `progress` to Loading.
- Do not start before the freeze ends, unless decision 4 says so.
