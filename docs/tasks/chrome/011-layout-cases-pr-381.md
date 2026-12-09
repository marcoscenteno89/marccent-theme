# Task 011: layout honeycombs on the cases page (PR #381, head 2a44290a)
Status: done
Repo: marccent-theme
Issue: #201 (layout has no case; PR #381)
Install: the cases server from head commit 2a44290a877bf2545b8b3c34df56f4eeb0d4fdc7 (none needed on wp.localhost)
Give to: Chrome

Notes: open. Earlier run on 51785aa07: steps 1 and 3 PASS, step 2 (hover turns a honeycomb) FAIL. Issue #391 moved the flip to CSS (styles/hovers.css, HEX FLIP). Run all three steps on head 2a44290a, not the old head. The earlier head 6c7f5805 no longer counts (the PR moved to 2a44290a). Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the two layout cases render their honeycombs with initials, and that a honeycomb shows its name when turned.

## Where

- http://localhost:<port>/#layout

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane.

## Steps

1. On `#layout`, look at both cases. Count the honeycombs in each, and write down the initials you see.
2. Move the pointer over one honeycomb in the first case. Write down whether it turns and shows a name, and which name.
3. Open the browser console, reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. The first case shows five honeycombs in three columns; the second shows seven, in the flower's positions. Each shows initials.
2. Hover (or focus) turns a honeycomb and shows its name.
3. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. A case shows only a grey loading placeholder, is blank, or has the wrong number of honeycombs.
2. A honeycomb does not turn, or shows no name when turned.
3. Any console error appears during the reload, other than a favicon 404.

## Not known

- The exact turn style and timing: report what you see; no PASS or FAIL for style.

## Report to

Marcos. Always.

## Record

- PASS on head `2a44290a877bf2545b8b3c34df56f4eeb0d4fdc7` (PR #381), reported by Marcos from Chrome on 2026-12-08. The footer read "Built from commit 2a44290". Five honeycombs in three columns, with initials, in the first case. Seven in the second case (the flower was checked at its top only). Hover on the first honeycomb turns it and shows its name. Tab to the same honeycomb shows a focus ring, turns it and shows the name. Console clean with tracking on.
- Merged to master as PR #381 (pinned to 2a44290). This PASS covers only that head.
