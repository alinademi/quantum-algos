# Batch 16 stop audit: entanglement-distillation (#60)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #482/#484; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 315:

| entanglement-distillation | Entanglement distillation | locc, distance-measures | - | Advanced | - | Turn many noisy Bell pairs into fewer good ones; a key part of quantum repeaters. | Bennett et al., PRL 76, 722 (1996); Deutsch et al., PRL 77, 2818 (1996) |

Needs: locc, distance-measures. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/entanglement-distillation.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-distillation.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-distillation.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P10](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,28 “fewer near-perfect Bell pairs”; “discard failures” | LOCC, conditional acceptance | PROVEN | P10 full Bell error transform |
| 2 | 22 “two identical Bell-diagonal pairs” | independent draws needed | FALSE | P1 #482 same Bell error duplicated => P=1, not 13/18 |
| 3 | 22,28 “pass ... 0.7222 ... fraction ... 0.7885” | iid F=.75,q=(1−F)/3 | PROVEN | P10 13/18,41/52 exact |
| 4 | 22,28 “twirl ... equal three error weights ... preserves F” | U⊗U* | PROVEN | P10 Clifford permutation |
| 5 | 28 “For F greater than 1/2, recurrence increases F towards 1” | strict only .5<F<1 | FALSE | P1 #482 F=1 fixed, exact factor sign |
| 6 | 28 “recurrence yield tends to 0 as target fidelity tends to 1” | fixed imperfect input .5<F<1 only | FALSE | P1 #482 F=1 already perfect, no rounds |
| 7 | 28 “E_D ... supremum ... fidelity→1”; “hashing ... ≥1−S(ρ)” | independent Bell-diagonal blocks | PROVEN | P10 random stabilizer syndrome proof |
| 8 | 28 “every entangled two-qubit state is distillable” | 2×2 NPT iff entangled | PROVEN | P10 filter witness and finite recurrence+hashing |
| 9 | 16,22,28 “quantum repeaters ... swapping ... rate depends ... losses, memory ...” | not actual repeater experiment | SOURCE-VERIFIED | protocol model, no numerical hardware claims |
| 10 | 28,32–35 “One ideal recurrence step ... not physical gates ...” | 6 settings | PROVEN | independent enumeration |
| 11 | 28 long inline set-builder overflows mobile | engineer 320/390 both schemes | FALSE | P2 #484 browser width 613 at 320; equivalent prose fixed |

## Sources and tests

Bennett et al. quant-ph/9511027 recurrence Eq7–8 p3, Deutsch et al. quant-ph/9604039 variant, Bennett et al. quant-ph/9604024 §3.2.3 and recurrence section; Horodecki quant-ph/9607009 pp1–3; Watrous §6.2.2 p353; Horodecki 2009 review §XII p41. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 6 settings, 36 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
