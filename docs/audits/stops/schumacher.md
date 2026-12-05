# Batch 16 stop audit: schumacher (#54)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 308:

| schumacher | Schumacher compression | von-neumann-entropy | - | Advanced | - | Quantum data compresses down to its von Neumann entropy in qubits. | Schumacher, PRA 51, 2738 (1995); N&C 12.2 |

Needs: von-neumann-entropy. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/schumacher.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/schumacher.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/schumacher.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P3](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,6,16,22,28 “approximately nS(ρ) qubits with average fidelity tending to one” | pure iid, rate >S, no free side channel | PROVEN | P3 typical projector achievability and Holevo converse |
| 2 | 5–6,22,28 “I/2 and S=1 ... one qubit per draw” | equiprobable orthogonal qubit | PROVEN | P3 lower bound |
| 3 | 22,28 “h₂(1/4)≈0.811 bits” | binary eigenvalues | PROVEN | P3 and numeric checks |
| 4 | 22,28 “Fidelity here is the average ... squared overlap” / “entanglement fidelity” | distinct criteria same asymptotic rate | PROVEN | P3 Kraus Jensen; dephasing Fsignal=1, Fe=.5 |
| 5 | 28 “source that always emits I/2 needs 0 qubits” | mixed source, ensemble reproduction rather than reference | PROVEN | prepare constant state |
| 6 | 22,28,32–35 “dimension is 92 out of 256”; “frequency window ... 0.15” | fixed frequency model | PROVEN | P3 independent bitstring enumeration; 182/256 at .5 needs 8 qubits |
| 7 | 28,32–35 “Probability mass is not the achieved fidelity” / “pure ... zero probability” | finite block, rank-one and failure cases | PROVEN | P3 distinction; all 15 settings |

## Sources and tests

Schumacher, Quantum coding, Phys Rev A 51 2738 (1995), public author-hosted scan pp1–6, coding theorem and fidelity; Koashi–Imoto arXiv:quant-ph/0103128 compression with classical information; Watrous §5.3.2 p297, Wilde §18.2 PDF p524. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 15 settings, 126 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
