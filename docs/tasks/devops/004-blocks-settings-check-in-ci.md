# Task 004: run the settings check against the theme in marccent-blocks CI
Status: blocked
Repo: marccent-blocks
Issue: none
Branch base: master
Give to: DevOps

## Goal

Make CI in marccent-blocks compare every block with the theme's settings file, so a settings drift fails CI.

## Steps

1. Read `docs/tasks/marccent-blocks/002-settings-check-in-ci.md`. It holds the full plan. Do not start a second plan.
2. Follow its steps exactly, in marccent-blocks.
3. Open a PR into master. Title: `CI: check blocks against the theme settings`.

## Done when

- CI runs the settings check on every PR, and fails on a drift.
- The PR body shows one failing run and one passing run.

## Notes

Blocked until Marcos decides on the DevOps role. The original task is `docs/tasks/marccent-blocks/002-settings-check-in-ci.md`; it stays where it is until Marcos says which to keep. This file only points to it.
