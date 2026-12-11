# Task 005: the PHP lint job runs 8.1, 8.2 and 8.3
Status: blocked
Repo: marccent-content
Issue: marccent-content#10
Branch base: master
Give to: Code in marccent-content
Blocked by: core 1.0 work in marccent-theme (adapters wait for core, `docs/AGENTS.md`, "Work flows downstream")
Needs Marcos: none

## Goal

The promised PHP range is 8.1 to 8.3 (decided by Marcos on 2026-12-11, `docs/SUPPORT-MATRIX.md`, Q3). The lint job in CI runs 8.0 and 8.3, so 8.1 and 8.2 are promised but never run, and 8.0 runs but is not promised. Change the job's PHP matrix to 8.1, 8.2 and 8.3.

## Files

- `.github/workflows/ci.yml` (the only file to change). The job is `lint`.

## Exact steps

1. Do not start this task until its `Status:` in marccent-theme's `docs/tasks/marccent-content/005-php-matrix.md` on master is `open`. It is `blocked` now, because adapters wait for core 1.0 work.
2. From master: `git checkout -b issue-10-php-matrix origin/master`.
3. In `.github/workflows/ci.yml`, in the `lint` job, change the matrix line `php: ['8.0', '8.3']` to `php: ['8.1', '8.2', '8.3']`.
4. Change nothing else. The job's `php -l` step stays as it is. Do not change the `private-where` job, which runs 8.3 on its own.
5. Commit with the message `CI lint job runs PHP 8.1, 8.2 and 8.3`. Push: `git push -u origin issue-10-php-matrix`.
6. Open a PR into master. Its body starts with the attribution lines the session gives, then `Closes #10`.

## Checks

- Run `php -l` on every PHP file under each version, if you have them, or let CI run it. Paste the matrix result from CI: three `lint` jobs, one per version, each with its exit code.
- `git diff --stat origin/master` shows one file, `.github/workflows/ci.yml`.

## Done when

- The `lint` job runs PHP 8.1, 8.2 and 8.3, and each one is green.
- The PR says `Closes #10`.

## Notes

- If a PHP file fails to parse on 8.1 or 8.2, stop and paste the file name and the `php -l` error. Do not change the PHP file in this task. Hub decides.
- The promise is in `docs/SUPPORT-MATRIX.md` (Q3). Update that file only through marccent-theme's docs, not here.
