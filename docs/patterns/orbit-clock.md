---
name: Orbit clock: where the original survives
description: Recovery record for the React OrbitClock, Solar system and Atom patterns removed by #349 and #359. Read before touching them.
---

# Orbit clock (and Solar system, Atom): where it survives

Written 2026-12-06 to stop the Orbit clock being lost. Refs #270, #194. Nothing here is a rule; it records facts and the SHAs to recover from.

## Short answer

- **The Orbit clock's React code survives**, in git history of this repo. It is not in master, and not in any file on master.
- **The Orbit clock's pattern markup (`patterns/orbit-clock.html`) is not in this repo at any commit.** It is said to live in marccent-patterns, which this session cannot read (outside its GitHub scope). Marcos has to check that repo; see "What Marcos checks".
- **Solar system and Atom markup survive in this repo**, in `markup/reference.json` at `f9c472b`. Their React code survives there too.
- **The theme's cases never had an Orbit clock case.** `markup/cases.json` has only synced Orbit cases (a tick every second, and a clock's minutes). The Clock panel's markup is the Clock case in `markup/reference.json` (master).

## Where each piece survives

| Piece | Where | How to get it |
|---|---|---|
| OrbitClock (React), HOURS | `f9c472b:components/visuals/effects.js` lines 183-213 | `git show f9c472b:components/visuals/effects.js` |
| SolarSystem (React), its planets | `f9c472b:components/visuals/effects.js` (about lines 270-330) | same file |
| Atom (React) | `f9c472b:components/visuals/effects.js` (about lines 331-end of Atom) | same file |
| Spins (React and `core/spins.js`) | `f9c472b:components/visuals/effects.js` and `f9c472b:core/spins.js` | `git show f9c472b:core/spins.js` |
| Solar system vanilla engine | `f9c472b:core/solar-system.js` | `git show f9c472b:core/solar-system.js` |
| Solar system and Atom markup (HTML) | `f9c472b:markup/reference.json`, keys `solarSystem` and `atom` | `git show f9c472b:markup/reference.json` |
| Solar system and Atom cases, tests | `f9c472b:markup/cases.json`, `f9c472b:tests/e2e/solar-system.spec.mjs`, `f9c472b:tests/e2e/atom.spec.mjs` | `git show f9c472b:<path>` |
| OrbitClock markup (HTML) | **none** | not recoverable from this repo |
| Clock pattern markup (HTML), if marccent-patterns has one | marccent-patterns only, unknown | not recoverable from this repo |
| `patterns/orbit-clock.html`, `patterns/solar-system.html`, `patterns/atom.html` | marccent-patterns (`main`), out of this session's scope | Marcos checks, see below |

## SHAs

- `f9c472b`: last commit with the React OrbitClock, SolarSystem, Spins and Atom code on master. Use this as the recovery point.
- `3494e12`: on PR #349 (the commit that removed OrbitClock, SolarSystem and Spins, and made the Orbit clock and Solar system patterns).
- `7708893`: on PR #349 (Atom becomes a pattern).
- `bcf9dee`: PR #349 head, fetched from `refs/pull/349/head` on 2026-12-06. Same code as master plus the Solar system case back.
- `99778da`: PR #359 head, fetched from `refs/pull/359/head`. Merge of master into the Orbit patterns branch.
- `b48365b`: merge of PR #359 onto master. This is the commit that removed the React code. Its parent `b48365b^` is `f9c472b`.

To see the code exactly as it was before removal:

    git show f9c472b:components/visuals/effects.js > /tmp/effects-before-removal.js

## Original OrbitClock code (verbatim from `f9c472b`, lines 183-213)

This is the whole React component. Its `Orbit` and `OrbitItem` are in the same file at `f9c472b`, above line 183.

```jsx

// The clock's hour numbers, 12 first so it sits at the top (startAngle -90).
const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => <OrbitItem key={n} icon={<span>{n}</span>} title={`${n} o'clock`} />);

/**
 * OrbitClock: three synced Orbits, one inside the other, each pointer a hand: hours on the outside (12 numbered
 * items, a tick an hour), then minutes and seconds (60 bare positions each, a tick a minute / a second). The time and
 * date sit on a panel in the middle (ui/clock.js). It scales with its box. Rendered once mounted: the server's time would differ from the visitor's.
 */
