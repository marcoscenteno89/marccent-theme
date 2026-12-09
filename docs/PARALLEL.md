# Parallel Code sessions: rules and set-up

Set by Hub, 2026-12-01 (Marcos: run five Code sessions at once to speed things up). These rules keep the sessions from
colliding. Read them before you start.

## 1. One checkout per session

Never share a checkout between two sessions. A branch that moved under a session has already caused trouble. Each session
makes its own git worktree from master:

```sh
cd ~/app/marccent-theme
git fetch origin
git worktree add ~/app/wt/<NNN> -b claude/<NNN>-<slug> origin/master
cd ~/app/wt/<NNN>
```

`<NNN>` is the task number. Work only in that worktree. Remove it after the PR merges: `git worktree remove ~/app/wt/<NNN>`.

## 2. Ports for local tests

`playwright.config.mjs` uses port 4173 and `scripts/cases.mjs` defaults to 4321. Two local sessions on one machine clash
on those ports. Until the config reads the port from the environment (a small task Hub will write), run the Playwright
suite locally in one session at a time. CI on GitHub runs each PR on its own runner, so PRs never clash there.

## 3. Generated files: `dist/marccent.js` and `markup/reference.json`

Many tasks change these. Two PRs that both change them conflict. The rule:

- Whoever merges second rebases on master, then runs `npm run markup` and commits `markup/reference.json`. Until task 048 has merged, it also runs `npm run build` and commits `dist/`. After task 048, `dist/` is not in git and is not committed (`docs/RELEASES.md`).
- Never resolve a conflict in `dist/` or `markup/reference.json` by hand.
- The PR body says the files were regenerated after the rebase.

## 4. Shared registration: `core/components.js`

Each vanilla task adds its `define()` lines there. A rebase conflict here is a list of lines: keep both sides' lines, and
keep them in the file's order.

## 5. Merge order

- Hub merges one PR at a time, each on a green CI run on its current head (the gate).
- After a merge, the other open PRs rebase on master and regenerate, as in rule 3, before Hub merges them.
- CI runs in parallel on GitHub, so the 10-minute e2e runs of several PRs do not queue behind each other.

## 6. Which tasks can run together

| Session | Task | Starts from | Touches besides its own components |
|---|---|---|---|
| 1 | 010 Orbit classes | master (PR #268 merged) | Orbit CSS, `markup/reference.json` |
| 2 | 015 counters, clock, blur, toast | master | `core/components.js`, generated files |
| 3 | 016 disclosure | master | `core/components.js`, generated files |
| 4 | 017 carousels | master | `core/components.js`, generated files |
| 5 | 018 theme editors | master | `core/components.js`, generated files |

Waiting (start when a slot frees, from master): 019 visuals, 020 effects rest, 007 wording, 008 terms (after 007, both edit
`markup/*.json`), 009 CSS scan (its own scripts; edits `package.json`).

Not yet: 021 (after all vanilla tasks merge), 022 (after 021), 003 (blocked until the migration ends, Marcos), and the
React components in #261 to #266, which need a task file each before anyone starts them. #266 (the `lib/` helpers) touches
every component, so it runs alone.

## 7. Per-session text (for Marcos to paste)

"Take docs/tasks/marccent-theme/<NNN>-<slug>.md. Make a worktree from origin/master as docs/PARALLEL.md section 1 says. Do
the task only. Before the PR: rebase on master, and if dist/ or markup/reference.json conflict, regenerate them (section 3).
Report the PR with a Give to: Hub line."
