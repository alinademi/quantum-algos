# Round 3, batch 4 forensic audit
Reviewed literal curriculum Scope rows at docs/curriculum.md:176–177,181,189,199,205,216,220,248,258; full page MDX, corresponding simulator TS, actual mounted tools (GateLab.astro, BraidEvaluation.astro, InverseCurve.astro, MarkovPhaseGap.astro, NandTree.astro, ModularOrbit.astro), related simulator helpers and existing tests. No reliance on prior audit conclusions. All edits limited to assigned pages, authorized NandTree.astro and one new test file.

## 1. iterative-qpe
Scope: “Learn the phase one bit at a time with a single ancilla and classical feedback.”
1. Depths: Kid (116 words) wheel's unknown fractional turn, one spare quantum bit reset and used each digit, longer-to-shorter spins, paper-recorded results alter next experiment. Student (138) controlled U powers, one probe, H, measure, least significant first, feedback removes known digits; distinguishes related Kitaev quadrature method. Engineer eigenstate relation plus indexed controlled power, correction (2πl/2^{r+1}), conditional Bernoulli probability, branches; one control, t rounds with classical feedback. Fixed vague kid meter and added Kitaev distinction.
2. Standalone answer: recycled control, controlled powers, classically chosen corrections, exact-grid bit recovery.
3. Formula/cost: (Uψ=e^{2πiφ}ψ), recurrence, (2^t-1) base-U applications versus t controlled powers; t controls/O(t²) inverse QFT in original, off-grid confidence requires extra precision/repetition. Dobšíček 2007, arXiv:quant-ph/0610214, single ancillary qubit.
4. Lab: n=2–5; φ=0.25,0.375,0.7,0.95,0. Accumulated low-bit distributions, not chronological single-bit odds; intro corrected. GateLab ideal and simulated fresh-shot labels.
5. New independent test constructs direct QFT sum (sum_k e^{2πik(φ-y/M)}/M) and marginalizes every low-bit prefix over all settings, rather than simulator's adaptive recursion. All pass.
6. Myth: control recycling does not remove evolution cost.

## 2. jones-polynomial
Scope: “Approximate a knot invariant; a natural BQP-complete problem.”
1. Kid (113) weighted diagram substitutions invariant under knot moves; wave estimate and explicit equivalence in hardness to efficiently solvable quantum yes/no problems. Student (146) oriented knot/link invariant, bracket/writhe, AJL normalized interference estimate, BQP-complete plat closure at certain roots. Engineer full two-strand bracket and writhe formulas plus specific plat-closure normalized approximation at fifth root. Added missing BQP-completeness to Kid/Student and explicit normalization distinction.
2. Standalone answer: crossings as unitary operations, estimate amplitudes, normalized values and BQP completeness.
3. Formula/cost: (B=A I+A^{-1}e), (e^2=δe), (δ=-A^2-A^{-2}), trace (δu+v), writhe factor ((-A^3)^{-n}), (t=A^{-4}); shot/additive cost and braid/strand polynomial scale; distinguish plat versus trace closure. AJL, arXiv:quant-ph/0511096, Aharonov/Arad quant-ph/0605181. No blanket hardness claim.
4. Lab n=1–5, phase of A=0,15,30,45,60,90 degrees, exact small classical trace closure. Braid diagram uses I and e, complex plane point plots normalized value; explicit note not amplitudes. Intro corrected.
5. New independent union-find smoothing enumeration all 2^n choices, loops by graph connectivity and weight/writhe; compare both raw bracket and final value all 30 settings. Existing trefoil checks supplement.
6. Myth: exact full polynomial of every knot is not this approximation task.

