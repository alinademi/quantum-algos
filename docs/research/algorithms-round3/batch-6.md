# Round 3: batch 6 independent audit

Read repository CLAUDE.md, literal curriculum Scope for these ten stops, all their MDX depths, simulator code, displayed tool code (including controls, shared GateLab model and custom tool scripts), and relevant existing tests. Per-stop findings follow. New independent checks construct reference dynamics/matrices or explicit gates without importing any implementation math helpers. No shared tool edited.

## simon-attacks
- Scope: "Simon's algorithm breaks Even-Mansour and some MAC modes if the attacker can query in superposition." Previously Even-Mansour only in student and MAC absent everywhere. **Fixed:** Kid (143 words): named Even-Mansour and Simon method, asks many inputs as a wave, CBC-MAC example. Student (119): E, XOR masks, coherent E/P oracle, binary orthogonality, Even-Mansour, CBC-MAC and PMAC. Engineer: joint Hadamards, exact-vs-approximate promise, explicit f period, recovered second key and coherent attacks on CBC-MAC/PMAC. All scope items covered at each depth.
- Answer: now names Simon, Even-Mansour and MACs with coherent access; standalone.
- Formulas/complexity: exact f(x) period k, O(n) quantum queries vs exponential classical queries of promised hidden-mask oracle; second key follows from chosen plaintext. Actual extra-collision promise caveat. Primary source checked Kaplan et al. 2016 https://arxiv.org/abs/1602.05973 (CBC-MAC/PMAC, Q2 access, approximate promise); no general cryptanalytic breakthrough implied.
- Lab: GateLab mask seven options, 4 exact masks and 3 extra-collision masks, separate output distribution/fibers and Fourier marginal. Intro now says Next explicitly; simulator's first state label now correctly uniform classical input instead of Fourier start. Exact simulator confirmed against independent table.
- Test: hardcoded all seven truth tables and direct signed Walsh sum for each bitstring/output fiber; validates both distributions and exact-promise flags.
- Myth: ordinary classical access cannot break every cipher this way; relates directly to access model.
- Residual: toy permutation, not a production attack implementation, as stated.

## simulation
- Scope: "Feynman's idea made real: run e^(-iHt) for a local Hamiltonian H with a polynomial number of gates." **Fixed:** Kid (120) names Feynman and models motion via quantum gates for bounded small-group forces, polynomial scaling example. Student (138) Hamiltonian exp(-itH), Feynman/Lloyd, bounded local terms/poly size,time,inverse error. Engineer explicitly references Lloyd's proof of Feynman's idea and bounded local sum with polynomial gate resources, approximate evolution.
- Answer: names quantum Hamiltonian simulation, exp(-iHt), bounded local polynomial scaling.
- Formulas/complexity: r=√(a²+b²), exact exponential and transition probability valid; H^2=r²I; r=0 handled. Polynomial statement assumes efficient local term evolution and bounded local terms; no unconditional exponential speedup. Lloyd primary https://doi.org/10.1126/science.273.5278.1073 confirms local simulation.
- Lab: EvolutionCurve selectors X coupling/Z coupling/time expose both-zero, pure axes and competing axes, t=0..3; curve shows selected transfer probability. Renamed inaccurate/ambiguous "Frequency" to "Hamiltonian scale" (population angular frequency is 2r).
- Test: independently integrated real+imag Schrödinger ODE via RK4 over all 80 combinations, compared both amplitudes and probability; existing unitarity tests complementary.
- Myth: cannot print full huge state vector; selected measurements only.
- Residual: one-qubit exact model, not product-formula many-body demonstration, explicitly scoped.

