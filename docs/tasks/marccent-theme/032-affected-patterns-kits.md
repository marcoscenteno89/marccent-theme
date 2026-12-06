# Task 032: add `npm run affected` to marccent-patterns and marccent-kits
Status: open
Repo: marccent-patterns and marccent-kits (one PR in each repo)
Issue: #TBD (one issue per repo, labeled code and project: <repo>)
Branch base: master
Give to: Code in each repo

## Goal

`npm run affected` lists the projects that depend on a changed shared piece, so a theme change reaches the downstream repos in order (PRODUCT-LINE.md section 4.4; docs/projects.json). The theme has it. Patterns and kits do not yet. Marcos approved this on 2026-12-06 (card answer, "Aproved all").

## Exact steps

1. In marccent-patterns, read `package.json` and `docs/projects.json`. If `affected` is already a script, stop and say so in the PR body.
2. Add the script the same way marccent-theme defines it (read marccent-theme's `package.json` `scripts.affected`). Copy the logic, do not change it. It reads `docs/projects.json`.
3. Run `npm run affected` and paste the output in the PR body.
4. Repeat steps 1 to 3 in marccent-kits.
5. Run the repo's tests (`npm test`) and paste the last lines.

## Done when

- Each repo has `npm run affected` and its output is in its PR body.
- Each PR says `Refs #TBD`. Code stops at the PR; Hub merges.