## 3. lattice-gauge
Scope: “Simulate quantum field theories (scattering, Schwinger model) in real time, where classical Monte Carlo fails.”
1. Kid (131) local switch constraints, fields/matter on grid, real-time evolution/collisions/pair creation in Schwinger model and cancellation obstructs random sampling; Student (126) matter on sites, fields on links, scattering/Schwinger pair creation, classical oscillatory weights and local quantum constraints; Engineer explicit local constraint commuting dynamics, regulated spatial lattice and finite link truncation, real-time oscillatory weights, JLP scattering and Martinez Schwinger. Missing examples/limitations in Kid/Student added.
2. Standalone answer: lattice encoding, constrained Hamiltonian evolution, oscillatory Monte Carlo barrier.
3. Formula/cost: (G_L=ZZI), (G_R=IZZ), (e^{-iHt}), sector projection ((I+G_L)(I+G_R)/4). Sector probability 1 and cos²t. Polynomial cost in regulated parameters and inverse error for efficient local access; no claim of general advantage. JLP arXiv:1111.3633 (massive quartic scalar scattering, not itself gauge theory); Martínez et al. 2016 DOI 10.1038/nature18318 (four trapped-ion qubits, (1+1)D pair-production dynamics).
4. Lab term XXX versus XII, times 0,0.5,1,π/2. Corrected inaccurate Z2/hopping description to parity toy. GateLab ideal/shots correct.
5. New test permutation-matrix Taylor series with independent parity measurement across both terms and all times. Tests every complex amplitude, not just conserving sector.
6. Myth: arbitrary gates need not preserve gauge constraint.

## 4. lcu
Scope: “Apply a weighted sum of unitaries with PREPARE and SELECT circuits; with oblivious amplitude amplification, gives Taylor-series simulation.”
1. Kid (139) two wave operations, helper weighted preparation, coherent selection and undoing preparation, accept result and normalize, Taylor-like correction series and success boost without knowing wave. Student (138) weighted I+X, PREPARE, SELECT, unprepare, postselect, success norm, oblivious helper reflections and Taylor-series simulation. Engineer scaled block, λ, postselection, OAA and Berry Taylor formula and costs. Added missing oblivious Taylor link to Kid/Student.
2. Standalone answer: PREPARE–SELECT–PREPARE† weighted sum and oblivious amplification for Taylor simulation.
3. Formula/cost: (λ=Σa_j), block (A/λ), probability (|Aψ|²/λ²), repetition O(1/p), coherent O(1/√p) under applicable assumptions. Berry et al., arXiv:1412.4687, truncated Taylor per segment (Σ(-iHτ)^k/k!), r segments, degree K logarithmic over loglog, O(rK) selections and separate access costs.
4. Lab weights X=0,.25,.5,.75,1; inputs 0,1,+,−,+i. Corrected intro to ideal success odds and accepted-state availability; GateLab accepted-shot condition and branch odds. Precisely zero at p=.5 and −.
5. New test direct 2×2 weighted sum matrix-vector, compares conditional complex state and success, checks zero branch absent. All 25 settings.
6. Myth: sum need not be unitary.

## 5. linear-solvers
Scope: “HHL successors with near-optimal cost in condition number and precision (CKS, adiabatic, QSVT).”
1. Kid (117) compares old eigenvalue-read method with correction series/slow deformation, near-optimal difficulty for small squashing and high accuracy. Student (126) HHL eigenvalue reciprocals, CKS precision, adiabatic and QSVT near-optimal κ, polynomial benchmark. Engineer CKS Fourier/Chebyshev, adiabatic/QSVT, Costa expected query complexity; toy polynomial cost explicitly not optimal. Added missing adiabatic/precision/condition comparisons.
2. Standalone answer: inverse polynomials or adiabatic paths, normalized state proportional to A⁻¹b, better κ/precision.
3. Formula/cost (p_d(x)=xΣ(1-x²)^k), relative error ((1-x²)^d), d=O(κ² log(1/ε)); Costa O(κ log(1/ε)) expected queries with normalized block encoding and preparation; positive-definite sparse CG comparison; no free output. CKS arXiv:1511.02306; Costa arXiv:2111.08152.
4. InverseCurve a=.25,.5,.75,1, d=1,2,4,8,16 and four inputs; plots reciprocal and polynomial, reports fidelity and relative inverse error. Explicit classical approximate polynomial note, no circuit or shot-success fiction. Intro names controls.
5. New independent matrix-series correction recurrence, not simulator's closed scalar formula, compares full normalized exact and approximate complex states and fidelity across control product.
6. Myth: quantum solution-state preparation ≠ classical vector readout.