## spatial-search
- Scope: "Grover-style search on grids and graphs with a walk; full sqrt(N) speedup in high dimensions." Previously absent lattice dimensional threshold throughout. **Fixed:** Kid (137) marked rooms, complete/cycle experiment, grids with enough independent directions and square-root Grover scaling example. Student (136) walk/mark energy, complete graph scaling and periodic lattices d>4 (log overhead d=4). Engineer derives complete-graph exact marked probability and high-dimensional lattice claim with model/threshold.
- Answer: names quantum spatial search and full square-root speedup on sufficiently high-dimensional grids.
- Formulas/complexity: H=-γA-|w><w|, γ=1/N on complete graph; marked p=1/N+(1-1/N)sin²(t/√N), perfect t=π√N/2. Original adjacency-based periodic lattice model achieves Θ(√N) time for d>4 constant success, polylog overhead d=4; other models differ. Primary Childs & Goldstone 2004 https://arxiv.org/abs/quant-ph/0306054.
- Lab: WalkGraph complete/cycle, n=4,8,12, multiplier=0.5/1/2, time 0..4 and optimal complete time; status marks vertex 0, numeric probability visible. Intro matches.
- Test: independently construct each graph Hamiltonian and integrate real/imag ODE via RK4 for all 90 settings, compare every vertex probability.
- Myth: all grids do not achieve Θ(√N), correct dependence on geometry.
- Residual: no high-dimensional grid simulator; explicitly not a general proof.

## state-prep
- Scope: "Load a given vector into amplitudes; general states cost exponentially many gates, structured ones less." **Fixed:** Kid (135) names state preparation, loads wave sizes, each qubit doubles general list, structured patterns cheaper. Student (129) square roots, first and branch rotations, phases, generic exponential gates and structured alternatives. Engineer explicit parameter count and Ω/O(2^n) exact continuous gates and structured state cost.
- Answer: names quantum state preparation, amplitude loading, exponential general gate cost.
- Formulas/complexity: RY angle twice arcsin(√conditional weight); no rotation at zero branch. 2^(n+1)-2 real parameters after normalization/global phase, constant-arity gate lower bound. Möttönen et al. https://arxiv.org/abs/quant-ph/0407010 verified O(2^n) construction.
- Lab: StatePreparationTree six probability vectors include empty branches, basis states, uniform and asymmetric; branch probabilities and output readouts, fidelity. Kid now asks learner to inspect branch splits, not control turns absent from tree.
- Test: all target vectors compared to independently specified positive square-root complex state (including signs and phases; prior tests only probabilities); fidelity one.
- Myth: n wires do not imply efficient loading of generic data.
- Residual: no complex phase prep on lab; expressly explained real nonnegative amplitudes.

## subspace-methods
- Scope: "Build or sample a small subspace on the chip, then diagonalize classically (QSE, Krylov, SQD)." Previously QSE/Krylov/SQD named engineer only. **Fixed:** Kid (135) chip, QSE changes initial wave, Krylov waves at stages of motion, SQD measured bit patterns, ordinary machine solves energy. Student (134) all three constructions and Hamiltonian/overlap entries/classical diagonalization. Engineer projected H and generalized eigenproblem, method distinctions.
- Answer: names subspace methods, circuit/sample subspaces and classical eigensolve.
- Formulas/complexity: V†HV; V†HV c=E(V†V)c, O(k²) matrix elements and O(k³) dense arithmetic, preparation/measurement and ill conditioning caveat. Primary McClean https://arxiv.org/abs/1603.05681, Cortes/Gray https://arxiv.org/abs/2109.06868, Robledo-Moreno https://arxiv.org/abs/2405.05068; source links added.
- Lab: GateLab trial direction 0,30,45,60,90; first and second trial vector are independent rather than chronological, simulator start labels reflect this; Ritz energies re-order as rotated state rises. Matches intro.
- Test: explicit H, independently constructed trial columns, calculate projected 2×2 and eigenvalues via trace/discriminant, compare both states and Ritz readouts.
- Myth: reduced matrix need not contain all full eigendirections/eigenvalues; grounded in lab.
- Residual: toy diagonal matrix projection illustrates principle, not full QSE/Krylov/SQD machine.

