# Batch 16 continuation, 2026-12-06 UTC (#412)

This is a follow-up, not a replacement for the original [batch report](batch-16.md) or its linked stop ledgers. No full science or release PASS. Pinned current main `fc4ef7e2987f2c49c44f43202b7465c601b72e53`. The ten lesson MDX, sim and dedicated test files are unchanged between the original science pin and current main before the separate repairs. Shared runtime and reference checker changed. Prior independent observer challenges and #486's later independent science review are retained; this follow-up is not a new observer signoff.

## Findings and candidates

Local verification applied existing nine app repair commits and #488's registry row onto current main without merge or commit to main. Two overlapping hunks (#484 and #488) needed manual local application: #484's prose definition was combined with #482's imperfect-F hypothesis; #488's single registry row was applied without overwriting intervening reference edits. The precise combined patch is attached as [evidence](batch-16-followup-2026-12-06.patch); it is not a repair commit on this audit branch. SHA-256 `140668054bd0730922fab1bd7e759e37e8bef33d72cc61b19fc7f3e79d5769c9`. Repairs still require their own issue integration and independent review.

| Stop | Science finding carried forward (candidate locations) | Disposition |
|---|---|---|
| holevo-bound #50 | No prior mathematical defect; source original §3 PDF p7 retrieved from current mobile publisher link, HTTP 200 | HOLD remaining gates |
| random-access-codes #51 | P1 `src/content/stops/random-access-codes.mdx:3,6,16,22,34,38` and `src/lib/sims/random-access-codes.ts:11,17`; #478 restricts resources and p≥1/2 | FIX branch verified locally |
| schumacher #54 | No prior mathematical defect | HOLD remaining gates |
| classical-capacity #52 | Historical #485: original Schumacher–Westmoreland body remains missing | HOLD source access |
| quantum-capacity #53 | No prior mathematical defect | HOLD remaining gates |
| ea-capacity #55 | P2 `src/content/stops/ea-capacity.mdx:2,16,22`; #480 qualifies strict increase | FIX branch verified locally |
| private-capacity #57 | P2 `src/content/stops/private-capacity.mdx:16,34`; #481 specifies one optical mode. #486 later proof and independent science review resolve mathematical gap; #488 now recovers local original PDF | FIX branch verified locally; no new proof signoff |
| superactivation #56 | P2/P1 `src/content/stops/superactivation.mdx:22,34`; #479 separates classical stochastic additivity; #483 requires orthogonal purification labels | FIX branches verified locally |
| entanglement-measures #58 | P2/P1 `src/content/stops/entanglement-measures.mdx:3,16,30,37,84`, `src/lib/sims/entanglement-measures.ts:29,53`; #393 average LOCC, #477 Bell mixture parameter | FIX branches verified locally |
| entanglement-distillation #60 | P1/P2 `src/content/stops/entanglement-distillation.mdx:22,28`; #482 independent pairs and endpoint, #484 long formula reworded; browser remains unverified in this environment | FIX branches, HOLD browser |

Existing claim ledgers and proofs retain the original claim statuses and pinned lines. [#486 proof](https://github.com/alinademi/quantum-algos/blob/2f1b4a9d4c3d110042cebfa7f08188946c2a3dd5/docs/audits/proofs/pure-loss-key-486.md) supplies the subsequent reconstructive argument, not a new claim that every source is accessible. No new stop PASS.

## Sources

[Source manifest](batch-16-sources-followup-2026-12-06.json): exact reader/body URLs, version where established, HTTP/exit result, SHA-256, byte count, redistribution status, and location actually checked. Retrieval date 2026-12-06 UTC. 94 distinct URL records returned 200; 2 obsolete desktop Mathnet routes returned 403; 1 original SW body blocked, 3 prior EA status dependencies not retrieved in this follow-up. The current mobile Holevo PDF and new mobile Cai PDF are direct 200. PDF copies retained locally outside Git; license not assumed where unconfirmed. This is not complete re-reading of every previous body: records distinguish inspected passages from body downloads and abstract-only responses. No SOURCE-VERIFIED status inferred from a download. For #485, searched exact title, DOI, institutional repository, INSPIRE and OA listing; APS shows abstract, Denison record points to citation, OpenAlex lists closed. Next: legal author or owner-provided copy (or documented historical credit via independently accessible HSW source). No paywall bypass.

#488 follow-up [8fea8ce0d5a41503ab7e7ed164c5eb5dc43a26e2](https://github.com/alinademi/quantum-algos/commit/8fea8ce0d5a41503ab7e7ed164c5eb5dc43a26e2) replaces inaccessible desktop PDF with mobile PDF p15. Theorem 3 and Eq.24–25, and Theorem 4 p17 checked; 22 pages, SHA-256 recorded. This is a new fix on the existing issue branch. Registry location candidate line 676. Historical desktop 403 preserved in manifest.

## Actual checks

- Node v24.22.3; npm ci succeeded. `npm test`: 3279/3279, 0 failures, on current-main application candidate with existing repairs. Final rerun after registry change same result.
- `npx astro build`: 345 pages, exit 0, on final local candidate.
- `npm run typecheck`: 816 files, 0 errors and warnings, 183 hints (before final registry-only URL correction).
- `node docs/audits/batch-16-check.mjs`: 103 settings; 989 rows, all 10 Guess keys, invalid/missing/extra settings rejected; no failures. The independent oracle script is the prior audit's, run again against the current application. No app changes after the finite-menu check.
- `python3 scripts/check-ref.py docs/references.md` (without --links): exit 124 after 120 seconds on candidate, no output. This command accesses publisher metadata even without link replay. It is not a reference PASS.
- Attempted functional Chromium check using preview --ignore-lock, then stopped preview in finally. /usr/bin/chromium wrapper could not exec /usr/lib/chromium/chromium (exit 127). Playwright browser install into scratch failed HTTP 403. No actual viewport or control checks were completed this session.
- `git diff --check` clean. No live reference replay or accessibility (axe, native screen reader, keyboard or contrast) run, as assigned to Claude. Prior historical checks remain in their original logs, not counted as current results.

## Handoff

Blocked on #485 original body, incomplete re-reading/source/license coverage, whole metadata command timeout, browser access, unmerged existing repair branches and independent final review. No closure, merge, coverage.json changes or PASS claimed. Waiting for the live link replay and accessibility checks (Claude). Continue on next batch; retry open source/check gaps after batch 22.
