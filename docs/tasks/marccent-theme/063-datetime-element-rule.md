# Task 063: every date and time the page shows uses `<time datetime="ISO">` (DateTime is the one way)
Status: open
Repo: marccent-theme
Issue: see the issue linked from this task's PR (created by Hub with this file)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Rule

PRODUCT-LINE section 9, 2026-12-10 (Marcos: "yes to <time datetime>"): every date or time the page shows is a `<time datetime="ISO">` element, and `DateTime` is the one way to show one. The machine value is ISO 8601; the visible text is the formatted date.

## Where

Find each place a date or time is shown in these components, on master: the calendar's picked date and range (`components/` calendar), event times (any event or schedule list), and the graph's ticker day (`components/widgets/graph*` or the graph case). Use `git grep -n -i "date\|time" -- components` to find them.

## Steps

1. Read PRODUCT-LINE section 9 (the 2026-12-10 lines) and `components/` for `DateTime` (if it does not exist yet, write it once, in `components/`, and reuse it).
2. For each place above, render the visible date or time inside `<time datetime="...">` with the ISO value, and keep the existing visible format.
3. Add the same case in `markup/cases.json` for the calendar and the graph if they have none. Run `npm run markup`.
4. Run `npm test`. Paste the output, and the output of `git grep -n "<time" -- components` showing each place.

## Pass when

1. `npm test` passes.
2. Every place listed under Where renders a `<time datetime>` with an ISO value (checked with the grep in step 4).
3. No other visible date or time is changed in this PR.

## Fail when

1. A visible date or time is shown without `<time datetime>`.
2. The change alters the visible format of a date.

## Report to

Hub, in the PR body: the files changed, the grep output, and the output of `npm test`.
