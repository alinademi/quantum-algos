# Batch 16 stop audit: entanglement-measures (#58)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #393/#477; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 314:

| entanglement-measures | Entanglement measures | schmidt, von-neumann-entropy, separability | - | Advanced | - | Ways to put a number on entanglement: entropy of entanglement, concurrence, negativity, distillable, squashed. | Wootters, PRL 80, 2245 (1998); Vidal and Werner, PRA 65, 032314 (2002); Plenio and Virmani, QIC 7, 1 (2007) |

Needs: schmidt, von-neumann-entropy, separability. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/entanglement-measures.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-measures.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/entanglement-measures.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P9](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,30,43 “do not increase under ... LOCC” | strong vs deterministic | FALSE | P2 #393 .2 probability filtering Bell success increases E,C,N; engineer deterministic already correct |
| 2 | 3,6,18,22,28,46,49 “Entropy ... pure ... uncertainty in one part”; I/4 not entangled | pure bipartite only | PROVEN | P9 Schmidt and product mixture |
| 3 | 3,18,22,32,37,51–57 “Concurrence ... 0 to 1”, spin-flipped spectrum, “C²” | two qubit | PROVEN | P9 convex roof, Takagi, phases and equal concurrence |
| 4 | 3,18,22,33,37,59–66 “Negativity ... negative eigenvalues”; 2×2,2×3 PPT iff separable | partial transposition one subsystem | PROVEN | P9 positivity trace norm, prior batch05 A9/A10 |
| 5 | 3,20,22,34,37,68 “Distillable ... best long-run yield ...”; all 2-qubit entangled positive | iid LOCC fidelity tending 1 | PROVEN | P9/P10 filtering, recurrence hashing |
| 6 | 3,20,22,35,37,70–82 “half ... conditional ... extensions ... upper-bounds ...” | quantum extensions inf, SSA | PROVEN | P9 monotone, pure, product additivity, continuity and bound |
| 7 | 37; sim:29,53 “Bell fraction of 1/2 ... C=1/4 ...” | x is mixture coefficient, not overlap | FALSE | P1 #477 F=(1+3x)/4; x=.5 means F=.625 |
| 8 | 57,82,84 “E_D≤E_sq≤E_F”; equality pure; family separable x≤1/3 | finite dimension, specific Bell family | PROVEN | P9/P10 derivations and explicit separable mixture |
| 9 | 84,88–91 “lab ... exact values for pure or separable ... positivity” | 12 settings, no unknown rate computation | PROVEN | independent spectra and rows |

## Sources and tests

Wootters quant-ph/9709029 Eqs9–10 pp4–7; Vidal Werner quant-ph/0102117 Eq1 and monotonicity pp1–4; Christandl Winter quant-ph/0308088 Propositions 3,5,10 pp2–5; Horodecki quant-ph/9607009 filtering; Plenio Virmani quant-ph/0504163v3 mixed measures; prior batch05 A9/A10 PPT and LOCC proofs. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 12 settings, 120 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
