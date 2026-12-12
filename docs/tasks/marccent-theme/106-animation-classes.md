# Task 106: add generic motion classes to styles/base/animations.css
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#837
Branch base: master
Give to: Code in marccent-theme
Blocked by: the 1.0 unfreeze (after-1.0 item; do not start before 1.0 is released)
Needs Marcos: none (the file is decided: the existing `styles/base/animations.css`, per Marcos's note on #837)

## Goal

Four plain CSS classes that any element can take (`class="motion-spin"`), defined in the one animations file the
theme already has. A class has no `data-component` and needs no component markup. Nothing else changes: the component
rules keep their keyframes and timing.

## What already exists (checked on master, 2026-12-11)

There is no `styles/animations.css`. The animations file is `styles/base/animations.css` (200 lines). It is imported
by `styles/core.css` line 28 (`@import "./base/animations.css";`). It holds 15 `@keyframes`, all in one place, and
the component rules that use them:

| Keyframe | Line | Used by (line, same file unless noted) |
|---|---|---|
| `toast-in` | 35 | `.toast` (34), `.modal[open]::backdrop` (39) |
| `modal-in` | 40 | `.modal[open]` (38) |
| `drawer-in` | 44 | `.modal.drawer[open]` (42) |
| `drawer-in-start` | 45 | `.modal.drawer[data-side="start"][open]` (43) |
| `spinner-grow` | 50 | `.spinner` (49) |
| `loader-spin` | 55 | `.loader-ring, .loader-orbit, .loader-spin` (53); `.loader-spin` timing (54) |
| `loader-breathe` | 57 | `.loader-breathe` (56) |
| `loader-dots` | 59 | `.loader-dots` (58) |
| `loader-bars` | 66 | `.loader-bars` (65) |
| `loader-pulse` | 74 | `.loader-pulse::before, ::after` (72) |
| `loader-bar` | 76 | `.loader-bar` (75) |
| `loader-flip` | 78 | `.loader-flip` (77) |
| `divider-roll` | 172 | `.divider[data-motion="roll"]` (175), `[data-motion="tide"]` (176), `[data-motion="swell"]` (179) |
| `divider-bob` | 173 | `.divider[data-motion="swell"]` (179) |
| `divider-breathe` | 174 | `.divider[data-motion="breathe"]` (180) |

Countdown (lines 80 to 100) has no keyframe; it is transitions and a `data-digit` layout. Parallax (line 167) is a
`will-change` only: the script sets the value.

Keyframes outside this file (not moved by this task): `gauge-fill` (styles/components/gauge.css:7), `marquee`
(components/marquee.css:36), `float-in` (components/popover.css:29), `radar-grow` (components/radar.css:5),
`aurora-drift` (styles/designs.css:102, and the design and theme copies), `kinetic-rise` (designs.css:307 and copies),
`terminal-blink` (designs.css:619 and copies), `hover-glow-drift` (styles/hovers.css:383, already generic, owned by
hovers.css).

## Files

- Edit `styles/base/animations.css` only. Add one section (see Exact steps). No new file.
- Edit `tests/e2e/animation.spec.mjs` (add checks) and `scripts/conformance.mjs` (add one check).
- Edit `markup/cases.json` (add one case per new class, in the format the other cases use).
- Do NOT touch `core/orbit.js`, `styles/components/orbit.css`, or any file under `patterns/` (that is marccent-patterns).

## Exact steps

1. Open `styles/base/animations.css`. Find the `/* OFF SCREEN ... */` block and the `@media (prefers-reduced-motion: reduce)`
   block at the end of the file. The new section goes between them.
2. Add this section, with a header comment that says what it is:
   `/* GENERIC MOTION: plain classes for any element, not tied to a component. Each one uses an existing keyframe from this file. */`
3. Add the four classes. Each uses the keyframe that already exists in this file. Do not copy a keyframe; do not rename one.
   - `.motion-fade { animation: toast-in var(--duration) linear; }`
   - `.motion-spin { animation: loader-spin 1s linear infinite; }`
   - `.motion-breathe { animation: loader-breathe 1.4s ease-in-out infinite; }`
   - `.motion-bob { animation: divider-bob 5s ease-in-out infinite; }`
   Check each line against the file before you write it. If a name or line has moved, search by name.
4. In the existing reduced-motion block at the end of the file, add the four classes to the selector that stops motion:
   `.motion-fade, .motion-spin, .motion-breathe, .motion-bob { animation: none; }`. This is the same rule as hovers.css
   (moving parts stay still for visitors who ask for reduced motion).
5. Add one conformance check to `scripts/conformance.mjs`, next to the hovers check: every `motion-*` class in `styles/`
   is defined in `styles/base/animations.css` inside the GENERIC MOTION section, and that section has no selector that
   names a component (no `.btn`, `.loader-*` except the keyframe names, `.divider`, `.toast`, `.modal`, `[data-component]`).
6. Add one case per class to `markup/cases.json` (for example an element with `class="motion-spin"`), so the cases page
   shows each one moving.
7. Add to `tests/e2e/animation.spec.mjs`: for each class, the computed `animation-name` equals its keyframe name; with
   reduced motion emulated, `animation-name` is `none`.

## Candidates

The four classes are the only generic ones in this task. Each one's source is in the table above:

| Class | Keyframe (line) | What it does |
|---|---|---|
| `.motion-fade` | `toast-in` (35) | Fades in from opacity 0 |
| `.motion-spin` | `loader-spin` (55) | Turns one full turn, linear, infinite (1s) |
| `.motion-breathe` | `loader-breathe` (57) | Scales to .6 and dims to .4 at the middle, then back (1.4s) |
| `.motion-bob` | `divider-bob` (173) | Moves down 10% and back (5s) |

The component rules keep their own names, timing and rest of their rule. Nothing is renamed.

## Stays out (do not add)

- JS-driven motion: the Orbit turn in `core/orbit.js` (lines 111 to 125, Web Animations API, `period`). It is the
  freeze-exception work (PRODUCT-LINE.md section 3, exception b), not this task.
- Component keyframes: `modal-in`, `drawer-in`, `drawer-in-start`, `spinner-grow`, `loader-dots`, `loader-bars`,
  `loader-pulse`, `loader-bar`, `loader-flip`, `divider-roll`, `divider-breathe`. Each names one component's look.
- Keyframes in other files (listed above).
- `.countdown > i` transition (line 97) and the caret transition in `styles/base/base.css` (line 139).
- The atom glow (`box-shadow` set inline in `patterns/atom.html`, marccent-patterns).

## Checks

- `npm run build` passes.
- `npm run cases` shows each new class moving on the cases page.
- `npm test` passes, conformance included, with the new check.
- Playwright (`npm run e2e -- --trace off`): the new checks pass and the existing `tests/e2e/animation.spec.mjs` checks still pass.

## Done when

- `styles/base/animations.css` has the GENERIC MOTION section with the four classes, and the reduced-motion selector includes them.
- No keyframe was renamed or removed. The component rules are unchanged.
- The conformance check and the e2e checks are in place and pass.
- The PR says `Refs #837` (not Closes: #837 closes at the 1.0 release).
- Anything else you notice goes in your PR reply, not in this change.

## Notes

- Why one file: `styles/base/animations.css` is the file the theme already uses for motion, and `core.css` already imports it.
  A second animations file would duplicate it. Marcos chose this on #837.
- Why the `motion-` prefix: a new family needs its own class prefix (PRODUCT-LINE.md section 4, rule 12, as `hover-` for hovers).
  Check with `git grep -n "motion-" styles components` before you start. If the prefix is taken, stop and report.
- Why keyframes are not renamed: renaming would touch every component rule that uses them, which is a bigger change than
  this task. The later "better solution" (Marcos, 2026-12-11: "maybe later we can come up with a better solution") can
  rename them.
- After-1.0 scroll animations (docs/todo/after-1-0-utilities.md, section B) would add their own `motion-` classes in the
  same section.
- Later idea (Marcos): a setting per group, as the fonts have one. Not part of this task.

## Cleanup (Marcos, 2026-12-11: every animation lives in styles/base/animations.css)

Not part of the four classes above, and not to be done in this change. Record them as a follow-up issue after 1.0:
move these existing animation keyframes into `styles/base/animations.css`, in their own section, so that all
motion is in one file:
- `gauge-fill` (styles/components/gauge.css:7)
- `marquee` (styles/components/marquee.css:36)
- `float-in` (styles/components/popover.css:29)
- `radar-grow` (styles/components/radar.css:5)
- `aurora-drift` (styles/designs.css:102, and styles/designs/aurora.css:26, styles/themes/aurora.css:32)
- `kinetic-rise` (styles/designs.css:307, styles/designs/kinetic.css:23, styles/themes/kinetic.css:32)
- `terminal-blink` (styles/designs.css:619, styles/designs/terminal.css:18, styles/themes/terminal.css:24)
- `hover-glow-drift` (styles/hovers.css:383): a hover, so it stays in hovers.css per the hovers rule. Do not move it.