## szegedy-walk
- Scope: "Quantize any Markov chain; find marked states in about the square root of the classical hitting time (MNRS)." Previously Kid/student lacked actual square-root claim and generality. **Fixed:** Kid (144) ordinary Markov rules to Szegedy mirrors and MNRS marked-room step-count bound million to thousand (conditional). Student (140) quantized edge amplitudes, two reflections, spectral connection, extension to general chain and reversible O(1/(εδ)) classical versus O(1/√(εδ)) quantum update bound. Engineer general stochastic P and time-reversed chain or pair of stochastic maps; discriminant/phase relation and MNRS costs.
- Answer: names Szegedy and MNRS, conditional square-root classical bound.
- Formulas/complexity: W=(2ΠB-I)(2ΠA-I), principal phases ±2 arccos σ (0<σ<1), D overlaps; reversible ergodic gap δ, at least ε marked stationary mass; S+O((U/√δ+C)/√ε) with coherent setup/update/check. Primary Szegedy https://arxiv.org/abs/quant-ph/0401053 and MNRS https://arxiv.org/abs/quant-ph/0608026; general mixing not promised.
- Lab: GateLab stay 0,.25,.5,.75,1; 0..4 reflection pairs, state/fresh shot edge probabilities; intro states edge distribution, not actual marked-state finding.
- Test: independent explicit real 16×16 A/B reflectors from P for all five stay values and every step 0..4; compare all amplitudes. Existing norm/inner checks insufficient alone.
- Myth: not all mixing tasks speed up; conditional hitting/search bounds.
- Residual: symmetric four-cycle, disconnected/nonergodic endpoints valid as a walk but not MNRS speedup guarantees.

## triangle-finding
- Scope: "Find a triangle in a graph faster than Grover alone, using walks and learning graphs." **Fixed:** Kid (120) closed friend triangles, names Grover, walks and learning graphs improve reuse; Student (134) predicate/oracle, n³ triples, Grover n^(3/2), learning graph/walk ideas and Le Gall Õ(n^(5/4)); Engineer same plus classical Θ(n²) and explicit predicate.
- Answer: explicit triangle detection and improvement using walks/learning graphs over naive triple search.
- Formulas/complexity: triple product all edges; one test O(1) queries; Θ(n²) lower bound by star closure. Corrected attribution (Le Gall combinatorial algorithm goes beyond nonadaptive learning graphs, not itself the old approach). Primary https://arxiv.org/abs/1407.0085.
- Lab: GraphQueryTrail complete, cycle, path, cycle+chord; 0..4 Grover rounds; explicit classical benchmark triangle edges and exact success given fraction. No advanced-algorithm simulation claimed.
- Test: explicit phase flip and diffusion over ten known lexicographic triples, all graph/round combinations; compares fraction and success to simulator.
- Myth: two edges alone don't make triangle; actual open path vs closed triple.
- Residual: lab baseline Grover only, disclosed.

## variational
- Scope: "Circuits with tunable angles, run on a quantum chip and tuned by a classical optimizer." Already mostly met. **Clarified:** Kid (117) gate angle, quantum chip measured score and classical choice. Student (127) explicit U(θ), chip measurements and optimizer. Engineer explicit hybrid loop before toy formula.
- Answer: names variational quantum algorithms and full measurement/classical parameter update loop.
- Formulas/complexity: E=cosθ, grad=-sinθ, θ←θ+ηsinθ; O(1/ε²) shots for bounded independent outcomes fixed confidence; actual number of evaluations and optimization costs, no general speedup.
- Lab: EnergyLandscape θ initial 0,.5,1,2,π, rate .1,.5,1,2.5; 13 points, stationary max/min, overshoot and gradient path; status and iteration readouts. Intro matches.
- Test: compare states with explicit rotation, evaluate Z from probability difference, use independent finite-difference gradient for update trajectory at every legal pair.
- Myth: convergence not guaranteed; flat max at θ=0.
- Residual: exact deterministic expectations instead of hardware finite-shot measurements, clearly noted.

