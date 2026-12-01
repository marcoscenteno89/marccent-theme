# Task 002: pin marccent-patterns to a marccent-theme release tag (#255)
Status: blocked
Repo: marccent-patterns
Issue: marccent-patterns#255
Branch base: master
Give to: DevOps

## Goal

Move marccent-patterns from its theme commit pin to the latest marccent-theme release tag.

## Steps

1. In the marccent-theme repo, run `git tag --sort=-v:refname | head -1`. Write the tag down. It is the target.
2. In marccent-patterns, open `package.json`. Find the line that pins `marccent-theme` (it names a commit today).
3. Change the pin to `#<target tag>`.
4. Run `npm install`, then the repo's build and its tests. Paste the output in the PR body.
5. Open a PR into master. Title: `Pin marccent-theme to <target tag> (#255)`.

## Done when

- `package.json` pins the target tag.
- The repo's tests pass, with the output in the PR body.
- `Closes #255` is in the PR body.

## Notes

Blocked until Marcos decides on the DevOps role. Replaces the open task `docs/tasks/marccent-patterns/001-pin-theme-tag.md`; that file stays until Marcos says which to keep.
