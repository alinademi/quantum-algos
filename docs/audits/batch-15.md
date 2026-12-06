# Batch 15 scientific audit (quantum information, part 1 of 2) #411

Audit date 2026-12-04; pinned main 0c3830f1f6071d7ce98d86317d57f4be246f0bbd (tree db1d8cff833d2b19048748d30fae9027a1a57ef7), curriculum lines 296–305. Read AGENTS.md, PRODUCT.md, relevant issue bodies and pinned material, all lesson/sim/test code and shared controls, earlier broad audit and seams-information.md. Separate observer pre-work challenge: GPT sub-agent batch15_observer challenged singular Chernoff endpoints, both directions broadcasting and SSA equality, Shannon coding 28 menus, precision, smoothing and quantum memory, flip e>1/2, model-specific T2 and Bell conjugate basis. Author performed the derivations, numerical checks and fixes, no delegation of implementation. Independent final review is pending; do not certify, close, create PR, merge or update coverage.json.

## Stop reports (pinned immutable commits)
| Issue | Stop | Claim ledger, independent proofs and source evidence | Finding / disposition |
|---|---|---|---|
| [#39](https://github.com/alinademi/quantum-algos/issues/39) | no-go-theorems | [Pinned report](https://github.com/alinademi/quantum-algos/blob/c72109314dae6fb5f88301ea31aa01a1a866079f/docs/audits/stops/no-go-theorems.md) | Science supported; manual/source gates |
| [#42](https://github.com/alinademi/quantum-algos/issues/42) | hypothesis-testing | [Pinned report](https://github.com/alinademi/quantum-algos/blob/3ec438e60a656ad3661c2c94f6cfcc76736dcc22/docs/audits/stops/hypothesis-testing.md) | #469 endpoint convention/assumptions; #476 original |
| [#43](https://github.com/alinademi/quantum-algos/issues/43) | shannon-entropy | [Pinned report](https://github.com/alinademi/quantum-algos/blob/63d8f491cb62d27a219294c03894eaf28a1dc05c/docs/audits/stops/shannon-entropy.md) | Science supported; manual/source gates |
| [#41](https://github.com/alinademi/quantum-algos/issues/41) | von-neumann-entropy | [Pinned report](https://github.com/alinademi/quantum-algos/blob/3ee892be10c29414c2919e1749949650f8ad021f/docs/audits/stops/von-neumann-entropy.md) | #470 precision readout |
| [#46](https://github.com/alinademi/quantum-algos/issues/46) | entropy-family | [Pinned report](https://github.com/alinademi/quantum-algos/blob/f12c42155f5cff2fc374d0dbf492499a16eae570/docs/audits/stops/entropy-family.md) | Science supported; manual/source gates |
| [#45](https://github.com/alinademi/quantum-algos/issues/45) | strong-subadditivity | [Pinned report](https://github.com/alinademi/quantum-algos/blob/54c0d66b3a732f12768e2428872418551d62eb9d/docs/audits/stops/strong-subadditivity.md) | #472 source and wording; #476 original |
| [#44](https://github.com/alinademi/quantum-algos/issues/44) | data-processing | [Pinned report](https://github.com/alinademi/quantum-algos/blob/5b9ea823e354b9550477152d63584c0ae78127a5/docs/audits/stops/data-processing.md) | #472 source and wording; #476 original |
| [#49](https://github.com/alinademi/quantum-algos/issues/49) | one-shot-entropies | [Pinned report](https://github.com/alinademi/quantum-algos/blob/b0fc06c8fbea254882c2ab605b689e7d9bf90c03/docs/audits/stops/one-shot-entropies.md) | #471 320px; #473 wording; #474 independent compression proof |
| [#48](https://github.com/alinademi/quantum-algos/issues/48) | entropic-uncertainty | [Pinned report](https://github.com/alinademi/quantum-algos/blob/c96f1d6ab5c6a424de309c975dee7d1b2b6bafbf/docs/audits/stops/entropic-uncertainty.md) | #474 finite-key proof; manual/source gates |
| [#47](https://github.com/alinademi/quantum-algos/issues/47) | open-systems | [Pinned report](https://github.com/alinademi/quantum-algos/blob/0ff311f4d94da64d66fbe874a857f71ec980e0a6/docs/audits/stops/open-systems.md) | #394 fixed-rate T2 scope; #476 original |

## Surgical repairs and proof follow-up
| Issue | Work | Commit |
|---|---|---|
| [#469](https://github.com/alinademi/quantum-algos/issues/469) | chernoff-support | [c4bf97c012](https://github.com/alinademi/quantum-algos/commit/c4bf97c012c5edbbec80652398a429cc46beb849) |
| [#470](https://github.com/alinademi/quantum-algos/issues/470) | entropy-precision | [24cb29102c](https://github.com/alinademi/quantum-algos/commit/24cb29102cb848b6f73752110a0e014b7d73757d) |
| [#472](https://github.com/alinademi/quantum-algos/issues/472) | dpi-reader-source | [1ef4c552ce](https://github.com/alinademi/quantum-algos/commit/1ef4c552ce1d0a892a96279824ca55d2784a3a69) |
| [#473](https://github.com/alinademi/quantum-algos/issues/473) | one-shot-wording | [7d00f520ee](https://github.com/alinademi/quantum-algos/commit/7d00f520eec961d1c0f20ecbd20b223493e2e00a) |
| [#471](https://github.com/alinademi/quantum-algos/issues/471) | one-shot-overflow | [ba500ba78b](https://github.com/alinademi/quantum-algos/commit/ba500ba78b5a70ca633e088c03d240589dc10cfb) |
| [#394](https://github.com/alinademi/quantum-algos/issues/394) | t2-bound | [da0d0acefa](https://github.com/alinademi/quantum-algos/commit/da0d0acefaa2d75e29475ae49ac774fe948c6563) |
| [#474](https://github.com/alinademi/quantum-algos/issues/474) | one-shot-compression-proof | [9b50e0503a](https://github.com/alinademi/quantum-algos/commit/9b50e0503a28dcef26b8e91f891366214abd5493) |

Six confirmed repair tasks (one preexisting #394 reused, five new). Two P2 science/model issues, one P2 reader-link issue and one P2 mobile overflow; two P3 precision/wording issues. No P1 finding asserted. #474 is additional proof follow-up, not a science defect. All repairs on separate branches from pinned main, all changes checked together locally. Each branch contains only its change and PRODUCT.md/evidence. #471 and #473 amend adjacent one-shot prose; integrate carefully and rerun changed candidate after independent review. Both registry changes have combined structural evidence; no separate green branch CI claimed. Exact remote blob identity verified before review. Preserved original findings, no main changes.

## Reproducible actual checks

| Gate | Pinned baseline | Combined repair candidate |
|---|---|---|
| npm test | 3268/3268 | 3269/3269 |
| npm run build (Astro) | 345 pages | 345 pages |
| npx astro check | 801 files; 0 errors/warnings, 181 hints | 804 files; 0 errors/warnings, 183 hints (audit scripts) |
| Independent finite menus | 125 settings across 10 stops; 115 invalid inputs; 10 Guess answers | Same, all passed |
| Browser Chromium 158.0.8127.0 + axe-core 4.14.1 | 80 visits, 238/240 levels due to one-shot engineer overflow 320px both themes; 125 settings; 0 console errors/axe violations; 2 layout failures | 80 visits, 240/240 levels, 125 settings, 0 automated violations, layout problems or console errors |
| Keyboard scroll | One-shot inline generalized fidelity overflows (340 vs 320) | At 320px both themes, actual keyboard ArrowRight scrolls focused labeled equation, page width 320 |
| Precision regression | New test intentionally failed against old row | 3/3 focused green |
| Reference structural checks (no network) | 908 sources, 1693 lesson links, 0 structural problems | 909 sources, 1691 lesson links, 0 structural problems |
| Scoped external link checks | 39 distinct links, 38 HTTP200, 1 Uhlmann HTTP503 | Removed inaccessible links and registry URL, preserved DOI and historic gap; exact Watrous alternatives verified; new 1008.0452 metadata from canonical single-source check |
| Full online registry | timeout after 240s, code124, no pass | #7 remains |
| Coverage guard | tracking inventory unchanged | 340 built, 240 historical/100 queued/0 reviewed; 14 guard mutation tests OK |
| Manual/native accessibility | axe incomplete contrast, no native screen reader | same; #475 |

Baseline/candidate outputs in batch-15-evidence/. From repo root, with installed project dependencies: `node --experimental-strip-types docs/audits/batch-15-check.mjs`; `npm run build`; `QCE_BROWSER_EXECUTABLE=/path/to/chromium node docs/audits/batch-15-browser.mjs`; `QCE_BROWSER_EXECUTABLE=/path/to/chromium node docs/audits/batch-15-access-check.mjs`. Baseline run only 238 depths because assertion aborted each failed visit after student; candidate 240. Browser checks actual MathML, keyboard Guess wrong/right, all choices and reset, model rows, target size, reduced motion and no document overflow. Automated tool cannot certify real speech or all contrast (MathML symbols marked non-text). Full run not a universal accessibility proof. No experimental hardware claims or new dependencies.

## Outstanding actual gates
- [#7](https://github.com/alinademi/quantum-algos/issues/7) uninterrupted canonical online reference command: timeout, not a pass. [#9](https://github.com/alinademi/quantum-algos/issues/9) full reader link replay; scoped 39 checked only.
- [#475](https://github.com/alinademi/quantum-algos/issues/475) native AT and manual contrast: Orca/Xvfb unavailable. Keyboard and math layout verified but not native speech.
- [#476](https://github.com/alinademi/quantum-algos/issues/476) historical access: 1977 Uhlmann original cached §4 Prop14 and §5 Props17–18 Eq62; reader HTTP503. 1976 Lindblad original cached Thms2–3 pp127–128; GKS only reproduced first page, Hiai–Petz 1991, Lindblad 1975, exact original Lieb–Ruskai journal article remain original-body gates. Accessible later primary/authoritative theorem bodies and independent proofs establish the scientific results, not original-reader access. Downloaded 29 of 30 original source requests plus Renes–Renner 1008.0452v3; individual body sections and versions in reports. No false body/access PASS.
- Review all ten ledgers, six repairs and #474; actual branch CI and integrated tests, resolve any challenged proof, source or defect. Coverage stays queued until independent review. All lessons release HOLD, audit work ready for review, no self-approval.

## Re-verification under #519 and #526 (Claude, 2026-12-06)

Candidate: `main` at `146b19a`, merged into this branch. The ten stop follow-ups were written on `main` at `c93452b`; no batch 15 lesson, simulator or test has changed since (later merges changed six batch 14 lessons in #530, audit records and audit scripts only). The ledgers above stay as history; each stop report has a dated follow-up.

| Issue | Stop | Follow-up | Repairs merged | Verdict |
|---|---|---|---|---|
| #39 | no-go-theorems | [follow-up](stops/no-go-theorems.md) (branch commit `74c90cf`) | none | PASS, subject to the observer |
| #42 | hypothesis-testing | [follow-up](stops/hypothesis-testing.md) (branch commit `113a596`) | #469 | PASS, subject to the observer |
| #43 | shannon-entropy | [follow-up](stops/shannon-entropy.md) (branch commit `796bc81`) | none | PASS, subject to the observer |
| #41 | von-neumann-entropy | [follow-up](stops/von-neumann-entropy.md) (branch commit `8d6990f`) | #470 | PASS, subject to the observer |
| #46 | entropy-family | [follow-up](stops/entropy-family.md) (branch commit `2abd377`) | none | PASS, subject to the observer |
| #45 | strong-subadditivity | [follow-up](stops/strong-subadditivity.md) (branch commit `3dd2a6a`) | #472 | PASS, subject to the observer |
| #44 | data-processing | [follow-up](stops/data-processing.md) (branch commit `d6111db`) | #472 | PASS, subject to the observer |
| #49 | one-shot-entropies | [follow-up](stops/one-shot-entropies.md) (branch commit `3af3540`) | #471, #473 | PASS, subject to the observer |
| #48 | entropic-uncertainty | [follow-up](stops/entropic-uncertainty.md) (branch commit `fe6fd29`) | none | PASS, subject to the observer |
| #47 | open-systems | [follow-up](stops/open-systems.md) (branch commit `6e1247e`) | #394 | PASS, subject to the observer |

**Repairs and follow-ups merged:** #469 (Chernoff endpoints), #470 (von Neumann readout), #471 (one-shot display equation), #472 (Uhlmann reader links removed), #473 (compression bound sourced to Renes and Renner 2012, Theorem 1), #394 (T2 ≤ 2T1 scope), #474 ([one-shot proof follow-up](batch-15-one-shot-proof.md), supporting the reported bound), #476 ([historical originals](batch-15-historical.md): each credit backed by a primary source read here; originals recorded as gaps with legal routes).

**Sources:** [batch 15 source manifest](batch-15-sources.md): 28 references fetched logged out with HTTP 200, with version, SHA-256, license and locations; none may be committed. Full `--links` replay: [#523 record](reference-links-523.md); after #472 no batch 15 lesson uses any of its 5 environment-blocked links. Issues #7 and #9 stay open for the rest of the registry; for batch 15 their purpose is met by the manifest and the #523 replay.

**Gates on this branch (`main` at `146b19a` merged):**

| Gate | Result |
|---|---|
| npm test | 3277 pass, 0 fail |
| Build | 345 pages |
| Type-check (CI) | CI `check` job on the branch head |
| Offline reference check | 912 sources, 1693 lesson links, 0 problems |
| Full `--links` replay | recorded under #523; after #472 no batch 15 lesson uses its 5 environment-blocked links; all 28 batch 15 bodies fetched with HTTP 200 ([manifest](batch-15-sources.md)) |
| Independent checks (`batch-15-check.mjs`) | 125 lab settings, 115 invalid inputs, 10 Guess keys: all pass ([output](batch-15-evidence/independent-results-final.txt)) |
| Browser (`batch-15-browser.mjs`, Chromium 158.0.8127.88, axe 4.14.1) | 80 visits, 240 depth levels, 440 controls, 125 setting combinations: 0 axe violations, 0 console errors, 0 problems ([results](batch-15-evidence/browser-final.jsonl)) |
| Keyboard scroll and contrast (`batch-15-access-check.mjs`) | one-shot-entropies at 320 px, light and dark: the generalized-fidelity equation scrolls with ArrowRight, page width 320, 0 contrast violations ([output](batch-15-evidence/access-final.txt)) |
| Native screen reader and manual WCAG (#475, observer PASS) | [record](batch-15-accessibility.md): Orca 48.9 native run 0 problems on all ten; manual checks 80 visits, 0 problems, including 36 equation keyboard-scroll checks |

**Stale preview servers.** Astro 7.4 runs `astro preview` in the background, detached, when it detects an AI agent. The audit scripts killed only the process they spawned, so old servers kept running and could answer a later run. Some earlier runs read such an old server; they were withdrawn (see #410 and the [#475 record](batch-15-accessibility.md)). #540 fixed the batch 13 and 14 scripts, and this branch fixes the batch 15 ones, with `--ignore-lock` (a foreground server, as `scripts/browser.test.mjs` already did). The independent, browser and keyboard checks above were rerun after the fix on a fresh build, with no other preview running; each run's server was this branch's build, and none was left running after.

## Closure (Claude, 2026-12-06)

Candidate: `main` at `eefefc7`, merged into this branch (`1d598a8`). Since `146b19a` the only lesson change is #541: three lines of wording and notation. Everything else is audit records, the registry and the audit scripts. The table above stays as history. Every stop then had an observer review (Fable sub-agent); this is the outcome.

| Issue | Stop | Merged | Changes after the first observer review |
|---|---|---|---|
| #39 | no-go-theorems | `bbc9efc` | First verdict FAIL: kid level (line 16) gave no reason entanglement cannot send messages (P2), plus jargon (P3). Fixed by #541 `3b390cd`; dated follow-up in the stop report. PASS. |
| #42 | hypothesis-testing | `80d5c31` | P3 at line 16 fixed by #541 `42baaaf`; follow-up. PASS. |
| #43 | shannon-entropy | `5f878bd` | none. PASS. |
| #41 | von-neumann-entropy | `5a4522f` | Manifest page for Wilde §11.1 corrected to p. 320. PASS. |
| #46 | entropy-family | `eefefc7` | State-merging row moved to the #526 reported-theorem rule; ledger completed (source quote and place, why the exception applies, model kept); quant-ph/0512247v1 added as horodecki-2006-merging. PASS. |
| #45 | strong-subadditivity | `4ff87e4` | none. PASS. |
| #44 | data-processing | `6fa46b0` | hayden-2004-ssa-equality added to the report's Sources. PASS. |
| #49 | one-shot-entropies | `c33ce84` | Tomamichel §6.2 page corrected to p. 97 in the registry and manifest. PASS. |
| #48 | entropic-uncertainty | `cde6fad` | P3 at line 28 (S, not H, for conditional von Neumann entropy) fixed by #541 `e1f909f`; follow-up. PASS. |
| #47 | open-systems | `925cfa5` | none. PASS. |

**Sources:** the [manifest](batch-15-sources.md) now has 29 references (horodecki-2006-merging added for #46).

**Gates on `1d598a8`** (the commit that adds this note changes only `docs/audits`):

| Gate | Result |
|---|---|
| npm test | 3277 pass, 0 fail |
| Build | 345 pages |
| Type-check (CI) | CI `check` job on the branch head |
| Offline reference check | 913 sources, 1693 lesson links, 0 problems |
| Independent checks | 125 lab settings, 115 invalid inputs, 10 Guess keys: all pass ([output](batch-15-evidence/independent-results-closure.txt)) |
| Browser (Chromium 158.0.8127.88, axe 4.14.1) | 80 visits, 240 depth levels, 440 controls, 125 setting combinations: 0 axe violations, 0 console errors, 0 problems ([results](batch-15-evidence/browser-closure.jsonl)) |
| Keyboard scroll and contrast | one-shot-entropies at 320 px, light and dark: equation scrolls, page width 320, 0 contrast violations ([output](batch-15-evidence/access-closure.txt)) |
| Native screen reader and manual WCAG | #475 (observer PASS) for all ten. The three lessons #541 changed were run again on `42baaaf`, whose lesson files match `eefefc7`: Orca 48.9 heard 280/280 words and 20/20 formulas; 6 unnamed stops, the same link and toggle cases #475 records; manual checks 24 visits, 0 problems ([native](batch-15-541-native-results.jsonl), [manual](batch-15-541-manual-results.jsonl), [browser](batch-15-evidence/browser-541.jsonl)) |

**Server wait.** A cold `astro preview` took over 10 s to start once, and the first four browser jobs found the port closed. `6d85f22` makes the batch 15 browser and keyboard scripts wait up to 60 s, and stop with an error if the server never answers. All runs above use it, and no preview server was left running after any of them.
