# Batch 16 stop audit: ea-capacity (#55)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #480; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 311:

| ea-capacity | Entanglement-assisted capacity | quantum-capacity, superdense | - | Advanced | - | Free shared entanglement raises classical capacity and gives a simple formula. | Bennett, Shor, Smolin, Thapliyal, IEEE TIT 48, 2637 (2002) |

Needs: quantum-capacity, superdense. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/ea-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/ea-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/ea-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P6](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2,16 “Free shared entanglement raises the classical rate” | not strict for all channels | FALSE | P2 #480 fully dephasing and constant equality; qualify can raise |
| 2 | 3,22,28–34 “C_E = max ... I(A:B)” | unlimited prior shared entanglement, no side channel | PROVEN | P6 type-class dense-code HSW + converse |
| 3 | 34 “concave ... additive”; “C≤C_E≤2 log₂d_in ... C_E=2Q_E” | tensor product, free entanglement | PROVEN | P6 conditional entropy, chain rule, dense coding and teleportation |
| 4 | 5–6,16,22,34–42 “Doubling is not a rule” / “fully dephasing ... gains nothing” | identity, erasure, depolarizing and dephasing | PROVEN | P6 formulas and equality |
| 5 | 16,22 “each call uses up fresh coins” | coding resource not all protocols | FALSE | P2 #480 optimal fully dephasing code consumes no ebit |
| 6 | 22,36–42 “eigenvalues (1−p,p/3,p/3,p/3)”; “C_E=2−h₂(p)−p log₂3” | Pauli error p total | PROVEN | P6 covariance/concavity; exact eigenvalues |
| 7 | 42 “C=1−h₂(2p/3)” and “ratio ... goes to 3” | King additivity; ratio undefined at p=.75 | PROVEN | P6 independent entropy proof, Taylor series |
| 8 | 42 “positive ... below about 0.1893” / “Q=0 ... p≥1/4”; exact Q unknown | not exact full capacity | PROVEN | P6 derivative root, symmetric clone, EB, exact superadditivity |
| 9 | 42 “exact Q is not known in general for 0<p<1/4” | current open status | SOURCE-VERIFIED | 2026 Nov 18 primary arXiv:2609.39747v2 intro; no new lower-bound certification assumed |
| 10 | 46–49 “capacity is a many-use limit: no code” | lab 24 settings | PROVEN | analytic 4 eigenvalues, 360 independent rows, no generic optimizer |

## Sources and tests

BSST 2002 arXiv:quant-ph/0106052v2 Theorem 1 (eq7) PDF p8, Table I p3; King quant-ph/0204172 Thms 1–3, §3.2, §4; Leditzky et al. arXiv:1705.04335 p2; DSS 1998 quant-ph/9706061. New primary preprints arXiv:2605.09138v2, 2608.15870v2, 2609.39747v2 introductory current status (not a claim of reproducing their record). Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 24 settings, 360 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
