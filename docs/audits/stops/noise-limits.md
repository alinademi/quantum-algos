# Noise limits (#36)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX.** P2/P3 #443; #437 for residual oracle and general fixed-point proof; #441 for native/manual.

| Claim ID and pinned location (src/content/stops/noise-limits.mdx) | Status |
|---|---|
| NL1 L2–6,16,22,28 noise suppresses signal under a model, fault tolerance changes regime | PROVEN global model below; not universal. Kid scope lacks optimization signal explicit example (#443). |
| NL2 L22,28 D_p, repeated global mixture, TV | PROVEN exact recurrence, 16 settings and Guess. |
| NL3 L22,28 Aharonov et al. Haar random fixed architecture, locally depolarized, anticoncentration, poly sampler | PROVEN Pauli truncation argument scoped below; SOURCE-VERIFIED Thm1; define anticoncentration and fixed p precisely (#443). |
| NL4 L22,28 noisy optimization via entropy contraction | PROVEN uniform depolarizing fixed point; SOURCE-VERIFIED broader Stilck França–García-Patrón theorem, general fixed point/MLSI proof #437. |
| NL5 L22,28 Chen NISQ and oracle strict containments/no Grover | SOURCE-VERIFIED Thm2.2–2.4; residual oracle hybrid proof #437; specify fixed lambda>0 and poly(N) qubits, query rate (#443). |
| NL6 L31–end lab and prerequisite, rounding | Honest global four-outcome ideal model; missing rounding statement #443. No shots, local-noise proof or fault tolerance simulated. |

Global depolarization D_p=(1-p)id+p R, R(X)=tr(X) I/D, R²=R and commutes with unitary channels, so repeated channel (1-p)^L id+[1-(1-p)^L]R composed with ideal evolution. Born measurement linear, uniform u for computational basis; factor out nonnegative scalar in L1 -> TV proportional. p=.1: .9^10=.3486784401 and .9^50=.0051537752. For point mass at D=4, ideal TV=3/4 and noisy winner probability (1+3(1-p)^L)/4. Exact BigInt rational powers checked every setting, including zero depth/no noise.

Scoped noisy random circuit argument (Aharonov et al. v1 Thm1): propagate in orthonormal Pauli operator basis; noise scales each nonidentity string by (1-gamma)^weight at each layer. For independent Haar two-qubit gates, distinct Pauli paths have orthogonal coefficient products in circuit average, by left/right Pauli sign invariance (one differing Pauli gives a sign-flipping transform); fixed endpoints contribute only Z strings for computational-basis input/output. Let total spacetime weight w. Then expected squared error of truncation w>ell, summed over x, at most (1-gamma)^(2ell) E sum_x p_ideal(x)^2. Cauchy-Schwarz converts expected squared L1 to <= C(1-gamma)^(2ell) when 2^n E sum_x p²<=C. Markov yields failure <=delta by ell=O(gamma^-1 log(1/(epsilon delta))). For enumeration each occupied vertex is a nonidentity site on a layer; local gate connects input/output supports, no nonidentity local Pauli can transform to identity and vice versa. Thus every connected support component touches every layer. Spacetime graph bounded degree, at most ell/(d+1) components, choose their anchors on one boundary in at most n^(ell/(d+1)) ways, connected subgraphs enumerated by depth-first walks of length O(ell); Pauli labels <=3^ell. Anticoncentration forces depth Omega(log n): in ideal collision sum, single-site Pauli paths surviving every layer and diagonal at boundaries each contribute at least 15^-d from Haar second moment, n disjoint such labels/paths whose squared contributions add; C>=1+n/15^d. (Pairings/idles only increase this lower bound in disjoint-gate layers.) Hence enumeration time poly(n) exp(O(ell)), polynomial for fixed gamma. Prefix marginals computed by summing computational-basis characters (nonzero only if identity on omitted output bits), without enumerating all x. Signed normalized truncation q may be negative. Start mass1 at root, choose nonnegative masses for children not exceeding their positive signed masses, which sum at least parent allocation since signed marginals sum. Recurse to sample; resulting r supported under q^+, L1(r,q)=2 negative mass <= L1(q,p), so TV(r,p)<=L1(q,p). Error constants adjusted in ell. This argument covers the stated Haar architecture and noise, not all circuits, not arbitrary fixed experiments.

For local product depolarization on qubits and uniform fixed point, represent noise as mixture over retained subset S, resetting complement to maximally mixed. Relative entropy D(rho||I/D)=n ln2-S(rho). Convexity of D gives output <=E[|S|ln2-S(rho_S)]. By entropy chain rule and strong subadditivity E S(rho_S)>=(1-p)S(rho) (each surviving term conditioned on fewer predecessors), gives D_out<=(1-p)D_in. Unitary layers preserve this relative entropy; contraction after L steps exponential. Quantum Pinsker then bounds a difference in bounded observable expectation from uniform by ||O|| sqrt(2D_out); noiseless optimization claims do not follow. General nonuniform noise fixed point/MLSI bound source-verified but proof pending. Chen et al. oracle separation concerns classical control and fully initialized/noisily measured poly(N)-qubit runs, fixed local depolarizing probability lambda, no fresh reset. Exact noisy unstructured search lower bound tilde-Omega(N) queries (Thm2.4) rules out square-root scaling there, not fault-tolerant Grover. Does not resolve unrelativized BPP vs BQP.

Primary body check 2026-12-04: Aharonov et al. *A polynomial-time classical algorithm for noisy random circuit sampling*, arXiv:2211.03999v1 Thm1 and Pauli-path sections; Stilck França–García-Patrón *Limitations of optimization algorithms on noisy quantum devices*, arXiv:2009.05532; Chen et al. *The Complexity of NISQ*, arXiv:2210.07234 Thms2.2–2.4. Nature cookie redirects not evidence of publisher reader-body access; available arXiv body used.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #443 (noise assumptions, search and rounding) and #527 (theorem locations). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- Reported research theorems (#526), SOURCE-VERIFIED: Aharonov et al. Theorem 1 (p. 2); Chen et al. Theorems 2.2–2.4 ([R8](../batch-14-residuals.md)); Stilck França–García-Patrón Lemma 1 and Proposition 3 ([R9](../batch-14-residuals.md)).
- The global-depolarizing toy model, its total-variation identity and the numbers 0.349 and 0.005 are PROVEN ([P3](../batch-14-residuals.md)); all 16 lab settings match the independent script.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (stilckfranca-2021-limitations, aharonov-2022-noisyrcs, chen-2022-nisq): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

**Correction (#530, 2026-12-05).** This replaces the NL3 status above: Aharonov et al. Theorem 1 is a reported research theorem under #526, SOURCE-VERIFIED at p. 2 (source record: [batch 14 source manifest](../batch-14-sources.md), aharonov-2022-noisyrcs, Theorem 1 p. 2; the [residuals](../batch-14-residuals.md) R8, R9 and P3 cover the other results); the Pauli-path sketch above is supporting, not the basis of the status.

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `noise-limits` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).
