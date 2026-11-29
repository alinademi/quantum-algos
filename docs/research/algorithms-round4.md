# Algorithms: round 4 targeted follow-up (2026-11-29)

Base: `db2f98d`. The external review reported no P1 math defects and requested six P2 stop fixes, seven P3 corrections, and a targeted review of the other 50 stops from the earlier independent 60-stop audit. This pass checks the **specific** risks of historical/incorrect attribution, a baseline-only lab, and an implausible myth. It is not a new independent Opus evaluation.

## Reported stops

- Linear solvers: CKS Lemmas 17–19 and variable-time amplitude amplification; Costa et al.'s optimal query dependence; actual odd-Chebyshev truncation of a longer inverse series vs geometric inverse. The truncation is not a bounded QSVT circuit.
- Differential equations: Berry et al. time/extraction dependence, Liu et al. nonlinearity promises and worst-case hardness, Babbush et al. coupled oscillators; the lab displays the actual discretized system, its 2-norm condition number and normalized history weights.
- Non-abelian HSP: distinguish Moore–Russell–Schulman's strong single-coset sampling obstruction from Moore–Russell's joint-measurement lower bound.
- XEB: 2019 full-circuit score is inferred from patch/elided benchmarks and error modelling, not direct scoring of all full-circuit probabilities.
- GBS: replacement of historical advantage claim with explicitly scoped classical rebuttals and published 2026 photon-count milestone. Lim (November 2026, preprint) covers fixed uniform loss and equal bounded squeezing averaged over Haar interferometers, not every optical experiment. Single-source sampling remains distinct from a two-source conditional beam-splitter interference model.
- Triangle finding: scale history (MSS, LMS, Le Gall), actual classical cached edge reuse, and selected size for asymptotic comparison. The older Ω(n) bound is retained as history; Cornelissen–Gilani–Zhou's November 2026 preprint reports Ω(n^(13/12)). The comparison is not a simulation of the advanced walk.
- Seven minor fixes: exact-grid mean note, Kuperberg kid-level SIDH wording, OTOC verification myth, Born target support, local-cost depth assumption, fifth-root Jones complexity/preset, and Pell answer's log-D complexity.

## Other 50: stop-specific review

The first column records coverage, the second checks the bound/attribution or explicitly limited claim, and the third identifies the lab mechanism and myth disposition. “Kept” means no new defect in these three categories, not an unconditional guarantee of correctness. Primary references already present in the stop, supplemented where necessary, are the source of the claims; the previous detailed six-check reports remain in [round 3](algorithms-round3/).

