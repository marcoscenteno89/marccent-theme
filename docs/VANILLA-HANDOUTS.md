# Vanilla JS migration: what to give Code and Chrome, task by task

Use with the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) (the order). Each entry gives Marcos the text to paste. The task file is the source of
truth; this page only says how to hand it out.

Rules that apply to every entry:
- Code works in VS Code, in the repo the task names. Code commits, pushes, opens a PR, and stops. Code never merges.
- A task that is stacked on an open PR (not yet merged) starts from that PR's branch. Rebase after the PR merges. Code says
  so in its PR body.
- Chrome checks only on the cases page. Chrome changes nothing in the repo or the page.

## 010 Orbit static inline styles to classes (#195)

- **Start:** stacked on `claude/orbit-vanilla-012` (PR #268, head 4de8430). The task file on master is still `blocked`;
  Marcos has told Code to start now. Code does not wait for #268 to merge.
- **Code text:** "Take docs/tasks/marccent-theme/010-orbit-classes-195.md (removed 2026-12-24), stacked on claude/orbit-vanilla-012. Rebase after #268 merges."
- **First check (Code):** `npm run markup` then `git diff --stat markup/reference.json`. Only the Orbit case may change.
- **Chrome text:** "Open the cases page at `/#orbit` at 375, 768 and 1280 px. Compare with the same page on master. The Orbit must look the same, and clicking an item must still pick it."

## 014 to 021 (vanilla twins, then delete React)

Each task waits for the one before it. Code starts a task only after the previous PR has merged, unless Marcos says to stack.

| Task | Components (from the task file) | Code text | Chrome text |
|---|---|---|---|
| 014 forms | ui/form, field, file-drop, toggle-button, rating | "Take docs/tasks/marccent-theme/014-vanilla-forms.md (removed 2026-12-24)." | Open each form component's case (`/#<key>`) at 375, 768, 1280 px. Typing in a field, toggling a button and choosing a file must work as before. |
| 015 counters | ui/counter, count-up, clock, toast | "Take docs/tasks/marccent-theme/015-vanilla-counters.md." | On each case: counters count up once on screen; the clock shows the time; toast appears on its trigger. |
| 016 disclosure | ui/accordion, expand-button, widgets/nav, slider-pager | "Take docs/tasks/marccent-theme/016-vanilla-disclosure.md." | Accordion opens and closes; expand button toggles; nav shows and hides on the phone width; the slider pager moves. |
| 017 carousels | widgets/carousel, card-fan, visuals/scenery, ui/price, ui/typeset | "Take docs/tasks/marccent-theme/017-vanilla-carousels.md (removed 2026-12-24)." | Carousel: next and previous move the slide; the card fan spreads; prices and typeset show as before. |
| 018 theme editors | theme/core, hoc, palette-cards, palette-swatches, toggles | "Take docs/tasks/marccent-theme/018-vanilla-theme-editors.md." | Theme editor: a palette card or swatch can be picked, and a toggle flips the preview. |
| 019 visuals | visuals/canvas, canvas-scanner, animations, pause-offscreen | "Take docs/tasks/marccent-theme/019-vanilla-visuals.md." | The canvas animates on screen, and stops when scrolled away (check with DevTools paused on that case). |
| 020 effects | visuals/effects (Countdown; Parallax stays, CSS first, task 210) | "Take docs/tasks/marccent-theme/020-vanilla-effects-rest.md (removed 2026-12-24)." | Each effect moves on its case; the countdown counts down; parallax moves on scroll. |
| 021 remove React | react/, all React files, lib/ helpers | "Take docs/tasks/marccent-theme/021-remove-react-kit.md. Run the grep it names and paste the output." | Every case on the cases page still renders and works at 375, 768, 1280 px. |

For 014 to 020, a component that is not in the task's list has no task yet (see the issues opened on 2026-12-01: #261 calendar,
#262 compare, #263 data-table, #264 tag-input, #265 layout, #266 lib helpers). Do not start those until their issues have a task.

## Not in the queue

- 003, 007, 008, 009: blocked behind the migration (Marcos, 2026-12-01).
- 022 (APG keyboard tests): after 021. Its tagInput part waits for a vanilla tag-input (#264).
- #271 (autoPlay cases entry): a markup case change; it needs Marcos's go-ahead before Code takes it.
