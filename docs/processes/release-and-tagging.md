# Release and tagging

**Purpose.** Turn a merged master into a version that dependents install: a semver tag, a GitHub release, and the `dist/` bundle attached as an asset.

**Sources.** `docs/RELEASES.md`, `.github/workflows/release.yml` (added by PR #651, task 031 part 1), `.github/workflows/ci.yml`, tasks 031, 048, 049.

## Who does each step

- **Code**: opens the release PR (version in `package.json`, CHANGELOG entry). Never tags.
- **Hub**: merges the release PR under the gate, runs the downstream check, tells Marcos the merge commit.
- **Marcos**: cuts the tag and pushes it. This is the only tag step.
- **CI (release.yml)**: on a `v*` tag, runs `npm ci`, `npm run build`, checks the tag equals `v` + `package.json` version, packs `dist/` into `marccent-theme-<version>-dist.tar.gz`, and attaches it to the GitHub release.
- **Dependents (Code in each repo)**: move their pin to the tag in a task file.

## Trigger

Marcos decides a release is needed (for example rc.28, task 049).

## Steps

1. **Release PR (Code).** Set `version` in `package.json`, add the CHANGELOG entry, run `npm test`. Until task 048 merges, `dist/` is still committed, so the PR also runs `npm run build` and commits `dist/` (this is what `docs/RELEASES.md` and `docs/handoffs/code.md` say today). After 048, `dist/` is not committed.
2. **Merge the release PR** under the gate ([merging-and-merge-gate.md](merging-and-merge-gate.md)).
3. **Confirm master is green** on the merge commit: `gh api repos/marcoscenteno89/marccent-theme/commits/<sha>/check-runs`.
4. **Marcos tags the merge commit and pushes the tag**:
   ```
   git fetch origin
   git tag v<version> <merge-sha>
   git push origin v<version>
   ```
   Project memory records this exact pattern for rc.27 (`git tag v1.0.0-rc.27 237f335 && git push origin v1.0.0-rc.27`).
5. **Release workflow runs.** Check it in the Actions tab for the `Release` workflow on that tag. Success means `marccent-theme-<version>-dist.tar.gz` is attached to the release.
6. **Hub runs the downstream check**: `npm run affected`, `npm run status` (see [downstream-flow.md](downstream-flow.md)), and writes one task per active dependent that needs the new tag.
7. **Dependents move to the tag**: each as a task in its repo. Pin by tag, not by commit. `marccent-blocks` already pins by tag; `marccent-patterns` and `marccent-kits` pin by commit today (`docs/RELEASES.md`).

## Known problems

- **rc.27 has no release asset.** The tag `v1.0.0-rc.27` exists at `237f335` (project memory and task 049 notes), but `release.yml` was added after the tag. The asset does not exist unless the workflow is run again for that tag (not confirmed; check the Releases page). Task 049 (rc.28) is the first release that exercises the flow.
- **`ci.yml` still enforces the old rule.** The `check` job runs `npm run build`, then `git diff --exit-code -- dist` with the message "commit it". After task 048 removes `dist/` from git, this check passes trivially for ignored files, and the message is stale. Task 048 must change `ci.yml` (not in its listed steps; to confirm when 048 is reviewed).
- **`docs/RELEASES.md` is stale.** Its latest candidate is `v1.0.0-rc.25`; the repo has rc.27. Its "Code prepares a release" step still commits `dist/`. Its "Checks before a tag" says `git diff --exit-code -- dist` shows nothing, which only works while `dist/` is committed.
- **Two owners for the tag.** `docs/handoffs/hub.md` ("Releases") says "You cut tags". AGENTS and RELEASES say Marcos cuts them. This file follows AGENTS.

## Where it waits, and why

- Marcos's tag push. Nothing downstream moves until it is pushed.
- The release workflow itself (about a few minutes; not measured).
- Dependents' own PRs, which each wait for their own gate.

## Handoff text

`Give to: Marcos. Cut the tag v<version> on <sha> and push it. Release PR #<N> merged. Give to: Code in <repo>` for each dependent task.

## Measured or known cost

Not measured. Known: rc.27 needed a separate release PR (#544) and a tag push; the asset step was added later (PR #651), which means every tag so far needs a second run to get an asset.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 8 and 9.