const OrbitClock = ({ className }) => {
  const [ now, setNow ] = useState(null);
  useEffect(() => setNow(new Date()), []);
  const ring = { placeSelf: 'center', '--pointer-fade': '0%', '--pointer-solid': '0%' }; // solid hands
  return (
    <div data-component="orbit-clock" className={cx('stack cq', className)} style={{ aspectRatio: 1 }}>
      {now && <>
        <Orbit hub={false} start={now.getHours() % 12} startAngle={-90}
          autoPlay sync interval={3600000} style={{ ...ring, width: '100%', '--wedge': '30deg' }}>{HOURS}</Orbit>
        <Orbit positions={60} start={now.getMinutes()} startAngle={-90} autoPlay sync interval={60000}
          style={{ ...ring, width: '72%', '--wedge': '10deg', '--pointer': 'color-mix(in srgb, var(--primary) 70%, transparent)' }} />
        <Orbit positions={60} start={now.getSeconds()} startAngle={-90} autoPlay sync interval={1000}
          style={{ ...ring, width: '50%', '--wedge': '6deg', '--pointer': 'var(--secondary)' }} />
        <div className="bg border round shadow-sm pad-sm text-center" style={{ ...ring, zIndex: 1, fontSize: '3.5cqi' }}>
          <Clock className="fw-bold" format="h:mm:ss A" />
          <div className="opacity-75">{now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}</div>
        </div>
      </>}
    </div>
  );
}

```

## What the Orbit clock was (for a rebuild)

- Three synced Orbits in one Stack (`stack square cq`): hours outside (12 numbered items, `interval` 3600000, `startAngle` -90, `hub` false, a `--wedge` of 30deg); minutes (60 positions, `interval` 60000, width 72%, `--wedge` 10deg); seconds (60 positions, `interval` 1000, width 50%, `--wedge` 6deg, `--pointer` `var(--secondary)`).
- A panel in the middle: `bg border round shadow-sm pad-sm text-center`, with the Clock (`h:mm:ss A`, bold) and the date (`weekday, month day`).
- Rebuilding it in vanilla needs only what master already has: `core/orbit.js` `sync`, `data-interval`, `data-positions` and `data-start-angle` (added by b48365b), and `core/clock.js` (`define('clock', setupClock)`, in master since PR #283). The cases on master, `synced to the clock, a tick every second` and `a clock's minutes: sixty positions, synced, from 12 o'clock`, cover the rings.

## Status checks (2026-12-06, master 2f15175)

- `npx playwright test tests/e2e/orbit.spec.mjs tests/e2e/clock.spec.mjs --trace off`: **90 passed** (phone, tablet and desktop; light and dark). That covers the synced Orbit cases and the Clock faces (default, analog, flip) on the cases page. The pattern itself is not tested here, because its markup is not in the theme.
- The run needed a local Chromium path because the installed Playwright (1.65.1) expects a different headless shell than the one installed. That is an environment issue, not a repo issue; the repo config was not changed.
- Contradiction found: `docs/PATTERNS.md` (Orbit clock section) says the time is blank "until the Clock has a vanilla port, #348". But master has `core/clock.js` (PR #283), and the test above passes. the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) still lists #348 as open, with the tick fix #373 in #460 and #461. So the doc is stale on the engine but right that the tick fix is open. Not changed here (one goal per PR).

## What Marcos checks (not reachable from the thread)

On his PC, in WSL, in the marccent-patterns checkout:

    cd ~/app/marccent-patterns && git fetch --all --prune && git branch -a && git worktree list && git log --all --oneline -- patterns/orbit-clock.html patterns/solar-system.html patterns/atom.html | head -20

- If a branch with the Orbit markup is listed only locally (no `remotes/origin/...` line), push it so it can't be lost:

      cd ~/app/marccent-patterns && git push -u origin <branch-name>

- To copy the three pattern files out, once `git log` shows the SHA that has them:

      cd ~/app/marccent-patterns && git show <sha>:patterns/orbit-clock.html > ~/app/orbit-clock.html

  (repeat for `solar-system.html` and `atom.html`). Then give those three files to the thread so they can be saved here.

- If the Orbit clock pattern file was never written or committed, say so; then the record in this doc is all there is.

## Open questions

- Does marccent-patterns' Orbit clock pattern use the Clock from `core/clock.js` (the element `data-component="clock"`)? Not checked (out of scope).
- Marcos may want marccent-patterns and marccent-kits added to this thread's GitHub scope. That needs his OK in project settings, not a change from here.
