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