## 6. markov-speedup
Scope: “Quadratic speedups for hitting times, annealing and counting, via quantum walks; general mixing speedups are open.”
1. Kid (148) two rooms, transition-based mirrors rotate wave, sqrt search scale, square-root savings for slow cooling/estimates of counts; no general mixing shortcut. Student (131) transition eigenvalues and Szegedy phase, phase estimation, hitting-time, near-quadratic annealing/counting, general mixing open. Engineer actual hitting and MNRS costs, sequential overlaps and annealing, counting with precision, explicit mixing limitation. Added missing Kid/Student annealing/counting/open problem.
2. Standalone answer: coherent walks, square-root gaps, all three tasks with assumptions and open general mixing.
3. Formula/cost δ=2p, λ=1−2p, 2 arccos λ; classical probability (1+λᵗ)/2; detection √HT, MNRS S+μ^-1/2(U/√δ+C), constant-overlap annealing roughly L/√δ, Montanaro counting ~O(L²/(ε√δ)). Sources: MNRS https://www.irif.fr/~santha/Papers/mnrs07.pdf; Wocjan-Abeyesinghe arXiv:0804.4259; Montanaro DOI 10.1098/rspa.2015.0301, Theorems 3.4 and 3.6; Somma et al. arXiv:0712.1008.
4. MarkovPhaseGap p=.01,.05,.1,.25,.5; t=0,1,5,10,50, graph deterministic classical decay and quantum phase vs gap; note phase not time, no quantum mixing curve. Intro names both controls.
5. New independent explicit sqrt-transition edge states, reflection matrices RA,RB, trace of RB RA yielding phase, stochastic recurrence. Covers all settings including degeneracy p=.5.
6. Myth: unitary walk does not automatically mix like classical stochastic evolution.

## 7. minimum-finding
Scope: “Find the smallest value in a list in about sqrt(N) queries (Durr-Hoyer, Grover adaptive search).”
1. Kid (131) envelopes current smallest, repeatedly search for improvements and update, Grover sqrt list size scale; Student (139) random threshold, strictly smaller predicate, Grover measure/check and update, tied minima, unknown m, randomized scheduling, order √N. Engineer conditional uniform lower-index selection, threshold predicate, expected search and capped overall algorithm, error amplification. Fixed missing Kid quantitative scale and explicit Student threshold update.
2. Standalone answer: repeated Grover search below threshold, O(√N) bounded-error minimum.
3. Formula/cost (sin^2((2j+1)arcsinsqrt{m/N})), expected O(√(N/m)) for m>0, total O(√N), baseline N−1 comparisons, success ≥1−2^-c from independent capped runs. Durr & Hoyer arXiv:quant-ph/9607014.
4. GateLab i=0–7 candidate from values [9,4,6,1,8,3,1,7]; j=0–4 Grover rounds. Initial step marks exact positions strictly lower; ideal distributions and shots labelled. Intro emphasizes single threshold, not whole adaptive algorithm.
5. Existing independent algorithms-search.test.ts “minimum and collision predicates mark exactly the intended indices” covers all candidate/round values, comparing total true-marked-set probability from vector oracle/reflection iteration vs analytic two-sector rotation formula, including both zero-mark tied minima. Existing “Grover reflection dynamics agree...” exhausts marked counts. No duplicated test necessary.
6. Myth: cannot mark unknown minimum directly with ordinary Grover.

## 8. nand-tree
Scope: “Evaluate game trees and Boolean formulas in about sqrt(N) by scattering a walk off the tree.”
1. Kid (138) logic gates tournament, wave bounces/transmits, sqrt balanced leaves query scale and win/loss game-tree link; Student (147) NAND truth table, 4-leaf example, query oracle, game positions and wave scattering/span programs, Θ(√N); Engineer NAND algebra, low-energy packet and Hamiltonian-vs-discrete query statements, game formulas and classical costs. Fixed missing scattering/game and scale in Kid.
2. Standalone answer: scattering or span reflections, balanced NAND root Θ(√N).
3. Formula/cost NAND=1−ab, FGG continuous Hamiltonian-oracle Θ(√N) for balanced tree; discrete span-program bounded-error Θ(√N) for balanced read-once tree, deterministic N, randomized super-square-root and separate gate model. Primary FGG arXiv:quant-ph/0702144; Reichardt https://cs.uwaterloo.ca/~breic/papers/fastalg.pdf.
4. NandTree d=2–5, four preset patterns (not individual leaf toggles). Initially simulator computed √N but custom HTML dropped it. Authorized tool change displays that specific row and explicitly calls it asymptotic query scale, not observed query count. Exact classical logic not simulated walk.
5. Existing independent algorithms-search.test.ts “backtracking exact tree count and classical graph/formula benchmarks” uses recursive Boolean evaluation (not layer-by-layer array multiplication) of all four leaf patterns and all depths, checks root.
6. Myth: result not universal square-root runtime for arbitrary computations.

