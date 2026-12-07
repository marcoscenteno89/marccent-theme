# Task 014: Orbit autoPlay on the cases page: cadence, hover, focus, off screen (issues #485, #546)
Status: open
Repo: marccent-theme
Issue: #561 (follows #553, #546, #529, #507, #485, #271)
Last run: the Chrome check of #553 ran only one untimed reading (lightbulb lit, hub text 'Plan'). Steps 1 to 4 were not run, so run every step again, in order.
Install: none needed. Marcos runs `npm run cases` from the marccent-theme repo on `master` and gives you the URL (http://localhost:4321/ unless he says otherwise).
Give to: Chrome

Goal: check that the Orbit case "turning by itself, a pick every 4 seconds" moves its lit item every 4 seconds, and that it stops while the pointer is over it, while an item has focus, and while the Orbit is off screen, and moves on again when each of these ends. Reduced motion is NOT checked here (Chrome cannot turn it on).

## Where

- http://localhost:4321/  then find the case by its name: "turning by itself, a pick every 4 seconds". Its Orbit is the one with three items: Plan, Build, Launch.

The lit item is the one whose button has the border colour and the filled background. At first view it is "Plan". Its hub (the text in the middle of the ring) shows the lit item's name and text. Read the hub's name at each time you note.

The three items and their icons: Plan (lightbulb), Build (hammer), Launch (rocket). Write the hub's name, not the icon, in your notes. Only the hub's name counts.

## Steps

1. Scroll so the whole Orbit is on screen. Move the pointer away from it. Note the lit item and the time on your clock. Then, one note every 4 seconds (count the seconds, ±1 second), write down the lit item. Do this for 12 seconds, so you have four notes in total: start, +4 s, +8 s, +12 s.
2. Move the pointer onto the middle of the Orbit. Note the lit item. Wait 9 seconds, keeping the pointer still there, and note the lit item again. Move the pointer off the Orbit. Within 5 seconds, note the lit item: it must have moved on by one item.
3. Keep the pointer off the Orbit. Press Tab until an item's button has keyboard focus (a focus ring shows). Do NOT press Enter or Space. Note the lit item. Wait 9 seconds, and note the lit item again. Press Tab until focus has left the Orbit. Within 5 seconds, note the lit item: it must have moved on by one item.
4. Scroll the page so the Orbit is completely off screen (out of the viewport). Note the lit item. Wait 9 seconds, and note the lit item again. Scroll back so the Orbit is on screen. Within 5 seconds, note the lit item: it must have moved on by one item.
5. Reduced motion: write down "NOT CHECKED: Chrome cannot turn on reduced motion". Do not try to change any setting.
6. Open the browser console, reload the page, and look for errors. Report whether the console was open during the reload.

## Pass when

1. The lit item goes Plan, Build, Launch, Plan at the start, +4 s, +8 s and +12 s (each within 1 second of the time).
2. With the pointer over the Orbit for 9 seconds, the lit item is the same at both notes. After the pointer leaves, the lit item has moved on within 5 seconds.
3. With an item focused for 9 seconds, the lit item is the same at both notes. After focus leaves the Orbit, the lit item has moved on within 5 seconds.
4. With the Orbit off screen for 9 seconds, the lit item is the same at both notes. After it is back on screen, the lit item has moved on within 5 seconds.
5. Written as NOT CHECKED, with the reason in step 5.
6. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The lit item does not move on about every 4 seconds, or moves on in the wrong order (for example Plan, Launch, Build).
2. The lit item changes while the pointer is over the Orbit, or does not move on within 5 seconds after the pointer leaves.
3. The lit item changes while an item has focus, or does not move on within 5 seconds after focus leaves.
4. The lit item changes while the Orbit is off screen, or does not move on within 5 seconds after it is back on screen.
5. Any console error appears during the reload, other than a favicon 404.

## Not known

- Reduced motion: Chrome cannot turn it on. Report NOT CHECKED.
- Exact millisecond timing: counts are approximate (±1 second). If the page does not respond for a step (the browser slows timers when the page is not focused), say so and report UNCLEAR for that step.

## Report to

Marcos. Always.
