# Task 018: Chrome recheck of PR #306 (palette cards, palette squares and toggles on the cases page) on head e9e9d289786e476ef8282edc38a2d88144763a82
Status: blocked
Repo: marccent-theme
Issue: #215, #216, #217 (PR #306 closes them; theme-editor components get cases)
Install: the cases server from head commit e9e9d289786e476ef8282edc38a2d88144763a82 (PR #306). Do not start it yet: see Blocked by. Once unblocked, Marcos runs `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk306 <head> && cd ~/app/wt/chk306 && npm ci && npm run cases` on his computer and gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: #645 (PR #645 must merge to master, and PR #306 must then be merged up to master, so the head named in this file includes #645's fix; Hub will name the new head here)
Needs Marcos: none

Replaces: task 008 (blocked, head f185a9c, now stale). Task 008 is kept as blocked; do not run it.

Notes: Head e9e9d28 does NOT contain PR #645's head d8ca240 (checked: neither is an ancestor of the other). So on e9e9d28 the theme-dependent cases still show loading spinners (the bug in task 037, issue #586). Running this check on e9e9d28 would FAIL for a reason outside PR #306. That is why it is blocked. Unblock it when Hub writes the new head into this file. Code merges master into #306 (task 040, issue #592), which brings #645 in once #645 is on master. PR #306 is 5 commits behind master and was CI green on e9e9d28.

Goal: check that the four new cases render: the palette cards, the palette swatches (two cases), and the four toggles in a row.

## Where

- http://localhost:4321/  then find these cases by name:
  - "the site's palettes" (paletteCards)
  - "the site's squares in a row" (paletteSwatches)
  - "the site's squares in a slider" (paletteSwatches)
  - "the site's mode, glass, rainbow and reset in a row" (toggles)

Who is logged in: nobody (static cases page).

If a case does not open, report `UNCLEAR | <case name> did not open` and go on.

## Steps

1. On "the site's palettes", count the palette cards and write down their names.
2. On "the site's squares in a row", count the squares and write down how many there are.
3. On "the site's squares in a slider", check whether the squares are in a slider (with a pager or next and previous buttons). Write down what you see.
4. On "the site's mode, glass, rainbow and reset in a row", count the four toggles and write down their labels.
5. Open the browser console on the page, then reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. Palette cards render, with a name on each card.
2. The squares in a row render, with at least one square.
3. The squares in a slider render inside a slider.
4. The four toggles render in one row, each with a label or icon.
5. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. A case is empty, or shows nothing where its items should be, or shows a loading spinner.
2. The squares in a row or the slider show no squares.
3. The slider is missing, or the squares are not in it.
4. The toggles are not four, or are not in one row.
5. Any console error appears during the reload, other than a favicon 404.

## Not known

- What each toggle does when clicked: not in this task. Report only what you see on the page; do not judge the behaviour.
- The 375, 768 and 1280 px layouts and the colour scheme: Playwright, not Chrome. Reduced motion: Chrome cannot turn it on.

## Report to

Marcos. Always. Start the report with the task path and the Install value.
