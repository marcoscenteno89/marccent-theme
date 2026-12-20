# Chrome queue: PRs waiting for a browser PASS

Written by Hub, 2026-12-01 overnight. Marcos is asleep, and Chrome cannot run until he is back. The merge gate (AGENTS.md)
needs a Chrome PASS on the exact head for any change a browser check covers. Hub has NOT merged these PRs. When Chrome
reports PASS on the head below, Hub merges. If a head changes, the PASS must be run again on the new head.

Chrome reads the cases page at `/#<key>` (served by `scripts/cases.mjs`). Chrome changes nothing: it reads, clicks and reports.
Chrome cannot resize the window or emulate reduced motion, so widths come from the Playwright e2e runs (3 widths, light and dark).

| PR | Task | Head at queue time | What Chrome checks | Status |
|---|---|---|---|---|
| #278 | 014 vanilla forms | 45fb177 | `/#form`, `/#stepForm`, plus a look at `/#rating`, `/#field`, `/#fileDrop`, `/#toggleButton` | queued; CI running |
| #283 | 015 counters, clock, blur | 86cb43d | `/#clock`, `/#counter`, `/#blur` | queued; CI running |
| #286 | 016 step bar | a67c444 | `/#stepBar` | queued; not merge-ready: event name fix requested (see its review) |

## Steps, exact

### #278 (forms, head 45fb177)
1. `/#form`: submit with an empty required field: the browser's message shows, nothing is sent.
2. `/#form`: fill it and submit: the page stays; the submit button is disabled and shows a spinner; then it shows a check icon for about 2.5 s; then idle.
3. `/#stepForm`: on step 1, leave a required field empty and press Next: the browser message shows and the step does not change.
4. `/#stepForm`: fill it and press Next: step 2 shows; its tab has `aria-current="step"`; Back is enabled.
5. `/#stepForm`: on the last step the Next button reads "Submit"; submitting shows the check icon.
6. `/#rating`, `/#field`, `/#fileDrop`, `/#toggleButton`: each looks and works as on master.

### #283 (counters, clock, blur, head 86cb43d)
1. `/#clock`: digital, analog and flip faces each show the current time, and tick every second.
2. `/#counter`: the stopwatch with its own controls: start runs the count, stop holds it, reset returns it to zero.
3. `/#blur`: looks as on master.

### #286 (step bar, head a67c444)
Do not run until Code pushes the event-name fix (its review asks for it). Then:
1. `/#stepBar`: click step 3. Steps 1 and 2 show check icons and the primary fill; step 3 takes the gradient and `aria-current="step"`; steps 4 and 5 stay neutral.
2. Click step 1: steps 2 and 3 go back to their numbers; step 1 is current.
3. A console listener on the bar confirms the event (read-only).

## Read-only rule

A console listener is allowed. Nothing on the page is changed, and nothing is saved.
