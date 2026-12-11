# No fast-forwarding (#35)

Audited main: `53617f0e5751bc717311773f355cad38493e850a`, checked 2026-12-04 (Vancouver). Issue #410.

**FIX.** P2/P3 #440; native/manual #441.

| Claim and location (src/content/stops/no-fast-forwarding.mdx) | Status/evidence |
|---|---|
| NF1 L2–6,16,22,28 worst-case query cost linear in scaled time, not physical wait | PROVEN parity reduction below; precise norm and constant error correction #440. |
| NF2 L22,28 known Z evolution and periodicity, X probability | PROVEN diagonal evolution, exact roots below. |
| NF3 L28 Atia–Aharonov exponential FF equivalence to precise energy measurement, special commuting and quadratic fermions | PROVEN scoped controlled evolution/nondemolition argument below; SOURCE-VERIFIED Thm3, §5 with technical definitions. |
| NF4 L28 generic superpolynomial FF restriction unless BQP=PSPACE | PROVEN conditional path reduction below with explicit accuracy; #440 state n^-4/c. |
| NF5 L31–end lab disclosures, test/Guess, all 6 menu settings | Baseline rows agree with mathematical convention tested, but "Ideal rotation count" 1 at time 0/full period is misleading (P2). Fix label/count to nonzero-angle RZ count, exact parity not cos tiny residual. |

Berry §IV Theorem 3: weighted path H with off-diagonal hopping sqrt((N-t)(t+1))/2 equals symmetric spin-N/2 sum of X on N qubits divided by 2. At time pi maps initial endpoint to final with phase (-i)^N, norm N/2. Enlarge position label by bit and XOR oracle bit on each consecutive hop; equivalent disjoint paths by relabeling with cumulative parity. End position bit = input parity. H sparse 2-neighbor, one row oracle uses <=2 bit queries. Parity randomized quantum bounded-error requires N/2 queries: acceptance is multilinear polynomial degree <=2q from amplitude induction, if deg<N its correlation with parity character zero, contradiction to pointwise probability gap. Thus at trace-distance error <=1/4 need >=N/4= tau/(2pi) H queries (tau=t||H||=pi N/2), after scaling normalized H. Not an unconditional gate or time bound.

Z diagonal with eigenvalues ±1, exp(-itZ)=diag(e^-it,e^it)=RZ(2t), plus-basis projection = cos²t. Unitary period 2pi, not pi (global phase matters for unitary; measurement period pi). k integer multiples pi/2: exact roots 1,i,-1,-i, p=1 even k and 0 odd k. Reduced r=k mod4; angle in pi units=r; explicit nonzero-angle RZ count 0 if r=0, 1 otherwise, not optimal device gates, counting RZ(2pi) retains global phase. Lab had constant count 1 even identity, fix regression.

Atia–Aharonov Thm3 (with coherent controlled FF and SEEM definitions): controlled powers simulate e^-iHt for binary times upto T, QPE gives energy accuracy O(1/T) after amplified estimation with low disturbance of each eigenstate. Conversely a coherent sufficiently accurate nondemolition energy measurement, phase-kick e^-i E_est t on estimated energy then uncompute, has small norm error for all t<=T; on good estimating component phase difference <=t times energy error, bad component norm <=sqrt(failure). Orthogonal energy sectors retain bound on superpositions in ideal nondemolition implementation; technical approximation/demolition bound is part of source definition. Efficient commuting local terms exponentiate each small term directly with angle reduction to required precision; quadratic fermion diagonalization by efficient mode transform and independent modes under stated representation. Not arbitrary commuting input oracle.

Generic obstruction (§6): a reversible polynomial-space deterministic computation can be arranged along a clocked configuration path of exponential length, using recursive reversible checkpointing (space O(S log T), still poly; forward/inverse transition via counter and indexed circuit), known entry and endpoint output encode PSPACE task. Sparse row-computable path H=adjacency/2, norm<=1, eigenvalues cos(pi j/(L+1)), normalized sine eigenvectors symmetric in squared amplitudes under reflection; spectral spacing Omega(L^-2). On n-bit configurations path length <=2^n; resolution 5^-n separates eigenvalues. QPE using coherent exponentially fast-forwarded evolution at times O(5^n) approximates eigenbasis measurement to small failure; each eigenstate places constant probability on forward half (reflection symmetry and center mass <=2/(L+1)). Measure position, cut incoming path edge and repeat on remaining path; O(n) successful halvings reach endpoint, constant short remainder decoded directly. Choose per-round confidence and phase windows with polynomial overhead; error accumulates at most O(n² log n * n^-4) from controlled evolutions (and independently suppressed estimation failures), hence bounded error. Padding m=(3n)^c ensures bound 2^(m^(1/c)) >=5^n, error m^(-4/c)<=n^-4. Thus generic such uniform poly gate FF implies PSPACE subset BQP; BQP subset PSPACE by poly-space circuit amplitude path summation. This is conditional, both uniform efficient row input and source controlled-execution model required.

Primary bodies checked 2026-12-04: Berry, Ahokas, Cleve, Sanders *Efficient quantum algorithms for simulating sparse Hamiltonians*, arXiv:quant-ph/0508139 §IV Thm3; Atia–Aharonov *Fast-forwarding of Hamiltonians and exponentially precise measurements*, arXiv:1610.09619 §4 Thm3, §5, §6 Thm6. Lower-bound precision not physical simulation time. BBBV prerequisite built.


