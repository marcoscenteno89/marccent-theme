# Task 012: the goo blur on the cases page (PR #382, head 5393ce767)
Status: done
Repo: marccent-theme
Issue: #362 (blur case has no shapes)
Install: the cases server from head commit 5393ce7671e34a4043be383a919413451efbba06 (none needed on wp.localhost)
Give to: Chrome

Notes: open. The case "a filter" now has two touching circles inside the goo filter. This is the check that #362 asks for. Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the two circles blend into one shape under the goo filter.

## Where

- http://localhost:<port>/#blur

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane.

## Steps

1. On `#blur`, find the case "a filter". Look at its two circles. Write down whether they touch and blend, or stay two separate shapes.
2. Open the browser console, reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. The two circles show as one blended shape with soft edges where they meet (the goo effect).
2. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The case is blank, shows only a placeholder, or shows two sharp circles with no blend.
2. Any console error appears during the reload, other than a favicon 404.

## Not known

- The blend strength: report what you see; no PASS or FAIL for the exact amount.

## Report to

Marcos. Always.

## Record (2026-12-08)

Chrome PASS on head 5393ce7 (both checks: the goo shape, and a clean console). Reported through the coordinator on 2026-12-08. PR #382 merged with this PASS.
