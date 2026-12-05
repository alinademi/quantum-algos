# Batch 16: capacity and entanglement audit

December 4, 2026. Pinned main `67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c`, tree `768f08b413c0bea4e8569289043ba45c97e16932`. Parent #412. **Ready for independent review of the audit and repair candidates; not release-approved.** No merge, closure, PR or coverage fingerprint promotion.

Independent observer pre-work challenge: scrutinize resource assumptions, regularized versus single-use quantities, Bell conventions, endpoints, source bodies, and shared lab controls. GPT personally inspected the pinned files, derived the arguments, executed the independent oracles and browsers, and authored repair candidates. The observer did not perform repairs or certify this work. A separate reviewer must check this evidence and candidate branch heads.

## Stop disposition

Reports are on separate issue branches relative to the exact same pinned main; read each claim ledger, not merely this table.

| Stop (curriculum line) | Ticket and audit report | Finding / gates |
|---|---|---|
| Holevo bound (306) | [#50](https://github.com/alinademi/quantum-algos/blob/issue-50-holevo-bound/docs/audits/stops/holevo-bound.md) | No mathematical defect; shared gates |
| Random access codes (307) | [#51](https://github.com/alinademi/quantum-algos/blob/issue-51-random-access-codes/docs/audits/stops/random-access-codes.md) | FIX #478, resource restriction and success domain |
| Schumacher compression (308) | [#54](https://github.com/alinademi/quantum-algos/blob/issue-54-schumacher/docs/audits/stops/schumacher.md) | No mathematical defect; shared gates |
| Classical capacity (309) | [#52](https://github.com/alinademi/quantum-algos/blob/issue-52-classical-capacity/docs/audits/stops/classical-capacity.md) | No mathematical defect; historical original #485 not recovered |
| Quantum capacity (310) | [#53](https://github.com/alinademi/quantum-algos/blob/issue-53-quantum-capacity/docs/audits/stops/quantum-capacity.md) | No mathematical defect; shared gates |
| Entanglement-assisted capacity (311) | [#55](https://github.com/alinademi/quantum-algos/blob/issue-55-ea-capacity/docs/audits/stops/ea-capacity.md) | FIX #480, entanglement does not always increase capacity |
| Private capacity (312) | [#57](https://github.com/alinademi/quantum-algos/blob/issue-57-private-capacity/docs/audits/stops/private-capacity.md) | FIX #481 per optical mode; HOLD #486 independent CV/key representation; source registry #488 |
| Superactivation (313) | [#56](https://github.com/alinademi/quantum-algos/blob/issue-56-superactivation/docs/audits/stops/superactivation.md) | FIX #479 classical stochastic distinction, #483 missing purification support |
| Entanglement measures (314) | [#58](https://github.com/alinademi/quantum-algos/blob/issue-58-entanglement-measures/docs/audits/stops/entanglement-measures.md) | FIX #393 LOCC on average; #477 explicit Bell-mixture family |
| Entanglement distillation (315) | [#60](https://github.com/alinademi/quantum-algos/blob/issue-60-entanglement-distillation/docs/audits/stops/entanglement-distillation.md) | FIX #482 independent pairs and F=1 exception; #484 mobile overflow |

## Reproducible scientific evidence

[Independent proofs P1–P10](batch-16-proofs.md) include Holevo, RAC resource counterexamples, typical compression, HSW/nonadditivity, quantum capacity, exact depolarizing entropy argument, private capacity, exact superactivation PPT spectrum, LOCC monotonicity and recurrence. No mere numerical proof of exact inequalities. The independently reconstructed five-use cat code at p=.19 has coherent information >0 even with optimized single-use coherent information 0; exact rational log remainder bounds. Full independent matrix reconstruction of the superactivation example confirms 0.0106699578249 qubits/use and the source sign discrepancy; do not use the incorrect sign pattern.

- [Finite-menu check](batch-16-check.mjs): 103 settings, 989 row checks, every Guess key; invalid, missing, extra settings rejected. [Pinned](evidence/batch-16/independent.log) and [candidate](evidence/batch-16/independent-candidate.log).
- [Matrix oracle](batch-16-superactivation.py), [exact algebra/rational bounds](batch-16-exact.py), [matrix output](evidence/batch-16/superactivation.json), [exact output](evidence/batch-16/exact.log).
- [Browser script](batch-16-browser.mjs), [baseline](evidence/batch-16/browser.log), [combined repair candidate](evidence/batch-16/candidate-browser.log), [overflow diagnosis](batch-16-overflow-diagnose.mjs), [baseline diagnosis](evidence/batch-16/overflow-before.log).
- [Test/build/type-check and isolated browser summary](evidence/batch-16/checks.txt). Pinned: 3269/3269 tests, 345 pages, 803 checked files, 0 errors/warnings. Combined with all nine lesson/lab repairs: 3271/3271 tests, 345 pages, 806 checked files, 0 errors/warnings. 80 browser visits across 4 viewport widths × 2 color schemes × 10 stops, 240 reading-level renders, 103 settings, zero console errors, automated axe violations and overflow after repairs. Baseline four engineer distillation overflows (320/390 light/dark). Isolated #482 passes the full test/build/type checks but retains those four pre-existing failures; #484 removes them; the joint candidate passes. Other eight branches also pass their affected page checks. Source-only #488 is not included in the combined application runs, and has no lesson code change.
- [Contrast script](batch-16-contrast.mjs) and [summary](evidence/batch-16/contrast-summary.txt). Complex paint backgrounds and native assistive technology not certified; no full WCAG claim.

## Repairs and remaining gates

All repairs are independently separable by issue branch from pinned main. #393 (LOCC), #477 (Bell mixture), #478 (RAC), #479 (classical additivity), #480 (EA help), #481 (optical mode), #482 (recurrence), #483 (purification), #484 (overflow), #488 (source). Individual issue branches include precise correction, PRODUCT changes where relevant, and the repair-specific proof/evidence note. Combined candidate tested locally; not a combined patch on this audit branch. Where two repairs edit the same lesson, the independent reviewer should apply both hunks and repeat checks; no branch assumes another merged.

- #7 / #9: canonical full-registry reference checker timed out (124); scoped link results [here](evidence/batch-16/reader-link-results.txt): 55/56 HTTP 200. Holevo 1973 original Russian text read through publisher web route despite local 403. Original Cai, Winter and Yeung 2004 [Russian PDF §5, theorem 3, Eqs. (24)–(25), p15](https://www.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt#page=15) and theorem 4 PDF p17 checked in publisher web retrieval, source metadata correction #488. #485 still blocked on Schumacher–Westmoreland 1997 original full body; HSW theorem independently proved/TQI source read. No claim of whole-registry pass.
- #486: independent continuous-variable repeaterless-key converse including energy/asymptotic control, and rigorous coherent private-state representation not completed; P7 reports independent achievement, conditional finite-dimensional bounds, original theorem evidence and exact scope.
- #487: native screen-reader/actual audio unavailable in this environment. #350: complex common-navigation contrast unresolved. Keyboard, semantic MathML and automated axe are verified separately.

Reviewers: inspect exact pinned reports and source-specific proof gaps, apply linked repair branches as needed, reproduce the parent scripts, and check the outstanding gates before any PASS or promotion. Do not close or merge on the basis of this handoff alone.
