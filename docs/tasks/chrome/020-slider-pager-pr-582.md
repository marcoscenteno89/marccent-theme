# Task 020: Chrome check of PR #582 (sliderPager (cases from #580, slider-pager spec from #582, task 026.3 and 026.4)) on head 332ad51acd6063c40308a5ee080554d9f29613c3
Status: open
Repo: marccent-theme
Issue: #577 (PR #582 closes it)
Install: the cases server from head commit 332ad51acd6063c40308a5ee080554d9f29613c3 (PR #582, branch agentq/issue-577). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk582 332ad51acd6063c40308a5ee080554d9f29613c3 && cd ~/app/wt/chk582 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. Note: the head's cases.json has sliderPager with the case "three slides, a pager under them". The cases "in a bar" and "compact" on other heads are not on this head.

## Goal

Check that sliderPager (cases from #580, slider-pager spec from #582, task 026.3 and 026.4) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#sliderPager

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#sliderPager. Find the case "three slides, a pager under them". Write down what the pager looks like and how many dots or buttons it has.
2. Click the pager's second control. Write down the visible slide.
3. Click the last control. Write down the visible slide and whether the next control is shown as disabled.
4. Open the console, reload the page, and write down any error.

## Pass when

1. The pager has three controls, one per slide, and the controls are labelled.
2. Clicking control 2 shows slide 2, and the last control shows slide 3.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. The pager is missing, or has a different count than the slides.
2. A click shows the wrong slide.
3. A page error on reload.

## Not known

- Whether Next is disabled at the last slide is written down, not judged: it is not a pass condition on this head. Pixel layouts at 375, 768 and 1280 px are Playwright's.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.
