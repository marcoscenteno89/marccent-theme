# Task 009: card-button on the cases page (PR #374, head 0fd1eabcc)
Status: done
Repo: marccent-theme
Issue: #200 (card-button has no case; PR #374)
Install: the cases server from head commit 0fd1eabccdb72990cfbc2ed80c8519fcb5b60b60 (none needed on wp.localhost)
Give to: Chrome

Notes: open. New cases for card-button: "filled, a link" and "outlined, with an icon". Start only on the head commit in the Install line. The head changes only after a merge-master step, which Hub writes into this file. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the two card-button cases render on the cases page as link buttons, with their label, and that the outlined one shows its icon.

## Where

- http://localhost:<port>/#cardButton

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane. Do not click the buttons: they are links to pages that do not exist on the cases server.

## Steps

1. On `#cardButton`, look at both cases. Write down the label of each and whether an icon shows.
2. Move the pointer over each button. Write down whether it changes (a hover effect) or stays the same.
3. Open the browser console on the page, then reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. Two buttons show: "Book a call" (filled) and "Read the plan" (outlined) with an icon.
2. Each button shows a hover state, or stays the same with no error. Report what you see.
3. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. A case shows only a grey loading placeholder, is blank, or a label is missing.
2. The outlined button shows no icon.
3. Any console error appears during the reload, other than a favicon 404.

## Not known

- Look and size of the buttons: report what you see; no PASS or FAIL for style.
- The case key in the URL is `cardButton`. If the anchor does not jump to the case, report it and check the page by scrolling to the case's title.

## Report to

Marcos. Always.

## Record (2026-12-08)

Marcos does not remember a Chrome PASS for this PR. Its PR merged without the Chrome gate (PRODUCT-LINE.md Decisions, 2026-12-08).
