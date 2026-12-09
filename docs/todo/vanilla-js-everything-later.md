---
name: vanilla-js-everything-later
description: Todo: after the vanilla migration, move the remaining React-specific markup and inline styles to vanilla JS
---

# Todo: move everything to vanilla JS later (decided 2026-12-07)

Source: Marcos's answer on issue #438 (calendar): keep the inline `--cols` style and the React Button markup for now, and record a todo to move everything to vanilla JS later.

## What to do later

1. Calendar (`components/ui/calendar.js`, issue #438): move the inline `--cols` grid style to a class in `styles/components/calendar.css`, and write the header buttons as plain markup instead of copying the React Button output.
2. Any other component that still writes an inline style or a React-only markup detail after its vanilla twin exists: list it here with its file and issue before task 021 deletes React.
3. Each item starts only after task 021 (delete React from the theme) has merged. Do not change the markup in a vanilla migration task; do it here as its own change, with its own cases.

## Done when

- Each item above is either done (with its PR) or closed with a reason.