**Shared implementation evidence**: original lesson Mdx, matching simulator/test and shared MathLab/Guess inspected. [Batch 14 index](../batch-14.md) links the pinned reproducible check and logs for all 157 settings, 86 invalid inputs, 10 Guess keys, 80 browser visits, 240 depth renders, 416 option changes, 3268 baseline tests, 345-page build and sequential Astro check. Numerical decimals compared at half-last-place tolerance plus small floating tolerance; exact counts/support compared exactly. Browser automated results are not manual/native AT certification. Full reference command timed out (124), offline registry structure passed; source-specific access outcomes in batch evidence. Pre-work observer challenged assumptions; no self sign-off or coverage promotion.


## Follow-up under #519 and #526 (Claude, 2026-12-05)

Candidate: `main` at `02db55b`. Lesson changes since the audited main `53617f0`: #440 (oracle constants, exact zero-angle count). Verdict: **PASS**, subject to the observer.

Every ledger row above was read again against the candidate lesson, simulator and test:
- NF1 is PROVEN by the parity reduction above (Berry et al. §IV, Theorem 3, pp. 4–5); NF2 by the diagonal evolution; NF3 and NF4 by the scoped arguments above, with Atia–Aharonov §4 Theorem 3, §5 and Theorem 6 SOURCE-VERIFIED for their technical definitions.
- NF5 (the lab's rotation count) was a P2 at the audited main; #440 now counts nonzero-angle RZ rotations, and all 6 settings match the independent script.

**Sources.** All references this lesson uses are in the [batch 14 source manifest](../batch-14-sources.md) (childs-notes, atia-2016-fastforward, berry-2007-sparse): fetched logged out, HTTP 200, version, SHA-256, license and the locations checked. The full `--links` replay is recorded under [#523](../reference-links-523.md); none of its 5 environment-blocked links is used by this lesson.

**Gates on the candidate** (details in the [batch 14 index](../batch-14.md)): npm test, build and offline reference check; the independent checks of every lab setting, invalid input and the Guess key; browser checks at 320, 390, 768 and 1280 px; native screen reader and manual WCAG checks (#441).

## Coverage pin (Claude, 2026-12-06)

Reviewed revision of `no-fast-forwarding` for [coverage.json](../coverage.json): `f0d29aa82480aeddd2c07936efbfb9a7cd927b5e`, the batch 14 candidate that passed the observer (#410). The inputs the checker tracks for this stop are the same there as on `main` at `1e5b8d3`, apart from this report (#542).

## Scoped refresh for #389 (Claude, 2026-12-11)

Reviewed revision of `no-fast-forwarding` for [coverage.json](../coverage.json): `937de9e53e8674d279ec087ccc6af3248116c2bb`, the #389 candidate (issue branch `issue-389-dense-lab-config` merged with the main merge queue at `4b33b8e252ba243a87a86871de8ca37967633192`, which includes #384 and #385). The commit that adds this section changes only stop reports and coverage.json, so every other tracked input is the same there as at `937de9e53e8674d279ec087ccc6af3248116c2bb`. Earlier sections are kept.

- **Changed inputs:** `src/lib/guess.ts` (`makeGuess` also rejects non-string or holed choices and choices that look the same after trimming and joining spaces), `src/lib/lab-model.ts` (`validLabModels` rejects holed model lists), `src/lib/sims/math-lab.ts` (`defaults` and `runMathLab` reject non-array or holed controls, options and result rows, and options without a label), and their tests `guess.test.ts`, `lab-model.test.ts` and `math-lab.test.ts`. Snapshot diff of the checker inputs between `4b33b8e252ba243a87a86871de8ca37967633192` and `937de9e53e8674d279ec087ccc6af3248116c2bb`: those six paths, apart from this report.
- **Why it can matter:** this stop's page runs `makeGuess` (Guess), `validLabModels` (Lab badge) and `defaults` and `runMathLab` (MathLab) at build time or in the browser. The new checks only add reasons to reject a malformed author configuration (and reword the options error); they do not change any value returned for an accepted configuration.
- **Before and after:** with [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on `4b33b8e252ba243a87a86871de8ca37967633192` (before) and `937de9e53e8674d279ec087ccc6af3248116c2bb` (after): the Guess passes `makeGuess` with the same question, choices, answer 0 and why; the Lab model "Ideal probabilities" passes `validLabModels`; `defaults` gives the same starting values; all 6 settings of k (6 options) return the same rows and screen-reader sentence; the 3 invalid-input cases (extra key, each missing key, each unlisted value) give the same errors and shown messages. The full outputs for all 20 reviewed stops are byte-identical (SHA-256 `cf31d13022ed5af3922956c723649a47550dabf77c0ef1cab4b014c522e0dad5`, the same file as [385-reviewed-labs.json.gz](../repairs/385-reviewed-labs.json.gz)).
- **Claims:** no lesson text, simulator, Guess or lab input of this stop changed, so every claim in the review above is unchanged.
- **Tests on the candidate:** `npm test` 3333/3333; focused (`guess`, `lab-model`, `math-lab`, `math-lab-loader` and the 20 reviewed stop tests) 74/74.
- **Review:** the independent observer reviews this evidence and the candidate before this record counts as reviewed.
