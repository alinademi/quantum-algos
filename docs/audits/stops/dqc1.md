# DQC1: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #27](https://github.com/alinademi/quantum-algos/issues/27), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: The power of one pure qubit plus fully mixed ones; it estimates normalized traces, which looks hard classically.

Needs: bqp-complete, mixed-states, hadamard-test. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/dqc1.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/dqc1.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/dqc1.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Original MDX | Claim | Status |
|---|---|---|
| 2–6,16,22,28 | One clean qubit plus maximally mixed register can estimate normalized trace, no known general efficient classical solution, no unconditional separation | PROVEN P1–P2 for algorithm/completeness; classical hardness not asserted as theorem. |
| 22,28: I/d uniform mixture of basis states, clean control | d=2^n; standard final-measurement model | PROVEN P1. |
| 22,28: reduced density matrix, X/Y signs, plus probability; diag(1,1,1,−1) gives τ=1/2 and pX=3/4 | Controlled-U and convention Y=[[0,-i],[i,0]] | PROVEN P1. |
| 28: O(ε⁻² ln(1/δ)) independent runs | Additive estimate of bounded ±1 variables, 0<ε,δ<1 | PROVEN P1; simultaneous two quadratures double cost. |
| 28: normalized trace estimation DQC1-complete with inverse-poly precision, log clean qubits same class | Uniform poly-size circuits, no mid-run measurement/reset purification, efficient controlled gate specs | PROVEN P2, add precision/decision promise interpretation explicitly. |
| 28,34,38–41; sim 6–17 | Diagonal toy, ideal probabilities; no trace hardness proof | Numeric PROVEN P3, P2 label defect sim:10: real/imag trace instead of normalized trace (#428). Guess .75. |

## P1. Density matrix, signs, error

Input (1/2)[[1,1],[1,1]]⊗I/d. Conjugate by diag(I,U), get blocks (I,U*,U,I)/(2d). Partial trace over register gives ρc=(1/2)[[1,τ*],[τ,1]], τ=Tr U/d. Positivity since eigenvalues (1±|τ|)/2; |τ|≤1 by averaging unit eigenvalues. X expectation (τ+τ*)/2=Re τ; Y expectation i(τ*−τ)/2=Im τ, positive for U=iI. Born probability plus=(1+expectation)/2. For diag(1,1,1,−1), d=4, unnormalized trace 2, τ=1/2, X plus .75, Y plus .5. Hoeffding for IID ±1 observations: P(|mean−μ|>ε)≤2 exp(−M ε²/2); choose M≥2 ln(2/δ)/ε². For real and imag simultaneously split failure δ/2. No sampling claim in ideal lab. 

## P2. Completeness and logarithmic clean qubits

Membership: prepare clean control plus mixed d-dimensional target, controlled-U built from polynomially many controlled gates (known phases, no black-box control assumption); estimate Re/Im by P1, at inverse-poly additive precision polynomial runs. A promise decision version uses thresholds with gap inverse polynomial; estimation via binary search or direct repeated test.

Hardness and clean-qubit equivalence with reflection construction: any DQCk computation on dimension D=2^m starts P/Tr P where P projects onto k zero ancillas, Tr P=D/2^k. Output acceptance projector R of first qubit has rank D/2, Q=V* R V. Acceptance p=Tr(PQ)/(D/2^k). Product of reflections W=(I−2P)(I−2Q) is unitary and efficient from V and multi-controlled phase on known k bits; normalized trace τ_W=1−2/2^k−1+4p/2^k = (4p−2)/2^k, real by trace cyclicity. Therefore p=1/2+2^(k−2)τ_W. For k=1, constant acceptance gap maps to constant normalized trace gap. For k=O(log m), need only inverse-poly finer error; P1 still polynomial. Conversely DQC1 is contained in DQCk by ignoring extra clean bits. This proves both class equivalence and normalized trace hardness via efficient reduction, without postselection, extra clean workspace or full BQP universality. Multi-controlled phase for k logarithmic can be decomposed even without ancillary clean qubits in poly(m) gates (e.g. expand diagonal projector P as 2^k commuting Pauli Z strings and implement each rotation with CNOT parity network). Control compiled gates are constant-local. Distinguish circuit model from oracle giving U without controlled-U access.

## P3. Finite lab

d=2,4,8,16 and last phase 0,90,180,270 give last eigenvalue from {1,i,−1,−i}. τ=((d−1)+last)/d, rational real and imaginary components; compare every output to independent exact values including negative imaginary at 270. Probability normalization, support and bounds hold; label defect clear d=4 θ=180 gives 'Real trace' 0.500000000 vs actual trace 2. Fix both labels to 'Real normalized trace' / 'Imaginary normalized trace' and update test selectors. Guess explanation should say normalized trace; pX=.75. All 16 settings and invalid inputs passed (numeric label not certified).

## Sources

- Knill & Laflamme, *On the Power of One Bit of Quantum Information*, 1998, [arXiv v1](https://arxiv.org/abs/quant-ph/9802037v1), initial state and expectation/Pauli coefficients model.
- Shor & Jordan, *Estimating Jones polynomials is a complete problem for one clean qubit*, 2008, [arXiv v3](https://arxiv.org/abs/0707.2831v3), §2 pp.2–4 Fig.1–2 trace membership, hardness and logarithmic clean qubits. P2 independent alternative reflection proof.
- Complexity Zoo reading link visited; definitions supplemented by original sources (not used as theorem proof).

## Disposition

Theory proven within specified DQC1 model; FIX for mislabeled normalized trace (#428). All numerical settings checked.

## Checks and handoffs (pinned revision)

- Independently compared all 16 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#428](https://github.com/alinademi/quantum-algos/issues/428).
