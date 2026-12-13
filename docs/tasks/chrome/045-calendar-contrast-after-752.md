# Task 045: Check the calendar contrast fix (PR #752) on master
Status: superseded by docs/tasks/marccent-theme/096-browser-check-calendar-master.md (queue run, Playwright)
Repo: marccent-theme
Issue: marcoscenteno89/marccent-theme#732
Install: none needed
Give to: Chrome
Blocked by: none
Needs Marcos: none

## Goal
Check that the calendar is readable in light and dark at three widths after PR #752 changed its colors (`styles/components/calendar.css`), and that the page has no console errors and no axe color-contrast failures.

## Runner handoff (one self-contained task for a local Claude Code runner on Windows)

Head to check: `04de17af4708ccc955a3692e16f28ea191968474` (master after squash-merge of PR #752). If master has moved past this SHA, stop and report `UNCLEAR | master is now <new SHA>, not 04de17a`.

### Step 1: Code (WSL)
Run this exact command with `wsl bash -lc "<cmd>"`:

```
cd ~/app/wt/chk045 && git fetch origin && git checkout 04de17af4708ccc955a3692e16f28ea191968474 && npm ci && npm run build && npm run cases
```

If any part fails, stop, report the exact failing output, and skip step 2.
`npm run cases` starts the cases page server. Keep it running for step 2. It serves on port 4321.

### Step 2: Browser (Playwright, Chrome channel, visible, no login)
Use Playwright (Chrome channel, visible) for this page. It needs no login. Do not use Claude in Chrome for this step.

Open `http://localhost:4321/` (the cases page), find the calendar component, and do this for each combination:
- Widths: 375, 768, 1280 (CSS pixels, viewport width).
- Schemes: light and dark (use `colorScheme` on the page).

For each of the six combinations:
1. Take a screenshot of the calendar at deviceScaleFactor 2.
2. Run axe (`@axe-core/playwright`) on the calendar element and record any `color-contrast` violations.
3. Record console errors.

### Pass criteria (the runner checks these itself)
- All six combinations: zero axe `color-contrast` violations on the calendar.
- All six combinations: no console errors.
- The current day (`aria-current="date"`) and the range end (`.is-end`) are visually readable in each screenshot.

### Fail criteria
- Any axe `color-contrast` violation on the calendar in any combination: FAIL, with the violation's selector and contrast ratio.
- Any console error: FAIL, with the exact text.
- Calendar text unreadable in a screenshot: FAIL, with the combination.

### Report
Send to Marcos, one line per combination: `PASS` or `FAIL` with the width, the scheme, the axe count and the console error count. Attach the six screenshots. Include the exact failing output for any FAIL. Include the Code step's last output line.
Never include passwords or tokens.

Report to: Marcos
