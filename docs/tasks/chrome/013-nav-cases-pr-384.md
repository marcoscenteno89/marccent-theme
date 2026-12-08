# Task 013: nav icon links on the cases page (PR #384, head 1466f2729)
Status: done
Repo: marccent-theme
Issue: #202 (nav has no case; PR #384)
Install: the cases server from head commit 1466f27295b664355fefe7d2a2d1cdf6faa218c6 (none needed on wp.localhost)
Give to: Chrome

Notes: open. New case for nav: "a site's links as icons, one external". Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the nav case renders three icon links, and that the external one is marked as external.

## Where

- http://localhost:<port>/#nav

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane. Do not click the links: they point to pages that do not exist on the cases server (GitHub is external).

## Steps

1. On `#nav`, look at the case "a site's links as icons, one external". Write down each link's label and icon.
2. Hover each link. Write down whether it changes.
3. Open the browser console, reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. Three links show: "Home" (house icon), "Services" (wrench icon), and "GitHub" (the GitHub icon).
2. Each link shows a hover state, or stays the same with no error. Report what you see.
3. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The case shows a placeholder, is blank, or a link or icon is missing.
2. The GitHub link has no icon, or its icon is not the GitHub mark.
3. Any console error appears during the reload, other than a favicon 404.

## Not known

- Whether the GitHub link opens in a new tab: do not click it. Report what the markup says if you can see it, and leave the rest as not known.

## Report to

Marcos. Always.

## Record (2026-12-08)

Marcos does not remember a Chrome PASS for this PR. Its PR merged without the Chrome gate (PRODUCT-LINE.md Decisions, 2026-12-08).
