# Task 047: the plain-JS setup for the graph (price line and readout), on PR #301's branch
Status: dropped (2026-12-10, Marcos: "get rid of it"). Do not start. Task 064 deletes Graph.
Repo: marccent-theme
Issue: #652 (Graph on the cases page, PR #301: no plain-JS setup draws the price line or fills the readout)
Branch base: vanilla-visuals-019-markup (PR #301's own branch, head e1c9e86df9b0a5698b1461d7a7b0c98058f94e0e at the time this task was written)
Give to: Code in marccent-theme

## Goal

On the cases page, the graph case "five days, a hundred price steps" draws its price line in the plot area, and the readout above it shows the day and price when the pointer is over the chart. Nothing else changes.

## Why it is broken (checked 2026-12-08 on `e1c9e86df`)

- `scripts/markup.mjs` (lines 158 to 172, the `graph` entry) emits the graph's frame, the `.graph-readout` element, the prices, the dates, and a JSON child: `<script type="application/json">{"base":..., "data":[...]}</script>`. The `data` array holds `{ "Date": "2026-11-02", "Close": 105.1 }` objects. `Date` is an ISO string, not a dayjs object.
- No plain-JS code reads that JSON. `core/canvas.js` has the class `Chart` (about line 730), but only React constructs it (`components/visuals/canvas.js` line 47). So no line is drawn, and `Chart.data(...)` is never called.
- `Chart.data` is the only place that writes the readout (`Chart.select`, about line 757). It calls `cell.date.format('dddd, DD MMMM YYYY')`. A string has no `.format`, so the dates must be parsed with dayjs first. `dayjs` is in `package.json` (`^1.11.10`).

## Files to read first

1. `core/canvas.js`: the `Animation` base class (constructor `(scene, el, colors)`, about line 86) and `Chart` (about line 730 to 782).
2. `components/visuals/canvas.js`, lines 40 to 61: how React builds the `Chart` (which element is the canvas parent, which element is the readout, which colors). Copy its arguments.
3. `core/canvas-background.js`: how a plain-JS canvas is created and registered (`define(...)`). Copy its pattern.
4. `core/components.js`: how a component is registered with `define('<name>', setup)`.
5. `scripts/markup.mjs`, lines 158 to 172: the graph markup and its JSON child.
6. `markup/cases.json`: search for `five days, a hundred price steps` to find the case's data (min, max, base).

## Steps

1. `git fetch origin vanilla-visuals-019-markup` and `git checkout vanilla-visuals-019-markup`.
2. `git merge --no-edit origin/master`. Resolve any conflict by keeping both sides' intent. Never force-push and never rebase.
3. Create `core/graph.js`. It exports one setup function. For each `[data-component="graph"]` on the page:
   a. Read the JSON child `script[type="application/json"]` and parse it. Get `base` and `data`.
   b. Turn each `data[i].Date` string into a dayjs object: `dayjs(data[i].Date)`. Keep `Close` as it is. Build the object `{ data: parsedData, min, max }`, with `min` and `max` from the case's data (the JSON child may not hold them; if not, compute `min` and `max` from the `Close` values, and say so in the PR body).
   c. Find the canvas parent (the element with the classes `grid cols-1 gap-0` that holds `.graph-readout`) and the readout element `.graph-readout`.
   d. Create the chart the same way `components/visuals/canvas.js` does, with the canvas parent and the readout.
   e. Call `chart.data({ obj, base, pts: (obj.max - obj.min) / base })`.
   f. Keep the chart in a variable so it is not garbage collected.
4. Register `core/graph.js` the way other plain-JS components are registered (step 4 of "Files to read first"). Make `define('graph', ...)` (or the name the registry uses for `data-component="graph"`) call the setup. Do not import React.
5. Add `tests/e2e/graph.spec.mjs` with one test: open `/#<the graph case's id>` (take the id from `markup/cases.json`), move the mouse over the middle of the chart, and check:
   a. the chart has a canvas with a non-zero width and height;
   b. `.graph-readout` text is not empty and contains a month name (for example "November");
   c. no console errors on the page.
   Run it at 375, 768 and 1280 px, like the other specs (copy the `test.describe` pattern from `tests/e2e/slider-pager.spec.mjs`).
6. Run `npm test` (conformance included) and `npm run build`. Paste the last 30 lines of `npm test` into the PR body.
7. Commit on `vanilla-visuals-019-markup` and push with `git push origin vanilla-visuals-019-markup`. Do not open a new PR: this work is on PR #301. Add `Closes #652` to the PR #301 body.

## Done when

- `npm test` exits 0 on the new head.
- The graph case draws a line in the plot area (check it in the browser at `npm run cases`).
- The readout text changes when the pointer moves over the chart.
- The PR body lists the new head sha, the `npm test` tail, and the Playwright results at 375, 768 and 1280 px.

## Do not change

- `components/` (the React Graph stays as it is until task 021 deletes it).
- `dist/` (not committed; CI builds it).
- `markup/reference.json` (regenerate it with `npm run markup` only if the markup changes; it should not change here).

## Blocks

Chrome task 014 (`docs/tasks/chrome/014-pr301-graph-animplayer-cases.md`) is blocked until this merges. Hub reruns it on the new head.
