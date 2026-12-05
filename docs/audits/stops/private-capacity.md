# Batch 16 stop audit: private-capacity (#57)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: FIX #481; HOLD #486 CV converse and key representation, shared gates; Cai original recovered.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 312:

| private-capacity | Private and secret-key capacity | quantum-capacity | - | Advanced | - | The best rate of secret bits a channel allows; the theory under QKD rate limits. | Devetak, IEEE TIT 51, 44 (2005); Cai, Winter, Yeung, Probl. Inf. Transm. 40 (2004) |

Needs: quantum-capacity. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/private-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/private-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/private-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P7](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “largest asymptotic classical bit rate ... secret from ... environment” | unassisted, no preshared resources | PROVEN | P7 wiretap random coding/secrecy and Fano |
| 2 | 28–31 “max ... I(X:B^n)−I(X:E^n)” | regularized mixed ensemble | PROVEN | P7 soft-covering and block converse |
| 3 | 3,16,22,34 “best secret-key rate when only forward public communication is allowed” | public transcript conditioned, no preshared key | PROVEN | P7 forward-only transcript converse |
| 4 | 5–6,22,34 “Q≤P≤C”; “Q=0 but P>0” | general private Horodecki | PROVEN | P7 & P8 exact example |
| 5 | 22,34 “degradable ... P=Q ... antidegradable ... 0”; .5 rate at e=.25 | erasure memoryless | PROVEN | P7 private difference concavity/DPI |
| 6 | 22,34 “two-way ... 3/4” / “1−e is the two-way capacity” | authenticated public replies | SOURCE-VERIFIED | P7 flag achievement and REE converse conditional on coherent private-state representation; #486 |
| 7 | 16,34 “caps how many secret bits each sent pulse can give” | single independent optical mode | FALSE | P2 #481 per mode; multiple modes per pulse counterexample |
| 8 | 34 “−log₂(1−η), about 1.44η” | unconstrained memoryless single-mode pure loss | SOURCE-VERIFIED | P7 achievability/expansion independent; CV converse proof gap #486 |
| 9 | 28 “Devetak ... and Cai, Winter and Yeung (2004)” | historical credit | SOURCE-VERIFIED | Devetak Theorem 1; Cai–Winter–Yeung §5 Theorem 3, Eq. (24) and Eq. (25), PDF p15; Theorem 4 p17 |
| 10 | 38–41 “not a QKD implementation” | 5 settings, no protocol | PROVEN | flag-distribution oracle |

## Sources and tests

Devetak arXiv:quant-ph/0304127v6 Theorem 1 pp4–8; Smith arXiv:0705.3838 pp2–4; Wilde §23.2 p642; PLOB arXiv:1510.08863 Theorems 1,5,7 Eq19 and erasure result plus supplement energy truncation. Cai–Winter–Yeung [original Russian body](https://www.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=148&what=fullt#page=15) §5 Theorem 3 Eqs. (24)–(25), printed p39, PDF p15; Theorem 4 PDF p17. Public web route returned full body, command-line Mathnet route 403. Historical source gate #485 remains only for Schumacher–Westmoreland. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 45 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.
