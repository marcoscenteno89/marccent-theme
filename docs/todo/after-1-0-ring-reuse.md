# After 1.0: one helper for items and values that move by angle (decision pending)

Status: decided 2026-12-06 (Marcos: option C; freeze exception to open the tasks now, decision card). Helper now, after 1.0. Queue tasks: 033 (`core/ring.js`, issue #522) and 034 (Orbit and radial switch, issue #523), opened 2026-12-06 as a freeze exception (Marcos, decision card "Open now as a freeze exception"); 034 prefers after 033 and rebases if 033 or PR #323 is unmerged. Task 030 (radar, gauge) uses the helper. The thin `data-component="ring"` (layered option) stays a later decision, not in any task.
Found 2026-12-06. First draft (Orbit as the base) was wrong: Marcos (2026-12-06) meant a generic helper for "items that move in
circles", which Orbit, the radial menu, the radar, the gauge and the clock could all use. Orbit is one consumer, not the base.
Code facts read on master 2010fb7.

## Short answer

- Yes, a small generic helper is doable and worth it, but only as a sequenced change after 1.0.
- The helper is five pure functions in `core/ring.js`: a fraction from a value, an angle from a fraction, a shortest turn,
  a transform string for a point on a ring, and a polar point for SVG. No DOM, no timers, no state.
- Today the same angle rules are written in six places. Two are duplicates of each other (the shortest-turn line), and the
  rest are per-component. Four of the six are React and go away with task 021.
- Recommendation: after 1.0, write `core/ring.js` with its first two consumers, the vanilla Orbit and radial menu, after task
  021 and after the radial ring in PR #323 lands. Radar and gauge use it when their vanilla ports (task 030) happen.
  The clock, the progress rings and the speedometer keep their CSS math (see "Stays out").

## Convention

Angles are degrees. 0 is 3 o'clock, clockwise, the way CSS `rotate` and SVG use it. The top is -90. Everything below uses this.

## API sketch (`core/ring.js`)

```js
// 0 = 3 o'clock, clockwise (CSS and SVG). Angles in degrees.
export const fraction = (value, max = 1, min = 0) => Math.min(Math.max((value - min) / (max - min), 0), 1); // max > min
export const angle = (f, start = 0, sweep = 360) => start + f * sweep;     // a fraction on an arc
export const turn = (from, to) => ((to - from) % 360 + 540) % 360 - 180;   // shortest signed turn, -180..180
export const ringTransform = (deg, radius) =>                               // an item on a ring, its face upright
  `rotate(${deg}deg) translate(${radius}) rotate(${-deg}deg)`;             // radius: a CSS length or var()
export const polar = (r, deg, c = 50) =>                                    // [x, y] in a 100-unit SVG box
  [ c + r * Math.cos(deg * Math.PI / 180), c + r * Math.sin(deg * Math.PI / 180) ];
```

Examples: a radial item i of n is `ringTransform(angle(i / n, -90), radius)`. A needle over 180 degrees is
`angle(fraction(value, max), -90, 180)`.

## What it owns, and what stays out

Owns: the math only, the same in every consumer.

Stays out:
- Timers, sync to the clock, reduced motion, watchInView (already in `core/in-view.js` and `core/motion.js`).
- Pick and selection state, pointer wedge width (`effects.js` line 121, Orbit only).
- CSS math. Clock hands (`styles/components/clock.css` lines 28-30, `calc(... / 120)`, `/ 10`, `* 6`) and the gauge needle
  (`gauge.css`, `calc(-90deg + var(--gauge-fill) * 180deg)`) already turn values into angles in CSS. Moving that into JS would
  move styles out of CSS, which the markup engine does not allow (PRODUCT-LINE.md section 4).
- Conic rings (StatCard fill in `components/widgets/layout.js`, `loading.css`, `gauge.css`). Percent to conic is CSS.

## Consumers: exactly what each replaces

Vanilla (stays after task 021):

| # | File and line | Today | Replaced by | Note |
|---|---|---|---|---|
| 1 | `core/orbit.js:51` | `i * (360 / count) + startAngle` | `angle(i / count, startAngle)` | |
| 2 | `core/orbit.js:90` | `((angles[i] - turn) % 360 + 540) % 360 - 180` | `turn(turn, angles[i])` | Same line as #6 |
| 3 | `core/orbit.js:118` | the `at()` string `rotate(...) translate(var(--orbit-radius)) rotate(...)` | `ringTransform(deg, 'var(--orbit-radius)')` | Used by the period animation |
| 4 | `core/orbit.js:30` | `angleOf` reads the angle back out of the inline transform | Stays while the markup carries the angle in its transform | Removing it changes markup. Task 012 says markup stays. Out of scope for the first pass. |
| 5 | `core/radial.js:28-29` | `(i * 360) / n - 90` and its transform string | `ringTransform(angle(i / n, -90), radius)` | |

React (removed by task 021, nothing to port):

| # | File and line | Today | Note |
|---|---|---|---|
| 6 | `components/visuals/effects.js:42` | same shortest-turn line as #2 | Goes with 021 |
| 7 | `components/visuals/effects.js:31`, `:120` | `this.step = 360 / count`, `angleOf` | Goes with 021 |
| 8 | `components/visuals/effects.js:183` | Orbit item transform string | Goes with 021 |
| 9 | `components/widgets/nav.js:34`, `:59` | radial item angle and transform | Goes with 021 |

Vanilla, in task 030 (its port uses the helper, no new behavior):

| # | File and line | Today | Replaced by |
|---|---|---|---|
| 10 | `components/ui/radar.js:14` | `(i * 360 / n - 90) * Math.PI / 180`, cos and sin | `polar(R * fraction(v, max), angle(i / n, -90))` |
| 11 | `components/ui/radar.js:36` | `Math.min(Math.max(a.value / maximum, 0), 1)` | `fraction(a.value, maximum)` |
| 12 | `components/ui/gauge.js:10` | `clamp` | `fraction(value, maximum)`. Gauge has no other JS. The needle stays CSS. |

Not a consumer: `components/ui/clock.js` and `core/clock.js` (the clock's time math is CSS, see "Stays out").

## Test impact

- Unit tests for `core/ring.js` (pure, cheap): `turn` wraps across ±180, `angle` with start and sweep, `polar` at 0 gives (r + 50, 50).
- `tests/e2e/orbit.spec.mjs` and the orbit and radial cases on the cases page (Chrome, on the head commit). Expect no visual change.
- `tests/e2e/radar.spec.mjs` and `gauge.spec.mjs` when task 030 ports them. Clock spec untouched.
- No markup change, no settings change, no `dist/` commit (task 031).

## Options

- A. Keep as is. The duplicates die with React (#6-#9). Vanilla keeps #1-#3 and #5 as separate copies. Lowest risk, no gain beyond 021.
- B. `core/ring.js` now, with all consumers. Not recommended: it adds a file to a migration that is still moving (tasks 010, 022,
  025, 030), so the same files change twice.
- C. (recommended) `core/ring.js` after 1.0, written with its first consumers (orbit, radial) after task 021 and the radial ring
  (PR #323) land. Radar and gauge use it in their task 030 port.

## Three shapes compared

1. **Helper only (`core/ring.js`, functions).** Consumers keep their own markup and DOM and call the math.
   - Makes sense for: gauge and clock (a value or a time, not items), and StatCard and loading rings (CSS only, nothing to call).
   - Pros: no markup change, no new `data-component`, works for CSS-only parts. Cons: each consumer still repeats the DOM glue
     (the loop that sets each item's transform, the radius read, the reduced-motion check).
2. **Generic component only (`data-component="ring"`).** One component places its children on a ring and every consumer is a
   configuration of it: Orbit (ring + pointer + hub), radial menu (ring + open state), gauge (one child, a needle), clock (one
   child, a time source).
   - Does not make sense as a whole. The gauge and the clock are not rings of children. Their props would be a union of modes
     (`value` or `time`, `needle` or `hands`), which is a sign the abstraction is wrong. The gauge is CSS-only today and would
     gain JS it does not need. Orbit's markup contract is fixed by task 012 (markup unchanged), and the WordPress blocks and
     content sites read it. A new component is a new settings entry, new cases, a new Chrome check, and an extra markup
     contract every site must keep (PRODUCT-LINE.md section 6).
3. **Both, layered.** The helper is the math under. A thin generic ring component is built only on top, for children that sit on
   a ring. This is what Orbit's `positions` mode already is: a ring alone with no items, `data-positions` and
   `data-start-angle` (core/orbit.js header). The radial menu is the second user of that shape.
   - Makes sense: yes, for the ring part only. Gauge, clock and the conic rings stay helper-only (no component).

**Recommendation: 3, but with the component kept thin and only where two ring users need the same markup.** Build the helper
first (after 1.0). Add the generic ring component only if the radial menu's ring and Orbit's `positions` mode end up with the
same markup, and only then. Until then, the helper alone (1) is enough.

Props of the generic ring component (`data-component="ring"`, markup-engine attributes, all optional):

| Prop (attribute) | Default | Meaning |
|---|---|---|
| `radius` | `5rem` (Orbit: `var(--orbit-radius)`) | A CSS length, set as `--ring-radius` |
| `start` | `0` | Degrees of child 0 (radial menu: `-90`, the top) |
| `sweep` | `360` | Degrees the children share. `180` for a half ring |
| `direction` | `1` | `-1` for counter-clockwise (Orbit's period) |
| `period` | none | Seconds per full turn; the ring turns on its own (Orbit) |

Not props: picked or open state (the consumer owns it), timers (autoPlay stays in Orbit), sync to the clock (Orbit's `sync`),
reduced motion (`core/motion.js`), the pointer and hub (Orbit).

## Recommendation summary

- After 1.0: `core/ring.js` (helper), first with its two vanilla users, orbit and radial, after task 021 and PR #323 land.
- The generic component is a second step, only if option 3's condition holds. Not in 1.0.
- Radar and gauge use the helper in their task 030 port. Gauge and clock do not become components.
- Honest cons: the gain is small (about 15 lines and one angle rule), it touches Orbit and the radial menu (both have Chrome
  checks), and bundle size is not measured. Not in 1.0: the freeze allows finishing, not refactoring, and both files are in
  active PRs.

## Decision for Marcos

Option C after 1.0 (helper now, component later only if the condition holds), option A (no helper), or option 2 (component only, which I advise against). One answer on this file's status line.

Give to: Marcos
