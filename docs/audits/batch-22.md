# Batch 22 (#418) — BLOCKED / not approved
Date 2026-12-05. Original main: `d5b9bac5f3b172c7685ea13e3e5806eaac135eaa`. Corrected candidate (not merged): [bf91b51fa88a1f0c0ec85d7a916d091f72ee6a79](https://github.com/alinademi/quantum-algos/commit/bf91b51fa88a1f0c0ec85d7a916d091f72ee6a79), repair [#525](https://github.com/alinademi/quantum-algos/issues/525). Audit and fix branches intentionally separate. Applies #519 and AGENTS.md full standard.

## Scope and dispositions

| Stop / ticket | Independent proof | Menus / Guess | Remaining specific gap (common gates apply to all) |
|---|---|---:|---|
| [qldpc](stops/qldpc.md) #110 | Q1, Q1a | 6 | LPS spectral construction; BB circuit-fault upper-bound witness; exact source/claim mapping |
| [logical-qubits](stops/logical-qubits.md) #109 | Q1, Q2 | 135 | Verify full claim-level empirical metadata and individual line coverage |
| [error-suppression](stops/error-suppression.md) #112 | Q3 | 63 | Full threshold construction if invoked; complete exact claim/source mapping |
| [zne](stops/zne.md) #114 | Q4 | 144 | Check each grouped claim and full source gate |
| [pec](stops/pec.md) #113 | Q5 | 120 | Check each grouped claim and full source gate |
| [twirling](stops/twirling.md) #116 | Q6 | 56 | Check each grouped claim and full source gate |
| [mitigation-zoo](stops/mitigation-zoo.md) #115 | Q7 | 48 | Check each grouped claim and full source gate |
| [mitigation-limits](stops/mitigation-limits.md) #117 | Q5, Q8 | 48 | Quek near-linear exact Clifford design/clean ancillas and elementary depth/locality; general FT construction |
| [ft-algorithm-demos](stops/ft-algorithm-demos.md) #119 | Q1, Q2 | 20 | Full empirical metadata and grouping, threshold construction if asserted |
| [advantage](stops/advantage.md) #120 | Q9 | 24 | Finish full exact metadata/claim mapping; no general speedup asserted from benchmarks |

All stops still open/blocked; a linked repair or a source retrieval does not constitute certification. No coverage.json promotion. The individual ledgers mark unresolved grouped claims rather than representing an exhaustive completed proof ledger.

## Evidence

- [Independent mathematical reconstruction](batch-22-proofs.md), Q1–Q9 and Q1a. Local product expansion through Panteleev–Kalachev Lemmas 8–16 independently reconstructed and checked by observer; deep imported LPS spectral number-theoretic proof remains. Quek statistical distinguishability and internal Clifford Pauli reduction under fixed input-independent Pauli channels reconstructed; near-linear exact design and elementary implementation proof remains. FT overhead recursion conditional, full construction not proven. Published circuit-fault bound is not independently reproduced.
- [Exact BB distance search](batch-22-bb-distance.cpp), [log](batch-22-bb-distance.log): six code instances, computed ranks, lower-bound exhaustive syndrome-guided search and explicit nontrivial logical witnesses; 407,905,695 lower-bound nodes at n=288. Observer independently compiled and confirmed all six code-distance results; no circuit-fault distance proof.
- [Finite menu replay](batch-22-check.mjs), [results](batch-22-numeric.log): 664 complete legal menu settings and 10 Guess keys passed. Values checked from independent models, not from the implementation as expected value. Finite tests not theorem proofs.
- [Source manifest](batch-22-source-manifest.json) and [scoped fetcher](batch-22-download-sources.py): 56 registry keys, 108 exact distinct scoped reader/body URLs all HTTP 200, extra 3 free primary body dependencies all HTTP 200. All retrieved locally, SHA-256 verified, no known missing anchor or out-of-range page in scoped set. Logged out cURL GET; no auth/payment. Note metadata and exact linked paragraphs checked as recorded; not blanket verification of each embedded claim or every bibliography field. Unlicensed working copies retained outside Git; no unauthorized paper copies published. To reproduce on checked-out candidate run `python3 docs/audits/batch-22-download-sources.py` from repo root; downloads to adjacent papers22v3. Additional URLs and hashes in manifest. Date/version of primary body recorded; latest Sedrakyan v3 checked and lesson updated. The 108 include abs and PDF body variants.
- [Browser replay](batch-22-browser.mjs), [results](batch-22-browser-results.jsonl): actual candidate Chromium, axe; 80 layouts, 240 level renders, controls, keyboard Guess/Calculate/Reset, reduced-motion preference; 0 automated issues. Manual color-contrast and native assistive technology not certified.

## Actual gates on candidate

Command | Result
--- | ---
npm test | exit 0, 3273 pass, 0 fail
npm run build | exit 0, 345 pages
npm run typecheck | exit 0, 806 files, 0 errors, 0 warnings, 182 hints
Scoped numeric replay | exit 0, 664 menus + 10 Guess
Reference checker unit tests | exit 0, 13 tests on unchanged checker
Browser custom scoped replay | exit 0, 80 layouts, 240 levels, 0 automatic issues; manual contrast flagged
python3 scripts/check-ref.py docs/references.md | exit 124 after 180 seconds; no completed stdout, FAIL/blocked (not pass)
python3 scripts/check-ref.py docs/references.md --links | exit 124 after 180 seconds; no completed stdout, FAIL/blocked (not pass)
Native screen reader / manual contrast | not completed; no verified manual pass
Remote CI / merge gate | not certified; branch not merged

A prior browser launch failed due missing default Playwright binary and a broken system wrapper. Recovered with actual workspace Chromium against the final build, as recorded above. Earlier full-reference run timed out at 240 seconds; final canonical commands timed out after 180 seconds, while scoped HTTP retrieval succeeded. Cannot substitute scoped HTTP for repository-wide reference gate. Preserve actual exit/result rather than asserting pass.

## Pre-/post-observer

Pre-work observer challenged precise theorem assumptions, independent proofs and finite lab models, primary bodies/free logged-out sources, release checks and manual accessibility. Author did not self-approve. Independent [review on #418](https://github.com/alinademi/quantum-algos/issues/418#issuecomment-7442914677) and [review on #525](https://github.com/alinademi/quantum-algos/issues/525#issuecomment-7442914882): **FAIL** on actual final candidate. Observer verified code distance and extended proof steps, rejected missing deep proof/remaining gates. Final subsequent browser and scoped source reruns pass; the FAIL remains since mathematical and reference blockers persist.

## Next required work (not optional)

1. Independently prove the LPS spectral construction used by lifted products, or prove a valid alternative bounded-degree expanding family matching the exact PK hypotheses; reproduce the gross-code circuit-fault distance witness and check legal circuit fault model.
2. Reconstruct exact Clifford 2-design near-linear elementary circuit construction with clean ancilla/width/routing accounting; verify the exact advertised lower bound and all threshold claims, not merely a conditional recursion.
3. Finish all candidate claim-level primary-source metadata and proof ledger rows marked unresolved, complete the canonical global reference check without HTTP error or timeout, manual contrast and native AT.
4. Recheck corrections/CI on exact eligible candidate and obtain independent PASS; only then merge fixes, verify on current main, promote evidence and close issues. No approved lesson or batch at present.


## Owner-directed proof follow-up (2026-12-05)

Corrected candidate [c24869c](https://github.com/alinademi/quantum-algos/commit/c24869cab39b468f97d213cdd45313e10a835357), exact tree `579189f2c90f5677a875a005e3109e4a933e9242`. Updated source registry, precise Panteleev–Kalachev attribution, Quek system/physical width/routing qualifiers, and Dasu device capacity versus code data. This supplements rather than erases the earlier failed-review record.

- [Proof follow-up Q1b/Q1c/Q5a/Q8a/Q8b](batch-22-proof-followup.md): two explicit 10-fault gross-code witnesses, independent exact Clifford construction and Fano argument including auxiliaries and routing, LPS family and spectral implication from the precisely named arithmetic result (not an independent proof of that imported deep arithmetic estimate, under main #526), elementary estimator/entropy inequalities. Full universal threshold theorem is not asserted as a lesson-added construction.
- [Replay script](batch-22-witnesses.py) and [output](batch-22-witnesses.log): both ten-fault witnesses verified with exact binary propagation and explicit anticommuting normalizers. Observer independently reproduced the first and found the second.
- [Claim/source crosswalk](batch-22-claim-followup.md), [114-URL / 58-key manifest](batch-22-source-followup.json), [95 official metadata records](batch-22-metadata-followup.log), [re-fetch script](batch-22-verify-followup.py): all scoped GET statuses 200, all local body hashes verified; no metadata mismatch in 93 original and two new official records. Source body and theorem locations stated; not a repository-wide reference-check pass.
- [Exact candidate numerical log](batch-22-numeric-followup.log): 664 menu settings plus 10 Guess checks, exit 0. Exact tree npm test exit 0 (3273 pass, 0 fail). Final build/typecheck and global reference check pending at this snapshot; earlier run results above are historical. No main changes, no coverage promotion.
- Manual contrast/native AT deferred explicitly by owner for this follow-up. Prior automated browser results above are not asserted to be an exact-tree manual check. Independent observer passed the previously outstanding Q1b/Q1c/Q8a proof steps, conditional on the reported deep arithmetic input. Full independent final review and canonical global reference checker remain explicit gates; no self-approval or merge.

### Final exact-tree independent review and gates

See [observer follow-up and gate outputs](batch-22-review-followup.md): independent scientific proof/scoped source **PASS**, exact tests/build/typecheck pass, both full-network canonical checks exit 124 on the final revision (no completed output). Issue #418 and remediation #525 remain **blocked for release**. Author did not self-approve or merge. The deep arithmetic input is explicitly source-reported under #526; manual accessibility is owner-deferred.