| Stop | Bound or evidence | Lab and misconception |
|---|---|---|
| abelian-hsp | Standard annihilator sampling with efficient group presentation; problem-dependent speedups. | Actual coset Fourier distribution; confusing subgroup with annihilator is plausible. Kept. |
| adapt-vqe | Grimsley et al. local gradient selection, no global convergence theorem. | Candidate gradients and actual optimized appended rotation; greedy-global confusion retained. |
| adiabatic-optimization | Farhi path; gap-squared heuristic expressly not universal. | Exact gap and numerical path evolution; efficiency of slow annealing misconception retained. |
| amplitude-amplification | Brassard et al. expected square-root query bound, reversible oracle assumptions. | Two-reflection rotation with adjustable initial weight, including zero; myth retained. |
| analog-simulation | Bernien 51-atom result identified as historical; no generic advantage claimed. | Direct hopping dynamics, detuning; calibration misconception retained. |
| ansatz | Expressivity lower bound and hardware/optimizer costs distinct. | Entangling vs product family with real fidelity and gate counts; more gates misconception retained. |
| backtracking | Montanaro's original witness bound supplemented by Jarret–Wan effective-resistance bound. | Actual pruned count and stated detection scale; myth now distinguishes query scaling from runtime. |
| bernstein-vazirani | Exact one-query bound and classical n-query bound remain optimal. | Actual parity oracle and interference; myth now distinguishes an oracle call from one gate. |
| block-encoding | Gilyén convention, norm scaling and flag probability; no free input construction. | Explicit block unitary and helper probability; nonunitary-block misconception retained. |
| collision-finding | BHT with two-to-one promise; Aaronson–Shi lower bound and birthday baseline. | Stored labels and search predicate, not merely asymptotic number; promise confusion retained. |
| condensed-matter | Historical proposals, classical tractable special cases; no general runtime claim. | Actual spin exchange; myth now addresses false generic classical exponential lower bound. |
| ctqw | Continuous adjacency Hamiltonian; no generic walk speedup. | Numerical evolution on several graphs; stochastic-vs-unitary confusion retained. |
| data-encoding | Generic dense preparation and output costs acknowledged. | Same data mapped to three actual state encodings; amplitude loading myth retained. |
| deutsch-jozsa | Exact deterministic vs bounded-error randomized query distinction. | Real oracle/H interference incl. off-promise result; myth now addresses randomized baseline. |
| deutsch | Modern exact version credited to Cleve et al.; two classical queries. | Actual truth-table oracle circuit; output-property vs both values misconception retained. |
| discrete-log | Historic P-256 estimate distinguished from new September 2026 secp256k1 preprint (Häner et al.). | Small kernel Fourier reconstruction; myth now addresses scaling of larger keys. |
| early-ft-qpe | Lin–Tong and Ding–Lin assumptions and maximum-vs-total interrogation costs. | Added joint ideal-phase fit from both quadratures over multiple powers; alias count and depth-vs-total myth. |
| element-distinctness | Ambainis and MNRS optimal Θ(N^(2/3)) query scale. | Added one cached swap, one new query, and search cost scale, beyond marked subsets. Collision-promise myth retained. |
| fermion-mapping | Jordan–Wigner linear support vs Bravyi–Kitaev logarithmic support. | Actual fermionic operator application incl. zero output and sign; flip misconception retained. |
| gibbs-sampling | Chen–Kastoryano–Gilyén exact stationary state, mixing cost remains conditional. | Added finite-step lazy classical Metropolis comparison with Gibbs target; clearly not noncommuting sampler. Purity misconception retained. |
| gradient-estimation | Jordan linear case plus Gilyén–Arunachalam–Wiebe smooth-function precision improvement. | Actual Fourier recovery of slopes; coherent vs ordinary function evaluation retained. |
| graph-queries | Dürr et al. matrix/list model bounds separated. | Added ideal Grover neighbor search beside classical forest; myth now contrasts the two access models. |
| ground-state-prep | Lin–Tong spectral filter cost/overlap; adiabatic path limitations. | Actual filter weights and acceptance, not a circuit; zero-overlap misconception retained. |
| hamiltonian-learning | Huang et al. inverse-precision time with bounded degree/controls. | Probe quadratures and actual principal estimator incl. aliasing; one-bit estimation misconception retained. |
| hidden-shift | Bent and Legendre promise algorithms; isogeny reduction assumptions. | Actual phase correction and Fourier decoding; generic-solvability misconception retained. |
| imaginary-time | Motta QITE and variational update alternatives, costs explicit. | Actual normalized nonunitary filter, not a physical unitary; distinction retained. |
| iqp | Added conditional average-case approximate hardness and classical noisy anti-concentrated sampler. | Commuting phases and exact state comparison; commuting-does-not-imply-easy myth retained. |
| iterative-qpe | Exact-grid feedback width tradeoff, unchanged base-U count. | Branch probabilities from iterative feedback, not single run posing as deterministic. Power-cost myth retained. |
| lattice-gauge | Regulated simulation, Schwinger experiment clearly not advantage. | Gauge-sector preservation vs deliberate violation; gauge-invariance misconception retained. |
| lcu | Berry Taylor method and oblivious amplification with normalization. | Actual PREPARE–SELECT–unprepare and flag, weighted-sum misconception retained. |
| markov-speedup | MNRS, Wocjan–Abeyesinghe, Montanaro claims with gap/setup assumptions. | Explicit square-root phase gap and classical decay, not a mixing simulation. Mixing misconception retained. |
| minimum-finding | Dürr–Høyer capped bounded-error search, classical lower bound. | Actual threshold-marked Grover subproblem explicitly not full adaptive algorithm; predicate myth retained. |
| nand-tree | Farhi–Goldstone–Gutmann and span-program bounds. | Added stationary scattering with full side-tree model; root transmission/reflection empirically verified against explicit resolvent. Myth now distinguishes continuous and discrete oracle models. |
| order-finding | Modular repeated squaring and continued-fraction constraints; no classical lower bound overstated. | Actual orbit-mixed finite QPE samples and convergents; one-peak misconception retained. |
| parameter-shift | Exact two-eigenvalue identity, shared-parameter qualification. | Actual shifted expectations and derivative comparison; generalized-gate misconception retained. |
| qaoa-variants | Constraint preservation, warm-start and multi-angle benchmarks; no universal improvement. | Actual feasible exchange and infeasible X mixer comparison; mixer cost misconception retained. |
| qdrift | Campbell average-channel bound, resource estimate not hardware result. | Exact averaged density channel vs unitary, expressly not diamond-norm estimate; per-circuit guarantee myth retained. |
| qpca | Kimmel et al. matching copy lower bound, conditional loading/readout. | Added separate fresh-copy partial-SWAP simulation and trace-distance readout; QPE remains ideal. Classical loading myth retained. |
| qsp | Admissible bounded polynomial conditions, signal degree. | Actual interleaved matrix product, not just its Chebyshev baseline; arbitrary phase/degree misconception retained. |
| quantum-counting | BHMT count bound and confidence with oracle calls explicit. | Actual two-eigenphase distribution and decoded count, finite resolution myth retained. |
| quantum-walks | Ballistic spread vs diffusive spread; not a search theorem. | Actual coined state evolution vs classical distribution; faster-random-walk misconception retained. |
| qubitization | Low–Chuang block encoding and sharp asymptotic QSP precision dependence. | Actual walk product and eigenphase; scaled-energy vs measured-energy misconception retained. |
| simon-attacks | Coherent polynomial-query promise, added Bonnetain et al. offline classical-query variant with exponential costs. | Actual oracle fibers and Fourier marginal; myth now distinguishes coherent from classical access. |
| simulation | Lloyd local simulation and explicit input/observable caveats. | Exact two-term evolution; full-wavefunction readout misconception retained. |
| spatial-search | Original adjacency critical dimension 4 supplemented with Dirac and crystal-lattice constructions (critical dimension 2). | Actual marked-vertex graph dynamics and complete-vs-cycle distinction; universal grid scaling misconception retained. |
| state-prep | Generic Ω(2^n) constant-arity gates; structured exception. | Actual conditional rotations/probability tree; compact register misconception retained. |
| subspace-methods | QSE, Krylov, SQD distinguished; matrix estimation/diagonalization costs. | Actual projected Ritz spectrum with variable subspace direction; projection accuracy misconception retained. |
| szegedy-walk | MNRS coherent-update and gap assumptions; no generic mixing bound. | Actual two-reflection walk; mixing misconception retained. |
| variational | Shot and optimizer cost, no guaranteed generic advantage. | Actual gradient-descent steps with stationary start; global convergence misconception retained. |
| vqd | Higgott deflation penalty and SSVQE orthogonal trial-state assumptions. | Actual penalty landscape and physical energy separate; insufficient penalty misconception retained. |

## Numerical evidence

New tests compare Chebyshev coefficients with discrete cosine quadrature, Euler conditioning with independently generated matrix SVD fixtures, Grover neighbor search with explicit oracle and diffusion amplitudes, Ramsey signals with gate-generated density matrices, Metropolis steps with stochastic matrix powers, NAND transmission with the full attached-tree resolvent, density-matrix exponentiation with full partial-SWAP and partial trace, and two-mode photon interference with a creation-operator expansion. Also checked grid alignment, target support, cache counts and Jones fifth-root evaluation. Existing exhaustive simulator-control and content coverage tests remain enabled.

The reference-list file is unchanged; new claims have their primary-paper links in prose. A new live reference metadata check and real-browser accessibility/motion pass are not asserted here.
