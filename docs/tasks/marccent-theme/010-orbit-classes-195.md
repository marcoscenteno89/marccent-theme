# Task 010: Orbit's static inline styles to classes (#195)
Status: done
Repo: marccent-theme
Issue: #195 (decided: "fix all existing violations", from task 009)
Branch base: master
Give to: Code in marccent-theme

## Goal

Move Orbit's static inline styles into classes in `styles/components/orbit.css`. Keep dynamic values inline
(`--orbit-radius`, the per-item angle and size). This is the Orbit part of the CSS check in task 009.

## Why blocked

Task 012 (Orbit in vanilla JS, dist, #194) must merge first. Both change Orbit, so this runs after it, never at once.
Hub changes `Status:` to `open` when 012 is merged.

## Steps (when unblocked)

1. Read the list of static inline declarations for Orbit from the case in `markup/reference.json` (the rendered scan
   from task 009: `npm run css-duplicates` once it exists, or a parse of the case).
2. Move each static declaration to a class in `styles/components/orbit.css`. Use an existing utility class first
   (task 009's rule), then a component class.
3. Regenerate `markup/reference.json` (`npm run markup`) and `dist/` (`npm run build`). Bump Orbit's `version` in
   `markup/settings.json` (its markup changes).
4. `npm test`. Paste the output.

## Done when

- Orbit's case has no static inline declarations; only dynamic values remain inline.
- The case renders the same at 375, 768 and 1280 px (cases page).
- `npm test` passes.

## Notes
- Status detail, moved out of the header (2026-12-09 cleanup): PR #295, merge 9058884.