## 9. non-abelian-hsp
Scope: “Why the trick stalls for non-abelian groups: few queries suffice, but no fast algorithm is known; links to graph isomorphism and lattices.”
1. Kid (139) triangle turn/flip noncommutativity, hidden labeled move sets, same rough measurement odds, few box questions but fast processing unknown, same-network-shape (GI) and lattice-grid examples. Student (145) abelian labels vs matrices, coset oracle, weak Fourier identical reflections, collective extraction, few oracle queries but no general fast measurement, symmetric group GI and dihedral lattice cases. Engineer coset promise, S3 character formula, query information bound, GI and precise unique-SVP reduction. Added missing query-time distinction and application links at shallower depths.
2. Standalone answer: matrix-valued Fourier on cosets, few queries vs no general polynomial-time extraction.
3. Formula/cost p(ρ)=dρΣχρ(h)/|G|, actual S3 outcomes (1/3,0,2/3); EHK O(log|G|) queries yet costly joint measurement. Primary EHK arXiv:quant-ph/0401083; Regev arXiv:cs/0304005, conditional unique-SVP reduction to dihedral coset sampling.
4. GateLab identity and 3 hidden reflection choices, cosets and weak exact probabilities; no false sampled distribution claim.
5. New independent all six permutations, every coset, project onto constant and sign vectors and standard complement; not character formula.
6. Myth: proven exp queries false; measurement complexity bottleneck.

## 10. order-finding
Scope: “Find the period r of a^x mod N with phase estimation, then continued fractions.”
1. Kid (138) modulo-15 doubling loop example r=4, phase clue, continued fractions find simple fraction and candidate order. Student (139) general coprime reversible modulus, cycle eigenvalues, uniform phases, QPE then CF candidate/verification/retry. Engineer eigenvectors with sign, finite mixture, CF approximation condition and denominators, verification and repeated-squaring circuit cost. Added missing Kid CF and precise answer.
2. Standalone answer: phase estimation then continued fractions, least positive r, modular multiplication and coprime condition.
3. Formula/cost eigenstates (r^{-1/2}Σ e^{-2πisk/r}|a^k mod N⟩), phases s/r, CF bound <1/(2r²); ~2n counting bits plus confidence, O(n³) schoolbook modular arithmetic gate count; exact classical orbit may be exponential, no general lower bound claimed. Shor 1997, arXiv:quant-ph/9508027 (site listed primary).
4. ModularOrbit N=15,21,35; bases=2,4,11,13 all coprime; t=4,6. UI no random measurement; actual ideal phase outcomes and convergents for six highest-probability outcomes, corrected misleading “each measured peak” intro. Low resolution not guaranteed to reconstruct full order.
5. New independent explicit modular exponentiation entangled residue register, direct inverse Fourier sum grouped by residues (tracing residue), BigInt orbit/order, every legal setting; no eigenphase mixture formula reused.
6. Myth: a single peak may recover only reduced denominator.

## Verification and residual risks
- New file src/lib/sims/algorithms-round3-b4.test.ts, 8 independent tests + 8 exhaustive lab sanity tests. Focused new+search: 41 passed, zero failed (audit-b4-focused.log).
- Broader coverage test during concurrent edits initially failed quantum-walks student word count 152, outside assigned pages. Root notified; rerun now passes both full-90-stop coverage tests (audit-b4-coverage.log). All 10 assigned word counts above, range 113–148.
- Reviewed mounted custom tool rendering paths in code; NandTree scale omission fixed. Full shared build/browser QA delegated to root; no browser clickthrough or independent delivery artifact claimed here.
- Toy limits retained: no claims that analytical/classical labs reproduce full algorithm or establish quantum advantage. Source checks are primary literature, not secondary articles. No simulator numerical model changes were necessary: independent comparisons passed all tested settings.
