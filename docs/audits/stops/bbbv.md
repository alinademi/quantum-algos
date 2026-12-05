# BBBV: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #21](https://github.com/alinademi/quantum-algos/issues/21), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Proof that no quantum algorithm searches N items in fewer than about sqrt(N) queries, so Grover is optimal.

Needs: query-model, grover. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/bbbv.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/bbbv.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/bbbv.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Claim / original MDX lines | Type, assumptions | Disposition and evidence |
|---|---|---|
| 2–6, 16, 22, 36: generic bounded-error unstructured search needs order √N queries, matched by Grover; one arbitrary query cannot solve all sizes | Query complexity, zero/one marked oracle, fixed success gap, arbitrary input-independent work | PROVEN, P1–P2 below. The myth means arbitrary N, not N=4 (one Grover iteration succeeds there). |
| 22, 28–34: one marked phase changes state by 2√p_i; hybrid inequalities | Pure normalized joint state, workspace included, O_i=I−2P_i | PROVEN P1. |
| 22: uniform N=4 and 16 changes have lengths 1 and 1/2 | N≥2 | PROVEN P1, exact. |
| 36: probability gap 1/3 forces constant norm distance; search reduces to decision with verification | Bounded-error promise, bit oracle or suitable coherent phase verification | PROVEN P1; phase-only verification requires N≥2 and distinct reference. |
| 36: Zalka optimal fixed count up to first peak; about π√N/4 to near-certain success | Unique mark, standard oracle, worst-case query budget | PROVEN P2. |
| 36: overlap cos(2Tθ), null state unchanged, distance bound may be loose | Uniform start, Grover iterations, θ=asin(1/√N) | PROVEN P3. |
| 39, 43–46; sim 6–17 | Math calculation, menu ranges and rounding only, not physical time or general optimizer | PROVEN P3 and finite audit; Guess key 0.500000000. |

## Independent derivations

P1. Let P_i project onto query address i including the workspace. Let U_t be the fixed post-query gates and a_t the state immediately before query t on the null oracle. Replacing one query at a time in the product, always using null-prefix and marked-suffix evolutions, yields a telescoping sum whose tth summand has norm ||(O_i-I)a_t||=2||P_i a_t||. Thus d_i≤2Σ_t√p_ti. Squaring via Cauchy-Schwarz and summing i gives Σ_i d_i²≤4TΣ_tΣ_i p_ti=4T². For a POVM event E with 0≤E≤I, |<u|E|u>-<v|E|v>|≤2||u-v|| by adding/subtracting <u|E|v>; success gap ≥1/3 implies d_i≥1/6. Hence T≥√N/12. Measurements/adaptivity can be coherently recorded with controlled fixed gates; pad bounded queries to a common budget with a bit-oracle |+> response or inactive address. A search routine followed by a bit query verifying candidate i yields the decision algorithm. For the pure phase model and N≥2, query (|i>+|j>)/√2 with distinct j and compare its sign coherence; null always yields plus, true i always minus. This suffices even when a failed search candidate accidentally produces minus. N=1 phase-only global sign is inaccessible (not the asymptotic claim). Uniform p=1/N gives 2/√N.

P2. Independently reproduce the optimal upper envelope. Symmetrize any fixed-budget search by coherently choosing a uniform permutation of labels and undoing it on output. Worst-case success cannot increase beyond symmetrized common success if the original worst-case exceeded it; on the null input the probability at each queried index and output label equals 1/N. Work in projective angle arccos |<u|v>|; triangle inequality follows by decomposing v,w along u and applying Cauchy-Schwarz to their orthogonal parts. A marked query changes the null-prefix state by angle at most arccos(1−2/N)=2θ, for N≥2 (bit query's X response may contribute less). Unitary suffix preserves the angle; so final marked/null angle ≤2Tθ. For event projecting onto output i, angle between a state and that subspace is arccos√p; the distance-to-subspace angle is 1-Lipschitz by triangle inequality. Thus arcsin√p_i ≤ θ+2Tθ. While (2T+1)θ≤π/2, p_i≤sin²((2T+1)θ). Grover attains this. Round T to nearest integer to (π/(2θ)−1)/2; deviation ≤θ gives success ≥cos²θ=1−1/N. Since θ√N→1, T∼π√N/4. This proves the worst-case bound for the stated first peak regime; after the peak do not assert monotonicity.

P3. Use the basis marked and uniform-unmarked, |s>=(sinθ,cosθ). Diffusion 2ss*−I times diag(−1,1) rotates the angle by 2θ; after T iterations state is (sin((2T+1)θ),cos((2T+1)θ)). Inner product with s is cos(2Tθ); squared Euclidean distance 2−2cos(2Tθ)=4sin²(Tθ). Hence N times that ≤4T² also by |sin(Tθ)|≤T sinθ for integer T (induction using addition formula). Null diffusion fixes s. At T=0 distance 0; N=4,T=1 gives distance 1 and success 1. At N=4,T=8 distance √3, sum 12, bound 256, demonstrating looseness.

## Primary bodies inspected

- Bennett, Bernstein, Brassard, Vazirani, *Strengths and Weaknesses of Quantum Computing*, 1997, [arXiv v1](https://arxiv.org/abs/quant-ph/9701001v1), §3 Theorem 3.3, Corollary 3.4 and Theorem 3.5; hybrid on query magnitude.
- Zalka, *Grover's quantum searching algorithm is optimal*, 1999, [arXiv v2](https://arxiv.org/abs/quant-ph/9711070v2), §§1–3; fixed-query success and intermediate measurement treatment.
- Aaronson, *Introduction to Quantum Information Science*, [lecture notes](https://www.scottaaronson.com/qclec.pdf#page=189), Lecture 23.1; Lin, [*Lecture notes on quantum algorithms*](https://arxiv.org/abs/2201.08309), §2.4. Primary proofs above do not rely on textbook page numbering.

## Disposition

Core science proven under the stated oracle hypotheses; no substantive numerical defect. Kid/student/engineer cover the optimal order and model; lab deliberately shows only uniform Grover, not the general lower-bound proof. No universal release PASS (see shared gates).

## Checks and handoffs (pinned revision)

- Independently compared all 20 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
