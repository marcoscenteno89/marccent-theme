# Task 010: sidebar on the cases page (PR #375, head ba10f54ab)
Status: done
Repo: marccent-theme
Issue: #203 (sidebar has no case; PR #375)
Install: the cases server from head commit ba10f54ab359840f5169e4f04ffff96f79e0e144 (none needed on wp.localhost)
Give to: Chrome

Notes: open. New cases for sidebar: "a brand and links, one with a dropdown" and "icon links, no brand". Start only on the head commit in the Install line. The head changes only after a merge-master step, which Hub writes into this file. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the two sidebar cases render on the cases page with their brand, links, dropdown and icons.

## Where

- http://localhost:<port>/#sidebar

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane. Do not follow the links: they point to pages that do not exist on the cases server.

## Steps

1. On `#sidebar`, look at the first case, "a brand and links, one with a dropdown". Write down the brand name and each link's text.
2. In that case, open the "Components" item. Write down its two children.
3. Look at the second case, "icon links, no brand". Write down whether each link shows an icon.
4. Open the browser console on the page, then reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. The brand "Marccent docs" shows, with links "Getting started", "Components" and "Changelog".
2. Opening "Components" shows "Button" and "Menu".
3. Each of "Home", "Messages" and "Settings" shows an icon.
4. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. A case shows only a grey loading placeholder, or a link or the brand is missing.
2. "Components" does not open, or its children are missing.
3. An icon is missing from any of the three links.
4. Any console error appears during the reload, other than a favicon 404.

## Not known

- Icon style and spacing: report what you see; no PASS or FAIL for style.
- The second case's icons are written as full icon classes (`fa-solid fa-house`), while other cases name the icon (`magnifying-glass`). If an icon is missing, report it under step 3 and say which format the case used.

## Report to

Marcos. Always.

## Record (2026-12-08)

Marcos does not remember a Chrome PASS for this PR. Its PR merged without the Chrome gate (PRODUCT-LINE.md Decisions, 2026-12-08).
