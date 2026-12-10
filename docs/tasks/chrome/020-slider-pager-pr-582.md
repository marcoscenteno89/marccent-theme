# Task 020: Chrome check of PR #582 (sliderPager (cases from #580, slider-pager spec from #582, task 026.3 and 026.4)) on head 332ad51acd6063c40308a5ee080554d9f29613c3
Status: open
Repo: marccent-theme
Issue: #577 (PR #582 closes it)
Install: the cases server from head commit 332ad51acd6063c40308a5ee080554d9f29613c3 (PR #582, branch agentq/issue-577). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk582 332ad51acd6063c40308a5ee080554d9f29613c3 && cd ~/app/wt/chk582 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes (revised 2026-12-09 after the UNCLEAR run on 019): Coverage gap: PR #582's tests/e2e/slider-pager.spec.mjs only checks each case at three widths (checkComponent). It has no test that clicks a pager control and checks the slide. Movement is therefore not covered by any check on this head. Hub asks Code to add one (a Playwright click test at 600 px, like carousel.spec.mjs in #584) as a task on PR #582.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. Note: the head's cases.json has sliderPager with the case "three slides, a pager under them". The cases "in a bar" and "compact" on other heads are not on this head.

## Goal

Check that sliderPager (cases from #580, slider-pager spec from #582, task 026.3 and 026.4) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#sliderPager

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#sliderPager. Find the case "three slides, a pager under them". Write down the controls around the slides: the Previous and Next buttons, and the count text between them (for example "1 / 3"). Write down what you see, exactly.
2. Do not click the pager to judge movement: at the Chrome window width the slides may fit, so a click may show no change, and that is not a fail.
3. Open the console, reload the page, and write down any error.

## Pass when

1. Two buttons are shown, labelled "Previous slide" and "Next slide", with a count text between them. The count is written down, not judged: it counts positions, so at a window width where all three slides fit it can read "1 / 1", as on the carousel (task 019). Only the pager's controls and text are checked here.
2. No page error on reload (a favicon 404 does not count).

## Fail when

1. A button is missing, or the count text is missing.
2. A page error on reload.

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Note (2026-12-10): the earlier expectation "1 / 3" was wrong for a window where the slides fit: the pager counts positions (see task 019, Record). Movement is checked by the Playwright walk, not Chrome.

Record (2026-12-10, rerun on 332ad51): FAIL on the #sliderPager case, fail criterion 1: two buttons and no count text (the count span is empty). Chrome's DOM check found no "n / m" text. The count is part of the design: components/widgets/slider-pager.js renders a count span, and the vanilla count is written only by the carousel setup in core/components.js, which runs for a `data-component="carousel"` root. The #sliderPager case in markup/reference.json has no such root, so nothing writes the count. Issue #714 is for Code. PR #582 stays unmerged until a Chrome PASS on its fixed head. Movement is still Playwright's.
