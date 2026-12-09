# Task 015: Chrome check of PR #482 on head 58709ad75b26a604ea04a5eabef205b462773232
Status: done (PASS steps 1-5 on 58709ad; step 6 is not in this task)
Repo: marccent-theme
Issue: #391
Install: the cases server from head commit 58709ad75b26a604ea04a5eabef205b462773232 (PR #482, branch agentq/issue-391). Start it in the worktree named in the PR body, with `npm run cases`.
Give to: Chrome

Record: Chrome PASS steps 1 to 5 on head 58709ad75b26a604ea04a5eabef205b462773232 (footer "Built from commit 58709ad"; hover, mouse-away, Tab focus each PASS; console clean on reload). Step 6 ("a team wall") is not a numbered step in this task; Chrome reported UNCLEAR for it, and it is not part of the pass. Playwright (hex-flip.spec.mjs) covers the flip in the same PR.

Notes: open. Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that a honeycomb (HexFlip) turns and shows its name on the back when it is hovered or focused, on the layout cases.

## Where

- http://localhost:<port>/#layout, then find this case by name: "a person" (the hex-flip case: front "AH", back "Ava Hansen, Owner"). This is the only hex-flip case on the page.
- Also check the case "a team wall, three honeycombs a row" on the same page, which holds the same honeycomb (AH).

`<port>` is the port Marcos gives you.

## Steps

1. On the case "a person", find the honeycomb whose front text is "AH". Write down its front text (expected: AH) and its back text when it is turned (expected: Ava Hansen, Owner).
2. Hover: move the mouse over the "AH" honeycomb on the case "a person". Wait 1 second. Expected: the honeycomb turns and "Ava Hansen, Owner" shows. Write down what you see.
3. Move the mouse away. Wait 1 second. Expected: the honeycomb turns back and "AH" shows again. Write down what you see.
4. Focus: click on an empty part of the page, then press Tab until the "AH" honeycomb has focus (it has tabindex 0). Wait 1 second. Expected: the honeycomb turns and "Ava Hansen, Owner" shows. Write down what you see.
5. Open the browser console, reload the page, and look for errors. Say whether the console was open during the reload.

## Pass when

1. The "AH" honeycomb shows the front text "AH".
2. Hovering turns it, and "Ava Hansen, Owner" shows.
3. Moving the mouse away turns it back.
4. Focusing it turns it, and "Ava Hansen, Owner" shows.
5. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The front text is not "AH".
2. Hovering does not turn it, or "Ava Hansen, Owner" stays hidden. (This was the FAIL on master: issue #391.)
3. It does not turn back when the mouse moves away.
4. Focusing it does not turn it, or the name stays hidden.
5. Any console error appears during the reload, other than a favicon 404.

## Not known

- Reduced motion: Chrome cannot turn it on.

## Playwright, not Chrome

- Playwright, not Chrome: 375, 768 and 1280 px, light and dark. Chrome cannot resize the window or change the colour scheme. Check whether the Playwright run covers this PR before you rely on it (see the Notes below).
Notes: tests/e2e/layout.spec.mjs (from #381) only renders the layout case; it does not hover or focus a honeycomb, so it does not test the flip. Playwright does not cover this check until the spec is extended (issue #391).

## Report to

Marcos. Always.
