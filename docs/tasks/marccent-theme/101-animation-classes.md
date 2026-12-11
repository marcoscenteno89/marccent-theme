# Task 101: move the generic Orbit motion into CSS animation classes
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#837
Branch base: master
Give to: Code in marccent-theme
Blocked by: the 1.0 unfreeze (this is an after-1.0 item; do not start before 1.0 is released)
Needs Marcos: the file name. Hub's recommendation: `styles/motion.css` with classes `motion-*` (see Notes). Hub posts a decision card; this task is updated to the answer before Code starts.

## Goal

Generic motion lives in plain CSS classes that any element can take (`class="motion-spin"`), not in a component's
own CSS. A class works on any element, with no `data-component` and no component markup. The component rules that
hold the same keyframes now point to the generic class.

## Files

- Create `styles/motion.css` (the file name Marcos picks; see Needs Marcos). Import it in `styles/core.css` the same way
  `hovers.css` is imported there (line 32: `@import "./hovers.css";`), on the line after it.
- Edit `styles/base/animations.css`: move the keyframes listed below out of it, and point the component rules at the
  new names.
- Edit `tests/e2e/animation.spec.mjs` (add checks) and `scripts/conformance.mjs` (add one check).
- Edit `markup/cases.json` (add one case per new class, in the format the other cases use).
- Do NOT touch `core/orbit.js`, `styles/components/orbit.css` or any file under `patterns/` (other repo).

## Exact steps

1. Open `styles/base/animations.css`. Find each keyframe in the table below by its name and line. The line numbers are
   from master on 2026-12-11; if they moved, search by name.
2. For each row of the table, create the class in `styles/motion.css`: copy the keyframe under the new name
   (`motion-spin`, and so on), and write one class rule that sets `animation` with the duration and easing given in the
   table. Put one comment line above each class that says what it does.
3. In `styles/base/animations.css`, change each component rule that used the old keyframe name so it uses the new name.
   Keep the component's own timing (duration, delay, iteration) in the component rule. Delete the old `@keyframes`
   only when nothing in the file uses it any more.
4. Keep the reduced-motion rule in `styles/motion.css`: under `@media (prefers-reduced-motion: reduce)`, every
   `motion-*` class gets `animation: none`. This is the same rule as hovers.css (moving parts stay still).
5. Add one conformance check to `scripts/conformance.mjs`, next to the hovers check: every `motion-*` class is defined
   in `styles/motion.css`, and that file has no selector that names a component (no `.btn`, no `[data-component]`,
   no `.loader-`, no `.divider`, no `.toast`, no `.modal`).
6. Add one case per class to `markup/cases.json` (for example an element with `class="motion-spin"`), so the cases page
   shows each one.
7. Add to `tests/e2e/animation.spec.mjs`: for each class, the computed `animation-name` is the class's keyframe; with
   reduced motion emulated, `animation-name` is `none`.

## Candidates (the generic ones, with where they are today)

All line numbers are in `styles/base/animations.css`.

| New class | Moves this keyframe (line) | Used today by (line) | What it does |
|---|---|---|---|
| `.motion-fade` | `toast-in` (35) | `.toast` (34), `.modal[open]::backdrop` (39) | Fades in from opacity 0 |
| `.motion-spin` | `loader-spin` (55) | `.loader-ring, .loader-orbit, .loader-spin` (53) | Turns one full turn (`rotate: 1turn`), linear, infinite. Timing: 1s |
| `.motion-breathe` | `loader-breathe` (57) | `.loader-breathe` (56) | Shrinks to scale .6 and dims to opacity .4 at the middle, then back. Timing: 1.4s ease-in-out, infinite |
| `.motion-bob` | `divider-bob` (173) | `.divider[data-motion="swell"]` (179) | Moves down 10% and back (`translateY(10%)` at 50%). Timing: 5s ease-in-out, infinite |

Each row: the component keeps its own timing and the rest of its rule. The generic class gets only the keyframe and one
default timing.

## Stays out (do not move)

- JS-driven motion: the Orbit's continuous turn in `core/orbit.js` (lines 111 to 125, Web Animations API, `period`).
  The part of the turn that keeps the item faces upright is JS. Leave it. It is the freeze-exception work (PRODUCT-LINE.md
  section 3, exception b), not this task.
- Component-specific keyframes: `spinner-grow` (50), `loader-dots`, `loader-bars`, `loader-pulse`, `loader-bar`,
  `loader-flip`, `modal-in`, `drawer-in`, `drawer-in-start`, `divider-roll`, `divider-breathe`, the countdown (lines 80
  to 100). They name one component's look.
- `.countdown > i` transition (line 97): one component.
- The caret rotate transition in `styles/base/base.css` (line 139): one component.
- The atom glow (a `box-shadow` set inline in `patterns/atom.html`). That file is in marccent-patterns, not this repo.
  Do not touch it here.

## Checks

- `npm run build` passes.
- `npm run cases` shows each new class on the cases page with motion.
- `npm test` passes (conformance included, with the new check).
- Playwright (`npm run e2e -- --trace off`): the new checks pass; `tests/e2e/animation.spec.mjs` existing checks still pass.

## Done when

- `styles/motion.css` exists and holds the four classes above.
- Each of the four keyframes is removed from `styles/base/animations.css` (or still used there, with a reason in the PR).
- The conformance check and the e2e checks are in place and pass.
- The PR says `Refs #837` (not Closes: the issue is closed when 1.0 is released, after the unfreeze).
- Anything else you notice goes in your PR reply, not in this change.

## Notes

- Why the file: `styles/hovers.css` is the precedent for a utility family (PRODUCT-LINE.md section 4, rule 12). A
  keyframe in `styles/base/animations.css` is the precedent for a component's motion (docs/todo/after-1-0-loading-styles.md,
  line 42). Both rules exist. The file name is Marcos's choice; see Needs Marcos.
- Why `motion-*` prefix: a new utility family needs its own class prefix (rule 12: `hover-` for hovers). `motion-` is
  unused today. Check with `grep -rn "motion-" styles components` before you start; if it is taken, stop and report.
- The name does not block the after-1.0 scroll animations (docs/todo/after-1-0-utilities.md, section B). Those can
  join `motion.css` later with a `motion-` class each.
- Later: a better solution than plain classes (Marcos, 2026-12-11: "maybe later we can come up with a better solution").
  The idea is a setting per group, as the fonts have one. Not part of this task.
- No new feature here. Only the move and the classes above. Nothing in components changes except the keyframe name.
