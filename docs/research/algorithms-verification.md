# Algorithms: verification

All 90 stops in the Algorithms region of the curriculum have a page, three teaching depths, a reading list and an interactive lab. Existing Foundations and Gates lessons and the shared quantum engine are unchanged. The lab convention remains q0 as the leftmost bit, with all matrix rotations in radians.

## Scientific checks

| Stops | Independent checks and limits |
|---|---|
| Deutsch, Deutsch-Jozsa, Bernstein-Vazirani, Simon, hidden shift | Exact oracle actions, promised outputs, off-promise behavior and Fourier orthogonality. Classical query bounds are not gate counts. |
| QFT, phase estimation, iterative QPE, order finding, Shor | Full QFT matrix, adaptive versus register QPE, orbit spectrum, continued-fraction conditions, nontrivial square roots and gcd branches. Small orbit calculations do not stand in for modular-arithmetic circuits at scale. |
| Discrete log, abelian HSP, non-abelian HSP, Kuperberg, Pell, Regev | Kernel characters, weak representation probabilities, conditional phase-state labels, norm-one units, relation lattice and nontrivial roots. Oracle and number-theoretic assumptions are stated. |
| Grover, amplitude amplification, counting, amplitude estimation, minimum finding, collision finding | Exact two-reflection rotation, zero and all marked limits, two-phase mixture, thresholds and the promised collision fraction. Fixed-round demonstrations are not adaptive search algorithms. |
| Backtracking, quantum walks, CTQW, spatial search, glued trees, Szegedy, element distinctness, triangle finding, NAND trees, graph queries | Tree counts, coherent versus classical spread, exact two-node transfer, complete-graph search, normalized column couplings, reflections, marked subsets, classical graph and formula benchmarks. Bounds specify the oracle model. |
| Simulation, analog simulation, Trotter, qDRIFT, LCU, block encoding, QSP, qubitization, QSVT | Exact two-term exponential, resonant and detuned transfer, product formulas, averaged density channel, flag probability, unitary block, interleaved phases and signed Chebyshev entries. |
| Fermion mapping, electronic structure, ground-state prep, early fault-tolerant QPE, FeMoco, condensed matter, lattice gauge, Gibbs sampling, Hamiltonian learning | Canonical anticommutators, two-level spectral weights, conditional filtering, Ramsey means, throughput bounds rather than hardware promises, spin-exchange dynamics, parity-sector conservation and aliasing. |
| HHL, linear solvers, differential equations, gradient estimation, adiabatic optimization | Controlled reciprocal rotations with explicit acceptance, inverse approximation, Euler recurrence, two-dimensional Fourier slope recovery, minimum path gap and finite-time evolution. |
| QAOA, QAOA variants, DQI, SDP solvers, variational, ansatz, parameter shift, VQE, ADAPT-VQE, VQD, imaginary time, subspace methods, barren plateaus | Objective versus probability, feasible mixer, reversible finite decoder, primal bound, exact gradient, expressivity, variational principle, greedy stationary point, deflation threshold, nonunitary filter, Ritz values and ensemble gradient variance. |
| Data encoding, quantum kernels, QNN, quantum generative, qPCA, recommendation, TDA, classical shadows, learning from quantum data | Normalized data, actual SWAP test, classifier probability, total variation, phase aliasing, signed versus squared scores, boundary ranks, shadow estimator and purity. Data access and readout costs are explicit. |
| Monte Carlo, option pricing, faster Markov chains | Bounded expected payoff, model-specific risk-neutral expectation, and spectral rather than automatic mixing speedup. |
| RCS, XEB, boson sampling, GBS, IQP, OTOC, Simon attacks, state prep, QRAM, Jones polynomial | Exact small seeded circuit, XEB mixture identity, two-photon dip, even photon distribution with tail bin, commuting phases, echo amplitude versus probability, promise violations, conditional rotations, reversible XOR lookup, knot normalization and trefoil evaluation. |

