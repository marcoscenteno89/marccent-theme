# Task 014: Orbit autoPlay on the cases page: timing, hover, focus, off screen (issue #485, follows #271)
Status: open
Repo: marccent-theme
Issue: #485 (builds on PR #442, the autoPlay case, commit 2de3142, cherry-picked as 499bd81 on branch agentq/issue-485)
Install: the cases server from branch agentq/issue-507 (the commit that adds this line, or later). Marcos starts it with `npm run cases` and gives you the URL (http://localhost:4321/ unless he says otherwise).
Give to: Chrome

Notes: open. Start only on the commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop. The built-in browser slows timers when the page is not focused: if a timing looks late, say so and stop there.

Goal: check that the Orbit case "turning by itself, a pick every 4 seconds" advances every 4 seconds, stops while the pointer is over it, while an item has focus, and while the Orbit is scrolled off screen, and resumes when each condition ends. Reduced motion is NOT checked here (Chrome cannot turn it on).

## Where

- http://localhost:<port>/  then find the case by its name: "turning by itself, a pick every 4 seconds"

`<port>` is the port Marcos gives you.

The lit item is the one whose button has the border colour and the filled background. At first view it is "Plan". Its hub (the text in the middle of the ring) shows the lit item's name and text.

## Steps

1. Scroll so the whole Orbit is on screen. Keep the pointer away from it. Note the lit item and the time on your clock. Wait 4 seconds (count them, ±1 second). Write down the lit item: it must now be "Build". Wait 4 more seconds: it must be "Launch". Wait 4 more: "Plan".
2. Move the pointer onto the ring, over the middle of the Orbit. Note the lit item. Wait 9 seconds, keeping the pointer still on it. Write down the lit item: it must be the same as at the start of the wait. Move the pointer off the Orbit. Within 5 seconds the lit item must move on by one item.
3. Keep the pointer off the Orbit. Press Tab until an item's button has keyboard focus (a focus ring shows). Do NOT press Enter or Space. Note the lit item. Wait 9 seconds. Write down the lit item: it must be the same. Then press Tab until focus has left the Orbit. Within 5 seconds the lit item must move on by one item.
4. Scroll the page so the Orbit is completely off screen (out of the viewport). Note the lit item. Wait 9 seconds. Write down the lit item: it must be the same. Scroll back so the Orbit is on screen. Within 5 seconds the lit item must move on by one item.
5. Reduced motion: write down "NOT CHECKED: Chrome cannot turn on reduced motion". Do not try to change any setting.
6. Open the browser console, reload the page, and look for errors. Report whether the console was open during the reload.

## Pass when

1. The lit item goes Plan, Build, Launch, Plan, each about 4 seconds apart (within 1 second).
2. With the pointer over the Orbit for 9 seconds, the lit item does not change. After the pointer leaves, it moves on within 5 seconds.
3. With an item focused for 9 seconds, the lit item does not change. After focus leaves the Orbit, it moves on within 5 seconds.
4. With the Orbit off screen for 9 seconds, the lit item does not change. After it is back on screen, it moves on within 5 seconds.
5. Reported as NOT CHECKED, with the reason in step 5.
6. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The lit item does not move on about every 4 seconds, or moves on in the wrong order.
2. The lit item changes while the pointer is over the Orbit, or does not move on within 5 seconds after the pointer leaves.
3. The lit item changes while an item has focus, or does not move on within 5 seconds after focus leaves.
4. The lit item changes while the Orbit is off screen, or does not move on within 5 seconds after it is back on screen.
6. Any console error appears during the reload, other than a favicon 404.

## Not known

- Reduced motion: Chrome cannot turn it on. Report NOT CHECKED.
- Exact millisecond timing: counts are approximate (±1 second).

## Report to

Marcos. Always.
