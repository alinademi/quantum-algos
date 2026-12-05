# Batch 16 stop audit: superactivation (#56)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #479/#483; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 313:

| superactivation | Superadditivity and superactivation | quantum-capacity, private-capacity | - | Advanced | - | Two channels with zero quantum capacity can carry qubits together; capacities do not simply add. | Smith and Yard, Science 321, 1812 (2008); Hastings, Nat. Phys. 5, 255 (2009) |

Needs: quantum-capacity, private-capacity. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/superactivation.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/superactivation.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/superactivation.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P8](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,32 “two channels ... zero ... together positive” | unassisted product channel | PROVEN | P8 joint input and positive I_c |
| 2 | 22 “For ordinary channels capacities add” | only independent classical stochastic channels | FALSE | P2 #479 classical capacity of quantum channels violates; P4 proof |
| 3 | 24,34 “symmetric ... Q=0”; “Choi ... PPT ... even across multiple uses” | complete copositivity | PROVEN | P8 exact PSD, PPT fidelity bound and symmetry |
| 4 | 34–37 “pure ensemble purification on XAC”; half private info theorem | orthogonal C supports essential | FALSE | P1 #483 counterexample N=id, same C, 1 vs .5 |
| 5 | 34 “Q_A(N)=Q(N⊗A)” with “unbounded dimension” | supremum finite symmetric helpers | FALSE | P1 #483 clarify exact quantified definition; P8 block construction |
| 6 | 6,26,40 “0.0107” / “not ... capacity of the pair” | one use special input | PROVEN | P8 exact closed form and NumPy oracle |
| 7 | 42 “minus sign ... plus ... not PPT ... I(X;E)≈0.165” | primary Eq15 & supplement | PROVEN | P8 sympy exact minus PPT and independent printed sign numerical test |
| 8 | 44 “Q is not convex ... Q^(1) ... far below Q” | flagged channel | PROVEN | P8 symmetric input mixture and controlled channel tensor scaling |
| 9 | 3,46 “Hastings ... minimum output entropy ... Holevo capacity ... not additive” | existential random-unitary construction | PROVEN | P4 Gaussian/density/concentration proof and Shor extension |
| 10 | 40,44 “capacity ... unknown”; “complete characterization ... not known” | as of date, no optimum claimed | SOURCE-VERIFIED | Smith Yard discussion and current open Q literature; no capacity formula asserted |
| 11 | 52–55 “one-use lower bound ... [not] capacity of pair” | 3 settings, 30 Kraus ops | PROVEN | independent Stinespring and exact spectrum scripts |

## Sources and tests

Smith & Yard arXiv:0807.4935v2 main result pp3–7; supplement PDF pp16–20 theorem, p17 orthogonal supports, p18 six operators; Horodecki et al. quant-ph/0506203 Eq15 PDF p3; Smith Smolin Winter quant-ph/0607039 symmetric-helper capacity; Hastings 0809.3972 Lemmas 1–5; Shor quant-ph/0305035 Thm1. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 3 settings, 36 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
