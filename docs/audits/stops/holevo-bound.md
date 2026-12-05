# Batch 16 stop audit: holevo-bound (#50)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD on shared release/access gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 306:

| holevo-bound | Holevo bound | von-neumann-entropy, povm | - | Advanced | - | Without pre-shared entanglement, n qubits carry at most n classical bits, even though a state needs many numbers to describe. Superdense coding gets 2 bits per qubit only by using entanglement shared in advance. | Holevo, Probl. Peredachi Inf. 9, 3 (1973); N&C 12.1 |

Needs: von-neumann-entropy, povm. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/holevo-bound.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/holevo-bound.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/holevo-bound.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P1](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,28–34 “limits accessible classical information ... at most log₂d bits” | cq ensemble, finite d, measurement DPI | PROVEN | P1 cq entropy + DPI; independent resources only |
| 2 | 3,6,16,22,34 “Without preshared entanglement ... n qubits to n bits”; “2n is also the maximum” | dimension bound, prior entanglement independent of X | PROVEN | P1 conditional entropy ±log d upper; dense coding lower |
| 3 | 22,34 “about 0.6009 bits ... 0.8536 ... 0.3991 bits” | equal-prior pair | PROVEN | P1 spectrum and symmetric Helstrom conditional channel |
| 4 | 28–34 “Accessible information is the maximum ... at most χ, not necessarily equal” | POVM optimum | PROVEN | P1; strict for noncommuting positive-weight ensembles |
| 5 | 34 “If the ρₓ commute ... equality holds only when they commute” | all p_x>0, finite dim | PROVEN | P1 recovery/no-broadcasting with prior proof |
| 6 | 34,38–41 “not a generic POVM optimization” | one state pair, specified Helstrom | PROVEN | 5 settings and endpoints; no shots |

## Sources and tests

Holevo 1973, original Russian body PDF pp1–9, theorem section 3; [reader page](https://www.mathnet.ru/eng/ppi/v9/i3/p3) web opened through primary publisher Full-text PDF; command-line GET 403, public web route supplied actual Russian body. Watrous TQI Theorem 5.49, PDF p307; Ruskai 2002 arXiv:quant-ph/0205064v2 §7.2 p18; Wilde arXiv:1106.1445v8 §6.3. Prior no-broadcast/equality proof in batch15 audit. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 30 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
