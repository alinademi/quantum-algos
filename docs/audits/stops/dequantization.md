# Dequantization (#37)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX. P1 #438** incorrect unrestricted complexity bound; residual Tang/Chia theorem proofs #437, manual #441. Counterexample survives any simulation test.

| Claim ID and pinned location (src/content/stops/dequantization.mdx) | Status/evidence |
|---|---|
| DQ1 L2–6,16,22,28 comparable SQ data access, norms and preprocessing | PROVEN length-square sampling tree given explicit data builds in linear time and samples by weighted traversal; no claim loading free. |
| DQ2 L22,28 Tang 2019 recommendation and Chia 2022 general framework | SOURCE-VERIFIED primary theorems, full low-rank recommender/SVT proof residual #437. Not all QML speedups. |
| DQ3 L22,28 row/joint probabilities for rank-one A | PROVEN factorization (below); 9 settings and Guess; zero-row conditional need not be defined. |
| DQ4 L28 CLW poly(r,kappa,F,1/epsilon) polylog(m,n) bound for normalized solution with SQ only | FALSE without projection/normalization; explicit query lower bound below. P1 #438. |
| DQ5 L28 HHL BQP-completeness suitable observable, sparse access and output | PROVEN scoped reduction below; no full-vector output. |
| DQ6 L31–end lab and prerequisites/reader access | Exact rational checks, no SQ data structure simulated; recommendation and simulation built. CWI #page=181 503, arXiv v6 same page 200 (#438). |

Rank-one A=uv^T nonzero: F²=||u||²||v||², row chance u_i²/||u||²; conditional v_j²/||v||² for nonzero row, product joint as lesson. Example u=(1,2,3), total14, chances 1,4,9 divided by14. No arbitrary complex amplitudes reconstructed.

**Counterexample to DQ4.** Let m=2L, L divisible by 2, A two columns, each constant 1/sqrt(L) on its disjoint block of L rows, zero elsewhere. Columns orthonormal, kappa=1, rank2, operator norm1, F=sqrt2. Consider b with balanced +/-1/sqrt(m) signs in each block, then flip one negative to positive at a hidden position in either block. Fixed A, ||b||=1 and SQ distribution exactly uniform independently of hidden position. A^+ b has a single nonzero coordinate of magnitude 2/sqrt(Lm). Its exact normalized length-square sample reveals which block. Choose hidden index uniformly among the L negative indices across both blocks. A Q-query classical algorithm sees identical transcript to balanced base vector except if it queries the changed entry; even adaptively, hit probability <=Q/L by coupling to the base transcript. Sampling indices and norm queries reveal nothing. Thus output block success <=1/2+Q/L, requiring Omega(m) queries for constant success with constant TV error <1/6 (or normalized-vector error small). The missing dependence on ||projection_col(A)b|| is essential. Zero solution cannot be normalized either. CLW arXiv:1811.04852 §5.1 explicitly identifies small projection limitation; no polylog guarantee without access/normalization assumptions.

**Independent repair theorem.** Restrict to ||A||=||b||=1 and b in col(A), nonzero singular values >=1/kappa. x=A^+b, 1<=||x||<=kappa. Sample p rows by squared norms P_i and form S_i=A_i/sqrt(p P_i), y_i=b_i/sqrt(p P_i). Independent empirical means E S†S=A†A and E S†y=A†b. Variance measured in Frobenius and vector norms <=F^4/p and F²/p respectively, by summing second moments; choose p polynomial in F,kappa,1/epsilon via Chebyshev. For mu>0 ridge x_mu=(A†A+muI)^-1 A†b has bias <=mu kappa²||x||. Empirical z=(S†S+muI)^-1 S†y=S†(SS†+muI)^-1 y; resolvent identity and inverse norm <=1/mu bound perturbation by polynomial in 1/mu times empirical errors. All row norms F/sqrt(p), y_i bounded by F||x||/sqrt(p) since b=A x. SQ row inner products estimated with ratio estimator sampled from one row, mean inner product and variance <=product squared norms. Estimate p² entries to polynomial precision, enforce Hermitian symmetry, error <mu/2; solve small Gram+mu system by stable inversion; coefficient c norm <=2F kappa/mu. Approximation z'=S†c differs from x by <=epsilon after choosing uncertainties sufficiently small. Query one coordinate by p operations. For length-square sampling propose row index with weight |c_i|²||S_i||², sample coordinate from that row, then accept proportional to |z'_j|²/(p sum_i |c_i S_ij|²) <=1 by Cauchy-Schwarz. Acceptance ||z'||²/(p W) with W=sum |c_i|²||S_i||² at most polynomial; norm >=1-epsilon, hence inverse-poly. TV of squared normalized vectors <= their norm distance (Cauchy-Schwarz) <=2||z'-x||/||x||. Confidence amplification and polynomial precision (bounded norms, arithmetic bit access) preserve error; independent of m,n except SQ operations. Therefore a genuine restricted poly(F,kappa,1/epsilon) polylog(m,n) algorithm, not unrestricted CLW bound. This does not settle every Tang/Chia theorem.

**HHL complexity.** For uniform BQP circuit U_t of T gates, pad with final idle segment dominating history. Nilpotent forward clock shift S applies U_t to work and increments t, ||S||<=1; A=I-S invertible with inverse sum_{t=0}^T S^t, norm<=T+1; norm<=2 and kappa<=2(T+1). Hermitian embedding [[0,A],[A†,0]] sparse and row efficiently computable. Input basis at t=0 in appropriate block gives solution uniform history; measure output accept on long idle clock window with constant separation. Size exponential in work bits, circuit T poly(log dimension) (pad work if needed). Thus suitable observable estimation BQP-hard, not a low-rank counterexample. Membership via sparse Hamiltonian simulation/QPE, invert eigenvalues by controlled rotation with scale C=Theta(1/kappa) after normalization; success >=Omega(1/kappa²), choose phase precision inverse-poly so inversion/estimate error bounded, repeat/amplify. Output normalized solution observable within bounded error, not all entries.

Read 2026-12-04: Tang *A quantum-inspired classical algorithm for recommendation systems* arXiv:1807.04271; Chia et al. *Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning* arXiv:1910.06151; Chia–Lin–Wang *Quantum-inspired sublinear classical algorithms for solving low-rank linear systems* arXiv:1811.04852 Thms1–2, §5.1; Harrow–Hassidim–Lloyd arXiv:0811.3171 §III, App A; de Wolf arXiv:1907.09415v6 p181.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #438 (restricted solver bound), #527 (theorem locations) and #528 (Chia–Lin–Wang as a preprint). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- DQ4 (the unrestricted solver bound) was FALSE at the audited main; #438 restricted it. The restricted bound is PROVEN ([P4](../batch-14-residuals.md), after the counterexample and proof above).
- Tang Theorem 1 and Chia et al. Theorem 7.1 are reported research theorems, SOURCE-VERIFIED ([R7a](../batch-14-residuals.md)). Chia–Lin–Wang is cited as a 2018 preprint and the method's origin only; its general theorems are not relied on ([R7b](../batch-14-residuals.md)).
- DQ1, DQ3 and DQ5 (HHL BQP-completeness, proof above; §III and Appendix A) stand.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (tang-2019-recommendation, chia-2022-dequantizing, dewolf-notes, chia-2018-lowrank, harrow-2009-hhl): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `dequantization` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3` (#542).
