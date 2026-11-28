# Task 013: Orbit's static inline styles to classes (#195)
Status: blocked
Repo: marccent-theme
Issue: #195 (decision open: which static parts move to classes)
Branch base: master
Give to: Code in marccent-theme

## Goal

Move the static inline styles of Orbit into classes in `styles/components/orbit.css`, per the decision on #195. Runs
after task 012, on the same file set, so Orbit is changed once in each step.

## Why blocked

1. Marcos has not decided which static parts move (#195, open).
2. Task 012 must merge first (the vanilla Orbit uses the same markup).

## Steps (when unblocked)

1. Read the decision on #195. Move only the parts it names.
2. Keep dynamic values inline (`--orbit-radius`, the per-item angle and size).
3. Regenerate `markup/reference.json` and `dist/`. Bump Orbit's version in `markup/settings.json`.
4. `npm test`. Paste the output.

## Done when

- The decided classes exist in `styles/components/orbit.css` and the case renders the same.
- `npm test` passes.
