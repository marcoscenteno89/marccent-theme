# Task 003: pin marccent-kits to a marccent-theme release tag (#256)
Status: blocked
Repo: marccent-kits
Issue: marccent-kits#256
Branch base: master
Give to: DevOps

## Goal

Move marccent-kits from its theme commit pin to the latest marccent-theme release tag.

## Steps

1. In the marccent-theme repo, run `git tag --sort=-v:refname | head -1`. Write the tag down. It is the target.
2. In marccent-kits, open `package.json`. Find the line that pins `marccent-theme` (it names a commit today).
3. Change the pin to `#<target tag>`.
4. Run `npm install`, then the repo's build and its tests. Paste the output in the PR body.
5. Open a PR into master. Title: `Pin marccent-theme to <target tag> (#256)`.

## Done when

- `package.json` pins the target tag.
- The repo's tests pass, with the output in the PR body.
- `Closes #256` is in the PR body.

## Notes

Blocked until Marcos decides on the DevOps role. Replaces the open task `docs/tasks/marccent-kits/001-pin-theme-tag.md`; that file stays until Marcos says which to keep.
