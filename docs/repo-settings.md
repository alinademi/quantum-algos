# Repository settings

GitHub settings for alinademi/quantum-computing-central. All applied 2026-12-11 (issue #560). The owner decides any change; update this file in the same change.

Repository renamed from alinademi/quantum-computing-central on 2026-12-11; GitHub redirects old links.

## Pull request creation

- What: who may open pull requests.
- Value: `collaborators_only`.
- Applied: 2026-12-11.
- Why: outside people use issues; only collaborators open PRs.
- Check: `gh api repos/alinademi/quantum-computing-central --jq .pull_request_creation_policy`

## Branch ruleset "Protect main and deploy"

- What: a ruleset on `refs/heads/main` and `refs/heads/deploy`. Rules: `deletion` and `non_fast_forward`. Enforcement: active. Bypass actors: none.
- Value: ruleset id 29334379.
- Applied: 2026-12-11.
- Why: history of `main` and `deploy` cannot be lost.
- No bypass: nobody, including the owner, can force push or delete `main` or `deploy`. Reviewed `--no-ff` merges are still fast-forwards, so they work.
- Check: `gh api repos/alinademi/quantum-computing-central/rulesets/29334379`
- Check (effective rules on main): `gh api repos/alinademi/quantum-computing-central/rules/branches/main`

## Workflow approval for outside contributors

- What: when a fork PR may run workflows.
- Value: `all_external_contributors` (a maintainer approves every run).
- Applied: 2026-12-11.
- Why: outside code cannot run in our CI without a look first.
- Check: `gh api repos/alinademi/quantum-computing-central/actions/permissions/fork-pr-contributor-approval`

## Default workflow token

- What: the permission the Actions token gets by default.
- Value: `read`. Workflows that need more declare it themselves (`check.yml`, `review-gate.yml`).
- Applied: 2026-12-11 (already `read`; recorded, not changed).
- Why: least privilege.
- Check: `gh api repos/alinademi/quantum-computing-central/actions/permissions/workflow`
