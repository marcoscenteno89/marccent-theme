# Task 008: palette cards, palette swatches and toggles on the cases page (PR #306, head f185a9c7f)
Status: blocked (waits on task 037: PR #645 must merge first, and #645 is 17 commits behind master; Code merges master in, see task 050)
Repo: marccent-theme
Issue: #215, #216, #217 (PR #306 closes them; theme-editor components get cases)
Install: the cases server from head commit f185a9c7fb7f1249d1ebb5485358a19f56621ebe (none needed on wp.localhost)
Give to: Chrome

Notes: blocked by task 037 (issue #586, PR #645). Head f185a9c is stale: PR #306 is now at 9fef271 (17 behind master, 3 ahead). Task 040 (issue #592) merges master into it; the Chrome run is on the head that task 040 reports, named here once it exists. Do not run this task before then. Until 037 merges, the cases page shows loading spinners for these four cases (no palette cards, squares or toggles), so every step FAILs for a reason outside the PR. Do not run this task until 037 has merged and the cases server is started on a head that includes it. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the four new cases render: the palette cards, the palette swatches (two cases), and the four toggles in a row.

## Where

- http://localhost:<port>/  then find these cases by name:
  - "the site's palettes" (paletteCards)
  - "the site's squares in a row" (paletteSwatches)
  - "the site's squares in a slider" (paletteSwatches)
  - "the site's mode, glass, rainbow and reset in a row" (toggles)

`<port>` is the port Marcos gives you.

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

1. A case is empty, or shows nothing where its items should be.
2. The squares in a row or the slider show no squares.
3. The slider is missing, or the squares are not in it.
4. The toggles are not four, or are not in one row.
5. Any console error appears during the reload, other than a favicon 404.

## Not known

- What each toggle does when clicked: not in this task. Report only what you see on the page; do not judge the behaviour.
- The 375, 768 and 1280 px layouts: Playwright, not Chrome (see the section below).
- Reduced motion: Chrome cannot turn it on.

## Report to

Marcos. Always.

## Playwright, not Chrome

- Playwright, not Chrome: 375, 768 and 1280 px, light and dark. Chrome cannot resize the window or change the colour scheme. Check whether the Playwright run covers this PR before you rely on it (see the Notes below).
Notes: PR #306 adds three tests/e2e spec files that call checkComponent at 375, 768 and 1280 px, light and dark (per its PR body; their file names are not on master yet). Playwright covers #306 only after #306 and task 037 have merged.
