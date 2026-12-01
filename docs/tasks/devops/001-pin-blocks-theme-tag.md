# Task 001: pin marccent-blocks to a marccent-theme release tag (#254)
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks#254
Branch base: master
Give to: DevOps

## Goal

Move marccent-blocks from its theme commit pin to the latest marccent-theme release tag.

## Steps

1. In the marccent-theme repo, run `git tag --sort=-v:refname | head -1`. Write the tag down. It is the target.
2. In marccent-blocks, open `package.json`. Find the line that pins `marccent-theme` (it names a commit today).
3. Change the pin to `#<target tag>`, for example `#v1.0.0-rc.26`.
4. Run `npm install`, then the repo's build and its tests. Paste the output in the PR body.
5. Open a PR into master. Title: `Pin marccent-theme to <target tag> (#254)`. Body: the target, the output from step 4.

## Done when

- `package.json` pins the target tag.
- The repo's tests pass, with the output in the PR body.
- The PR is open, and `Closes #254` is in its body.

## Notes

Blocked until Marcos decides on the DevOps role (AGENTS.md). The source issue is marccent-blocks#254. The old task is `docs/tasks/marccent-blocks/001-widgets-t018-on-next-tag.md`, which is a different job (T-018 widgets) and stays where it is.
