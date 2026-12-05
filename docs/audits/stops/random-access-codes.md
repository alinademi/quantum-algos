# Batch 16 stop audit: random-access-codes (#51)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX: #478, reviewed branch pending.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 307:

| random-access-codes | Quantum random access codes | holevo-bound | - | Advanced | - | Pack several bits into one qubit so any one can be read with good odds, and the Nayak limit. | Ambainis, Nayak, Ta-Shma, Vazirani, STOC 1999; Nayak, FOCS 1999 |

Needs: holevo-bound. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/random-access-codes.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/random-access-codes.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/random-access-codes.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P2](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,31–34 “2-to-1 code achieves cos²(π/8)≈0.854” | uniform a,b, Bloch sign encoding | PROVEN | P2 pure state and Born rule |
| 2 | 3,16,22,34; sim:9,15,16 “classical one-bit average bound of 3/4” | unassisted uniform only | FALSE | P1 #478 CHSH with entanglement + cbit beats .75; student line22 initially scoped; other levels and lab not |
| 3 | 6,22,34 “Nayak’s bound needs at least (1−h₂(p))n qubits” | uniform independent bits, success at least p≥.5, no entanglement | FALSE | P1 #478 m=0,p=0 counterexample, correct student lower bound domain, fix myth/engineer plus resource scope |
| 4 | 6,22,34 “3 bits at p≈0.789” and “against 3/4” | cube encoding; unassisted classical comparison | PROVEN | P2 signed Bloch and Hamming calculation |
| 5 | 6,22,34 “no 4-bit code beats p=1/2 for every input and every index ... no randomness” | strict worst case, one qubit, no shared quantum resource | FALSE | P1 #478 specify both resources absent; proof 15 sign regions, not shared randomness case |
| 6 | 6,22,34 “With shared randomness ... p>1/2 exist for every n” | random common index | PROVEN | P2 1/2+1/(2n) construction |
| 7 | 38–41 “One fixed quantum code and one classical encoding” | laboratory ideal outcomes | PROVEN | 8 settings, correct predictions, repair label unassisted |

## Sources and tests

Ambainis et al. 1999 arXiv:quant-ph/9804043 sections on quantum random access encoding; Nayak arXiv:quant-ph/9904093v3 Theorem 2.3, PDF pp2,6; Hayashi et al. arXiv:quant-ph/0604061 Theorem, pp4–6 (planes); Ambainis et al. arXiv:0810.2937 shared randomness construction pp4–8; de Wolf lecture §15.2. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 8 settings, 56 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
