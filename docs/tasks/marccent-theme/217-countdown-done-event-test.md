# Task 217: document and test the `countdown-done` event (issue #1149)
Status: open
Repo: marccent-theme
Issue: #1149 (labels `code`, `project: marccent-theme`). The PR says `Closes #1149`.
Blocked by: none
Needs Marcos: none
Branch base: master
Freeze: freeze-safe. The React Countdown's `onDone` callback is restored as the DOM event `countdown-done` that core/countdown.js already fires. This adds a test and docs; no new option.
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent (check before writing the test). If developer.mozilla.org cannot be reached from the cloud, say so in the PR body and stop at the MDN step.
Give to: Code in marccent-theme

## Goal
The `countdown-done` event is documented and tested: it fires once when the countdown reaches 0, and it bubbles.

## Steps
1. In `core/countdown.js`, the header (line 5) already names `countdown-done` (bubbling, the React Countdown's onDone). Check the wording says it fires once after 0 has shown. Edit only if it is wrong.
2. Document the event in `docs/adapters/html.md` (one short paragraph: the event name, that it bubbles, that it fires once when the countdown reaches 0).
3. In `tests/e2e/countdown.spec.mjs`, after the `checkComponent` line, add a test: load a countdown case with `from` 1, register a listener for `countdown-done` on the `.countdown` element before the timer ends (use `page.evaluate`), wait until it fires, and check it fired exactly once.
4. Run `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.

## Pass when
- The test passes at 375, 768 and 1280.
- The event is documented in docs/adapters/html.md.
- `npm test` exits 0.

## Report to
The PR body and issue #1149.
