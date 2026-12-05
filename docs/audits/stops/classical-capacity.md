# Batch 16 stop audit: classical-capacity (#52)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No mathematical defect; HOLD #485 historical original-body and shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 309:

| classical-capacity | Classical capacity (HSW) | holevo-bound, channels | - | Advanced | - | How many bits per use a noisy quantum channel can carry. | Holevo, IEEE TIT 44, 269 (1998); Schumacher and Westmoreland, PRA 56, 131 (1997) |

Needs: holevo-bound, channels. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/classical-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/classical-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/classical-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P4](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “maximum asymptotic reliable classical bit rate without shared entanglement” | memoryless CPTP, vanishing error | PROVEN | P4 HSW random cq code and Fano converse |
| 2 | 28–31 “optimized Holevo rate with product encoding and collective decoding”; regularized formula | block ensemble, χ* max | PROVEN | P4 typical projectors, square-root POVM and limit |
| 3 | 5–6,22,34 “joint encodings across uses may beat ... one-use” | nonadditivity quantum classical C | PROVEN | P4 existential random channel and flagged extension/direct sum |
| 4 | 3,28,34 “Holevo–Schumacher–Westmoreland ... Hastings (2009)” | historical attribution | SOURCE-VERIFIED | Holevo & Hastings bodies; SW original unavailable #485 |
| 5 | 22,34 “survival ... 3/4 bit ... C=1−e” | independent erasures, distinct flags | PROVEN | P4 pattern upper and orthogonal HSW lower |
| 6 | 38–41 “no coding experiment, finite-block error or generic capacity optimizer” | calculated exact model | PROVEN | 5 settings via entropy of flagged distributions |

## Sources and tests

Holevo arXiv:quant-ph/9611023 pp2–4 coding theorem; Watrous §8.1.2 PDF p484, Wilde §20.3 p564, Preskill §10.6.5 p52; Bennett DiVincenzo Smolin arXiv:quant-ph/9701015 erasure result; Hastings 0809.3972 Lemmas 1–5 pp4–10; Shor quant-ph/0305035 Theorem 1 p5. Schumacher–Westmoreland PRA 56 131 original title/abstract only; #485. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 40 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
