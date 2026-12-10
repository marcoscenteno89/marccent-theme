# Release and tagging: the steps

**Purpose.** The steps that turn a merged master into a version dependents install: a semver tag, a GitHub release, and the `dist/` bundle attached as an asset.

**Rules.** Releases are in [docs/RELEASES.md](../RELEASES.md), which AGENTS points to ("Releases"). Who cuts a tag is decided there and in AGENTS. This file gives the steps.

## Who does each step

- **Code**: opens the release PR (version in `package.json`, CHANGELOG entry). Never tags.
- **Hub**: merges the release PR under the gate, runs the downstream check, tells Marcos the merge commit.
- **Marcos**: cuts the tag and pushes it.
- **CI (`release.yml`)**: on a `v*` tag, runs `npm ci` and `npm run build`, checks that the tag equals `v` plus the `package.json` version, packs `dist/` into `marccent-theme-<version>-dist.tar.gz`, and attaches it to the GitHub release.
- **Dependents (Code in each repo)**: move their pin to the tag in a task file.

## Trigger

Marcos decides a release is needed (for example rc.28, task 049).

## Steps

1. **Release PR (Code).** Set `version` in `package.json`, add the CHANGELOG entry, run `npm test`. Until task 048 merges, `dist/` is still committed, and the PR also runs `npm run build` and commits it. After 048, it is not committed.
2. **Merge the release PR** under the gate ([merging-and-merge-gate.md](merging-and-merge-gate.md)).
3. **Confirm master is green** on the merge commit: `gh api repos/marcoscenteno89/marccent-theme/commits/<sha>/check-runs`.
4. **Marcos tags the merge commit and pushes the tag**:
   ```
   git fetch origin
   git tag v<version> <merge-sha>
   git push origin v<version>
   ```
   Project memory records this pattern for rc.27 (`git tag v1.0.0-rc.27 237f335 && git push origin v1.0.0-rc.27`).
5. **Release workflow runs.** Check the `Release` workflow on that tag in the Actions tab. Success means `marccent-theme-<version>-dist.tar.gz` is attached to the release.
6. **Hub runs the downstream check**: `npm run affected`, `npm run status` ([downstream-flow.md](downstream-flow.md)), and writes one task per active dependent that needs the new tag.
7. **Dependents move to the tag**, each as a task in its repo.

## Known problems

- **rc.27 has no release asset.** The tag `v1.0.0-rc.27` exists at `237f335` (project memory and task 049 notes), but `release.yml` was added after the tag. The asset does not exist unless the workflow was run for that tag (not confirmed; check the Releases page). Task 049 (rc.28) is the first release that exercises the flow.
- **`ci.yml` still enforces the old rule.** The `check` job runs `npm run build`, then `git diff --exit-code -- dist` with the message "commit it". After task 048 removes `dist/` from git, the message is stale. Task 048 must change `ci.yml`; its listed steps do not say so (to confirm when 048 is reviewed).
- **`docs/RELEASES.md` is stale in two places** (its latest candidate and its "Code prepares a release" step). See [README.md](README.md), "Conflicts found while writing".

## Where it waits, and why

- Marcos's tag push. Nothing downstream moves until it is pushed.
- The release workflow (a few minutes; not measured).
- Dependents' own PRs, each waiting for its own gate.

## Handoff text

`Give to: Marcos. Cut the tag v<version> on <sha> and push it. Release PR #<N> merged.` Then one `Give to: Code in <repo>` line per dependent task.

## Measured or known cost

Not measured. Known: rc.27 needed a release PR (#544) and a tag push; the asset step came later (PR #651), so earlier tags have no asset from the workflow.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 8 and 9.
