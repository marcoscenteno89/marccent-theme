---
name: wishlist-components
description: Components we might build someday, not in the pipeline. Read before adding a component idea.
---

# Wishlist components: maybe someday, not in the pipeline

This file lists components the theme might get later. Nothing here is planned, scheduled or in a task. A component moves
out of this file only when Marcos asks for it, and then it becomes an issue labeled `after 1.0` (or a task, after 1.0).

It is an internal note now. It moves to the company repo with the other internal docs (see the open decision in
docs/PRODUCT-LINE.md, section 9).

## Graph (dropped 2026-12-10)

**Status:** deleted from the theme by task 064. Marcos: "get rid of it" (2026-12-10). It was dropped, not postponed.

**What it did:** a stock-style price chart with its frame.
- A canvas with the closing prices drawn as a line (the vanilla class `Chart` in `core/canvas.js`, an `Animation` like the backgrounds).
- A crosshair under the pointer, and a readout (`.graph-readout`) above the chart that showed the day and the price.
- Price labels and a date row (`.graph-prices`, `.graph-dates`), with the date row thinned by CSS.
- Its input was a ticker: `{ min, max, data: [{ Date, Close }] }`. `Date` was an ISO string.

**Where it lived:** `components/visuals/graph.js` (React), `GraphCanvas` in `components/visuals/canvas.js`, `styles/components/graph.css`.
It never shipped as a case on master. Its last states were PR #301 (cases, open), PR #303 (draft, closed 2026-12-10) and
issues #652, #615 and #593 (closed 2026-12-10).

**Why it was dropped:** no site needed it. It was never in the 1.0 pipeline.

**How to get it back:** the code is in git history. Look for the last commit before the merge of task 064, and restore the
files listed above. Its open-ended bits to revisit: the readout's date format (task 063 rules say every shown date is a
`<time datetime>`), and the Chart's canvas sharpness (it was full sharpness: no pausing offscreen).
