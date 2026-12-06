# After 1.0: reuse Orbit for rings, clocks and gauges (decision pending)

Status: decision pending. After 1.0 (the freeze, PRODUCT-LINE.md section 3). No queue task. Nothing is built until Marcos
decides. Found 2026-12-06 from Marcos's question: could the analog clock, the progress ring, the gauge and the speedometer
use Orbit, and can the helpers and utilities be shared? Code-level facts were read on master 2010fb7.

## Short answer

- Not as Marcos framed it. Orbit places discrete items on a circle and lets one be picked. A gauge maps one value to an
  arc or a needle angle. A clock hand is a rotation driven by time. They share one thing: placing an item on a circle.
- The gauge and the speedometer are one component (`Gauge`, faces `ring` and `speedometer`). There is no progress-ring
  file. The ring is Gauge's ring face, and StatCard's `fill` ring.
- Recommendation: option C now (leave them alone, they are in the vanilla migration). After 1.0, option B1 only if Marcos
  wants it: one small `core/ring.js` that Orbit and RadialMenu share. No shared arc or value helper is worth it.

## What each one computes by itself (master 2010fb7)

| Component | Files (lines) | What it computes itself | Uses Orbit? |
|---|---|---|---|
| Analog clock | `components/ui/clock.js` (103, React), `core/clock.js` (61, vanilla), `styles/components/clock.css` (61) | Seconds since midnight into `--clock-time`; hands turn by CSS `calc`; 60 marks as SVG lines | No. Hands are CSS rotation. |
| Digital and flip clock | same | Text, or one digit per `.countdown` | No |
| Clock as a ring (OrbitClock) | `core/orbit.js` sync mode; OrbitClock is React-only (overnight-for-marcos.md, #194, #270) | Item index = floor(local ms / interval) mod count | Yes, already |
| Gauge (ring face) | `components/ui/gauge.js` (40, no JS), `styles/components/gauge.css` (74) | value / maximum, clamped to 0..1, into `--gauge-value`; conic-gradient ring | No |
| Speedometer | same, face `speedometer` | Needle `rotate(-90deg + fill * 180deg)`; half dial, CSS ticks | No |
| Progress ring | no file. `components/widgets/layout.js` StatCard (inline conic-gradient, `fill`); `styles/components/loading.css` (conic) | Percent into a conic-gradient | No |
| Radar | `components/ui/radar.js` (50), `styles/components/radar.css` (23) | Polar point per axis (sin, cos), value into a radius | No |
| Orbit | `core/orbit.js` (195), `styles/components/orbit.css` (56), React `components/visuals/effects.js` lines 15-190 | Ring placement by `rotate, translate, rotate`; pointer turns the short way; pick; autoPlay; period; sync | Is Orbit |
| RadialMenu | `core/radial.js` (57), `components/widgets/nav.js` (182, React) | Ring placement at `i * 360 / n - 90` with the same transform | Own ring |

## Where the overlap really is

1. **Ring placement (real).** The transform `rotate(a) translate(r) rotate(-a)` is written in four places: `core/orbit.js`
   (`at`, in the period animation), `components/visuals/effects.js` line 183 (OrbitItem), `components/widgets/nav.js`
   line 59 (RadialMenuItem), and `core/radial.js` (`paint`). The two React copies go when task 021 deletes React.
2. **Clock as a ring (already shared).** Orbit's sync mode is the clock's ring. Nothing more is needed for it.
3. **LiveClock class (true duplicate).** `components/ui/clock.js` and `core/clock.js` hold the same class. It ends when task
   021 deletes the React file.
4. **Value clamp (trivial).** `clamp` in `components/ui/gauge.js` and `Math.min(Math.max(...), 1)` in `components/ui/radar.js`.
5. **Ring fill (CSS, not JS).** Three conic-gradient rings (gauge.css, StatCard inline, loading.css). They are CSS, and
   a shared JS helper would not remove any of them.
6. **Already shared:** `core/in-view.js` (`watchInView`) and `core/motion.js` (reduced motion). Clock, Orbit and the
   animations use them. No change needed.

## Where they differ (why one Orbit cannot do all)

- Orbit: discrete items, one picked, the pointer turns to it. A value or a time has no item to pick.
- Gauge: one continuous value, drawn as an arc or a needle angle. Orbit has no arc and no needle.
- Clock hands: continuous rotation from the time. No items.
- Radar: a polygon of values on axes. No ring at all.

## Premise check (where Marcos's idea does not match the code)

1. The analog clock does not use Orbit. Its hands and marks are CSS and SVG. Only the clock as a ring (OrbitClock) does.
2. There is no "progress ring" component. The ring is in Gauge's ring face and in StatCard's `fill`.
3. The speedometer is not its own component. It is the `speedometer` face of Gauge.
4. The helpers are not duplicated much. Shared code already exists for in-view and motion. The duplicates are the LiveClock
   class (ends with task 021) and one transform string (four copies, two of them React).

## Options

- **A. Each component uses Orbit as it is.** Not possible for the gauge, the speedometer or the analog clock. Making Orbit
  draw arcs, needles and hands would grow `core/orbit.js` (195 lines) to serve three components. Not recommended.
- **B. Extract a small shared primitive.**
  - B1: `core/ring.js` with one function that places an element on a ring (angle, radius, the transform string). Orbit and
    RadialMenu call it. Two files change, plus the cases and the Orbit and radial specs.
  - B2: B1 plus a `clamp01` helper for the gauge and radar. Adds a third file for one line.
  - Gauges and radar keep their own code. Nothing else is shared.
- **C. Leave as is.** The vanilla port (tasks 015, 021, 030) removes the React duplicates. Gauge, radar and the clock keep
  their own small code.

## Recommendation: C now, B1 after 1.0 if Marcos wants it

- Why C now: tasks 010, 015, 020, 021 and 030 all touch clock.js, gauge, radar, nav.js and effects.js. A shared helper
  now means the same files are changed twice. Clock vanilla (PR #460, #461) is in flight.
- Why not A: wrong data model (see above).
- Pros of B1: one transform rule instead of two vanilla copies. Small change.
- Cons of B1: the gain is a few lines. It touches Orbit, so it needs the Orbit and radial cases on the cases page (Chrome
  PASS on the head commit), and `tests/e2e/orbit.spec.mjs`. Bundle size: not measured. The helper is a few lines, so it is
  expected to be small, but I have not built it to check.
- Freeze: a refactor. Not a feature, but after 1.0 under the rule for finishing existing work. Do not start before 1.0.
- Do not do: merge Gauge into Orbit. Do not add an arc helper for two arc users (both are CSS).

## Helpers that could be removed (exact)

1. The LiveClock class in `components/ui/clock.js`. Removed by task 021, with the React file.
2. The transform string in `components/visuals/effects.js` line 183 and `components/widgets/nav.js` line 59. Removed by task 021.
3. The transform string in `core/orbit.js` and `core/radial.js`. Kept, or replaced by `core/ring.js` under B1.
4. `clamp` in `components/ui/gauge.js` and the inline clamp in `components/ui/radar.js`. Only under B2, as one `clamp01`.
5. Nothing else. The `point` helper in `components/ui/radar.js` has one user; keep it.

## Later task (only if Marcos picks B1, after 1.0 and after task 021)

Issue, labeled `project: marccent-theme`, `after 1.0`, `idea`. Steps for Code:
1. Add `core/ring.js` exporting `placeOnRing(el, angle, radius)`, setting `el.style.transform` to
   `rotate(${angle}deg) translate(${radius}) rotate(${-angle}deg)`.
2. In `core/orbit.js`, use it for the position and the period animation's frames (the animation keeps its own keyframes).
3. In `core/radial.js`, use it in `paint`.
4. Run `npm test`. Run the Orbit and radial menu cases in a browser (Chrome verifies on the cases page). Expect no
   visual change.
5. No markup change. No settings change. Do not touch `dist/` (task 031).

## Decision for Marcos

Choose C now and B1 later (recommended), or C only. The answer goes in this file's status line.

Give to: Marcos