## vqd
- Scope: "Find excited states by penalizing overlap with lower ones or by weighted subspaces." Previously SSVQE absent Kid/student and answer. **Fixed:** Kid (131) fine vs nonoverlapping two waves turned together weighted energy. Student (133) overlap-squared and weighted orthogonal input energies. Engineer general VQD with β_j>E_k-E_j for exact earlier eigenvectors, SSVQE weighted unitary energy minimization.
- Answer: names both Variational quantum deflation and subspace-search VQE with mechanisms.
- Formulas/complexity: H=-Z score E+β|⟨0|ψ⟩|², energies β−1 and 1; β=2 tie, β>2 unique eigenstate up to global phase, β<2 lower wins. General penalty relative energy gaps, overlap cost grows with previously deflated states and approximation risks. Positive descending weights/easy orthogonal inputs, expressive ansatz/global minimum. Primary https://arxiv.org/abs/1805.08138 and https://arxiv.org/abs/1810.09434.
- Lab: EnergyLandscape penalty 0,1,2,3,5, angle 0..180, physical energy separate penalized cost, crossing both sides/equality. Intro matches.
- Test: independent matrix quadratic forms with explicit effective H, energy H, overlap, and spectrum over every β/angle.
- Myth: any positive β sufficient is false; lab crossing directly reveals.
- Residual: VQD toy, not separate SSVQE implementation.

## xeb
- Scope: "Score samples by how often they hit likely outputs; how RCS claims are checked." Previously Kid omitted RCS explicitly; **fixed:** Kid (131) random quantum circuit sampling chip, likely-output score to test sampling claims. Student (138) RCS samples, q and p, mean score with uniform/ideal comparison, f nonzero condition. Engineer formal sample score, actual RCS benchmark and model caveat.
- Answer: names linear cross-entropy benchmarking and formula, correlation not necessarily fidelity.
- Formulas/complexity: sample score 2^n p(z)-1, population mean f(D sum p²-1); equality to f for nonzero f only at collision factor 2; f=0 always zero. Approx Porter-Thomas for deep circuits. Primary Arute supplement https://arxiv.org/html/1910.11333v2 §IV, §VIII.6: 53 qubits, 20 cycles, 30M strings, linear XEB 0.00224 reported. Added source and historical number; not proof of advantage. Cost depends on shots/variance and evaluating ideal p at sample strings.
- Lab: GateLab seeds 1..5, mixing f=0,.25,.5,.75,1, ideal step then actual mixture, per-output score/estimate; updated intro to direct Next and Run shots. Numerical expected score and factor visible.
- Test: independently implement complex RX/RY/RZ pair multiplication with independent BigInt PRNG and CNOT permutation for depth 3, compare ideal and mixture distributions, per-string scores and fixed sample counts empirical mean.
- Myth: XEB not universally fidelity; can exceed 1, depends on distribution/noise.
- Residual: toy circuit exact distribution, not physical sampling/noise; no claim of independently verifying hardware advantage.

## Verification
- All ten Kid/Student word counts: simon-attacks 143/119; simulation 120/138; spatial-search 137/136; state-prep 135/129; subspace-methods 135/134; szegedy-walk 144/140; triangle-finding 120/134; variational 117/127; vqd 131/133; xeb 131/138.
- New algorithms-round3-b6.test.ts: 19/19 passed incl 10 all-control invariant cases and 9 independent model tests (one covers two stops). Existing applications, simulation, search, variational + new run: 133/133 passed. Logs audit-b6-test.log and audit-b6-focused.log.
- git diff --check clean. Root can run whole-site build and browser UI smoke once shared agent edits finish; UI behavior inspected from source here, not browser-driven.
