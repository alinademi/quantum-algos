# Batch 16 stop audit: quantum-capacity (#53)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 310:

| quantum-capacity | Quantum capacity | entropy-family, channels | - | Advanced | - | How many qubits per use survive a channel, given by coherent information (LSD theorem). | Lloyd, PRA 55, 1613 (1997); Devetak, IEEE TIT 51, 44 (2005); Wilde ch. 24 |

Needs: entropy-family, channels. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/quantum-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/quantum-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/quantum-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P5](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “highest asymptotic rate ... without assistance” | memoryless, preserve reference | PROVEN | P5 decoupling direct, data-processing converse |
| 2 | 28–31 “S(output)−S(environment)=−S(R\|B)” | Stinespring pure RBE | PROVEN | purity complementary entropy |
| 3 | 34–37 “Q(N)=lim ... max coherent information” | regularization, no assistance | PROVEN | P5 product superadditivity and coding |
| 4 | 5–6,16,22,40 “block codes ... beat the one-use value” | DSS superadditivity | PROVEN | P6 5-use repetition code, rational positive I_c and optimized max-one-shot zero |
| 5 | 22,40 “Q=max(0,1−2e)” | qubit erasure, degradable range e≤.5 | PROVEN | P5 degrading maps, additivity and antidegradable zero |
| 6 | 22,40,44–47 “negative coherent information ... not negative capacity” | pure input zero, mixed at .25 gives .5 | PROVEN | P5 20 settings, exact entropy spectra |

## Sources and tests

Lloyd 1997 arXiv:quant-ph/9604015, original capacity derivation; Devetak arXiv:quant-ph/0304127v6 Theorem 5 pp11–15; Watrous §8.2.2 PDF p529, Wilde §24.3 p661; Devetak–Shor quant-ph/0311131 degradable p13; BDS erasure quant-ph/9701015; DSS quant-ph/9706061 §cat codes, Table I, PDF p25. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 20 settings, 140 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