The primary reading for each stop is in [references.md](../references.md). In particular, the DQI paper is available as the revised [arXiv 2408.08292](https://arxiv.org/abs/2408.08292) with the published Nature DOI. This fills the previously missing DQI reading.

## Reproduction

- `npm test` exercises all legal control combinations for all 90 new labs, including state norms, finite distributions, diagram wires, conditional branches and estimator dimensions, plus independent exact identities.
- `node --test src/lib/sims/algorithms-*.test.ts` runs just the Algorithms coverage and science tests.
- `npm run build` builds the static pages and MathML.
- `python3 scripts/check-ref.py docs/references.md` checks bibliography metadata and pick rules. The weekly CI opens every link.

The labs distinguish physical circuits from small numerical or classical benchmarks, and from experiments assuming coherent oracle access. They do not establish hardware performance or a complexity separation from small instances. The client script was also exercised using a DOM test harness; this is not layout, accessibility or real-browser testing. A real-browser pass is still required because Chromium was unavailable in the execution environment.

## Teaching-standard rebuild

The 90 stops were rewritten to the same teaching standard as the preceding regions. Kid and Student each have 80–150 words, and every stop has two or more valid stop links (including another Algorithms stop). The two forbidden pmatrix expressions have been replaced. The original numerical simulator modules and independently tested mathematics are unchanged.

51 stops now use 36 dedicated visual tools; the remaining 39 retain the stepper because their sequence or distribution is the experiment. Shared code for the new tools is limited to controls, DOM/SVG drawing and formatting, not algorithm logic. Plots distinguish probabilities, signed amplitudes, eigenphases, errors, spectra, and classical benchmarks. Accessible names and accompanying numerical readouts are provided for the diagrams.

The automated checks cover the teaching requirements, all legal simulator control combinations, and the custom client scripts (1,834 combinations and 313 button actions). The static build produces 198 pages, including all 90 rewritten stops, with no MathML errors in their generated HTML. These are not substitutes for a fresh real-browser and accessibility audit: the browser executable is missing in this environment. A separate scientific reviewer should review the revised prose and visual claims.

## Follow-up scientific audit

The follow-up audit sampled ten high-risk stops and identified six recurring patterns. This revision corrects the sampled scope, cost, classical baselines, links, and lab descriptions; revisits the engineer-level cost and assumptions of all 90 stops; and checks every prerequisite link against the built lessons or the curriculum map. Lab readouts now identify the initial state or classical input where previously missing. Trotter counts are distinguished before and after merging, and QSVT now exposes an actual tunable phase and its complex polynomial entry.

Independent calculations in the Algorithms tests include the phase-estimation kernel and precision bound, modular order and gcd branches, amplitude-estimation Fourier interference, product-formula convergence, the QSVT polynomial, the VQE expectation and triangle QAOA objective, plus additional checks across all algorithm families. These supplement, rather than replace, the existing exhaustive control-combination checks.

The full suite passes 2,149 tests, including 140 Algorithms-specific tests. The updated site must still receive a fresh independent scientific and real-browser accessibility review; no browser result is claimed for this revision.

## Round 2 follow-up

The 90 stops were checked against the curriculum Scope, standalone answers, historical resource/experiment figures, and ideal versus sampled readouts. The edits are limited to missing facts and identified presentation gaps. FeMoco now uses literature gate-count presets with hypothetical supply rates and distinct gate types; the SDP lab explicitly remains a classical certificate, not a quantum solver. QSVT includes the amplitude-amplification identity and centralizes its polynomial readout in the simulator; Trotter exposes the simulator's squared overlap alongside vector error.

The welded-tree regression independently evolves two full binary trees with a shuffled alternating weld using sparse RK4, comparing all column probabilities at nonzero times against the reduced walk. The complete suite passes 2,150 tests (141 Algorithms-specific); the build produces 198 pages and the 90 Algorithms pages contain no math rendering errors. The custom client harness covers 2,025 control combinations and 324 button actions. The unchanged 471-source bibliography passes the structural reference rules; new landmark figures are linked to their primary papers in the lesson prose. Fresh live-link metadata and real-browser accessibility/motion checks are not claimed for this revision.

## Round 3: independent stop-by-stop audit

A scope-pattern scan had missed omissions. Six fresh reviewers independently read the curriculum Scope, every teaching level, answer, myth, simulator, tool, and relevant tests for the 60 previously unaudited stops. Each batch of ten records the six audit checks, exact scope evidence, independent reference calculations, primary papers and limitations of its toy models.

- [Batch 1](algorithms-round3/batch-1.md)
- [Batch 2](algorithms-round3/batch-2.md)
- [Batch 3](algorithms-round3/batch-3.md)
- [Batch 4](algorithms-round3/batch-4.md)
- [Batch 5](algorithms-round3/batch-5.md)
- [Batch 6](algorithms-round3/batch-6.md)

All 60 stops received targeted corrections, not a length-based rewrite. All 90 stops satisfy the teaching-length, prerequisite-link and lab coverage tests. The four Round 2 P3 issues and all ten Round 3 reported stops were addressed separately:

| Stop | Correction and evidence |
|---|---|
| Quantum data advantage | Signed all-Pauli expectation copy bound, worst- versus average-case distinction, 2022 experiment; separate exact SWAP-circuit comparison. |
| QRAM | Active-architecture cost and ready-oracle assumptions; verify the actual address-data output amplitudes, not only uncomputation. |
| Boson sampling | Hardness assumptions, exact classical sampling cost and dilute regime; independent two-particle symmetrized-state test. |
| QNN | QCNN architecture and parameter scaling at all levels; circuit and loss comparison for every setting. |
| OTOC | Explicit forward/perturb/reverse method, reported 65-qubit timing comparison, verification versus reproducibility, actual evolution count; independently decomposed gate circuit. |
| Kuperberg | Ordinary-curve isogenies and commutative CSIDH hidden-shift connection, not SIDH; existing independent phase-state branch checks. |
| Monte Carlo | Physics terminology distinction, phase grids through 256, matching 81% error radii computed from ideal distributions. Direct DFT and binomial-convolution regression; no gate-cost equivalence implied. |
| TDA | Combinatorial Laplacian, normalized Betti number and resource/accuracy assumptions; independent edge Laplacian construction. |
| Classical shadows | Record counts persist across Pauli changes; independent Bloch table and handler regression (counts reset only on state change or Clear). |
| Electronic structure | Possible exponential trial-overlap suppression; construct H from Pauli matrices and compare spectral-projector weights. |
| Quantum kernels | Exact PSD kernel versus finite-shot estimates. |
| FeMoco | Published gate budgets, hypothetical factory rates. |
| Option pricing | Normalized target error, not relative error. |
| SDP solvers | Optimality certificate in both lesson and tool. |

Additional UI changes expose both block-encoding helper-sector amplitudes and the NAND-tree square-root query scale. Reported landmark estimates are distinguished from demonstrated hardware performance.

Verification on this revision: 2,251 tests pass, 198 static pages build, all 90 teaching-standard checks pass. The custom tool DOM harness exercised 2,073 control combinations and 372 button actions; the shared lab harness exercised 2,555 steps and 628 shot actions. These are code-level interaction tests, not real-browser, visual-layout, axe or reduced-motion measurements. The 471-source bibliography is unchanged and its structural rules pass. Live bibliography metadata checking could not be completed from this environment. Fresh independent scientific sampling and real-browser accessibility/motion checks remain for the external reviewer. Earlier concurrent word-count failures noted in individual batch logs were resolved before the integrated run.

## Round 4 follow-up

See [targeted round 4 review](algorithms-round4.md) for the six reported stops, seven minor items, and all 50 remaining stops reviewed for current state of the art, lab completeness and myth quality. New numerical regressions exercise the added readouts independently; this is ready for an independent sample, not a substitute for it.

## Round 5 final follow-up

All reported Round 5 items are addressed, without another sample or broad rewrite.

| Stop | Correction and evidence |
|---|---|
| Spatial search | Graph-specific hopping rates; full hypercube adjacency and exact Hamming-shell reduction. Independent full-matrix diagonalization gives marked probabilities 0.804686, 0.808154, 0.825314 at reference times for 8, 16, 32 vertices. The 12-cycle at rate 1 and time 25.5 gives 0.573576. Cite Aaronson–Ambainis and Tulsi. |
| qDRIFT | Correct crossover claim and vary distinct Pauli-string count at fixed λ. Explicit target-plus-spectator matrices and all length-two random trajectories independently check the reduced ensemble. |
| Qubitization | Direct walk-phase energy estimate, its ideal RMS query scale, Low–Chuang (2019) and Babbush et al. (2018). |
| Hamiltonian learning | Sample and interrogation-time bounds, ideal multi-time Ramsey alias resolution, explicit phase-limited frequency resolution rather than a shot-error claim. Gate-derived means independently checked. |
| NAND | Lower energy presets; all 64 offered combinations correctly distinguish the root by transmission above or below one half. |
| Order finding | Eight counting bits; for N=35, a=2 the ideal full-order convergent probability is approximately 0.292343, independently checked against modular-exponentiation Fourier probabilities. |
| XEB, triangle finding, IQP | Clarify measured elided-circuit score, preprint status and multiplicative sampling hardness. |
| References | 29 additional primary records; all paper links newly added in Rounds 4 and 5 are registered. |

Verification: 2,265 tests pass, including five new independent regressions; 198 pages build with no KaTeX error elements. The two client interaction harnesses pass (2,956 custom-tool control cases, 504 button actions; 774 shared-lab cases, 2,614 steps and 651 shot actions). Bibliography structural checks pass for 500 sources; all 29 new source records pass live Crossref/arXiv title and identifier checks. The local Chromium executable is missing, so these are not new real-browser, accessibility or motion results. Per the final external audit's recommendation, no additional independent sampling was requested; only these fixes need a targeted external confirmation.
