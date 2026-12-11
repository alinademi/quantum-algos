# Canonical reference metadata validation (#7)

## Pinned result

- Tested main: [`417522b2ec356cdd57bcdc5885f97b4bce44b885`](https://github.com/alinademi/quantum-algos/commit/417522b2ec356cdd57bcdc5885f97b4bce44b885).
- [Check run 47953983956](https://github.com/alinademi/quantum-algos/actions/runs/47953983956), push to main, attempt 1; [check job 147099092602](https://github.com/alinademi/quantum-algos/actions/runs/47953983956/job/147099092602).
- Actual job log (UTC, 2026-12-08): checkout printed the full SHA above. Step 16 started at 00:30:56 and finished at 00:34:59.

```text
Run python3 scripts/check-ref.py docs/references.md
913 sources, 1693 lesson links, 0 problems
```

Step 16 and the whole job concluded success. The logged shell was `/usr/bin/bash -e {0}`; the checker exits 0 when it reports no problems. This is the uninterrupted online command, not a replay of saved metadata or a partitioned substitute. No rate limit prevented completion and no metadata mismatch was reported. No identifiers, lesson links or checker code needed changing.

## Other checks on that exact main revision

| Check | Actual CI result |
|---|---|
| Astro and TypeScript | 814 files; 0 errors, 0 warnings, 183 hints |
| Math and simulation tests | 3,277 passed, 0 failed |
| Site build | 345 pages built |
| Representative Chromium and automated accessibility | 36 passed, 0 failed |
| Reference checker regression tests | 38 passed |
| Audit evidence, claim record and review gate regression tests | 15, 11 and 20 passed |

The browser result is representative; the logs flag manual contrast review. The HTTP error examples in the reference checker regression tests are test cases, not errors from the final canonical command.

## Scope and limits

This satisfies the metadata and link-structure replay requested in [#7](https://github.com/alinademi/quantum-algos/issues/7). The scheduled global mechanical `--links` replay (step 17) was skipped on this push. No logged-out full-body access, source authenticity, exact source location, scientific support or universal accessibility is certified by this result. Those checks remain separate; see [#9](https://github.com/alinademi/quantum-algos/issues/9).

This evidence-only change does not alter any validation inputs, lessons, runtime, dependencies or product features. No local replacement replay or manual browser/source-body audit was performed. The issue records the independent review and branch closure checks.
