# Independent algorithm audit, batch 2

Read the repository's CLAUDE.md, the literal curriculum rows below, each of ten MDXs and simulators, the actual custom tools (EvolutionCurve, WalkGraph, EncodingComparison, OdeComparison, SubsetMarks) and GateLab, their render/control helpers, and the relevant existing search/Fourier/simulation/applications, coverage and UI tests. Changes are confined to these ten stops, collision-finding.ts (label/description correction), and the new independent test file. No shared components changed. All claims concern ideal models unless explicitly called sampled simulations. Each numbered item below is one of the six checks.

## collision-finding
1. Scope: “Find two inputs with the same output in about N^(1/3) queries (BHT), with a matching lower bound.” Kid: find different paired drawers with same label, store list then quantum search, named BHT, million→hundred query growth, no better worst-case growth. Student: two-to-one oracle, distinct-input collisions, k+√(N/k), BHT and matching lower bound. Engineer: distinct inputs with f(x)=f(y), marked fraction k/N, BHT upper/lower bound and classical birthday comparison. Added omitted lower bound/name/scale in kid and student. Word counts K133/S131.
2. Standalone answer names BHT, method, promise, exponent and optimality.
3. k+O(√(N/k)) balances at k≈N^(1/3); two-to-one promise, bounded error, oracle access; storage/coherent lookup excluded. BHT original: https://arxiv.org/abs/quant-ph/9705002 ; Shi lower bound (published joint Aaronson and Shi 2004): https://arxiv.org/abs/quant-ph/0112086 . Upper and lower bound agree.
4. Lab is ideal Grover search for partners to an explicit classical table of k=1,2,4,8 in the 16-input oracle f(x)=floor(x/2), j=0…4 rounds. Intro now states limits plus overshoot. GateLab labels probability and simulated fresh shots separately. Added table setup query row and relabeled “Oracle queries” as “Grover marking calls,” because setup and compute/uncompute are not represented by that count.
5. New independent test constructs table predicate by equality search, explicit sign oracle and 16×16 diffusion matrix, multiplies through every stage at all 20 settings and checks complex state/target list/table setup/marking-call labels.
6. Myth correctly distinguishes a 2-to-1 promise from an arbitrary single duplicate; truth now gives N^(2/3) element-distinctness scale.

## condensed-matter
1. Scope: “Simulate magnets and the Fermi-Hubbard model, statics and dynamics; a likely first useful target.” Kid: tiny magnets and interacting electron hopping model named Fermi-Hubbard, resting patterns vs motion, promising early application. Student: explicitly Heisenberg and Fermi-Hubbard, ground energies/correlations vs dynamics, promising targets. Engineer: full H=J(XX+YY+ZZ)/4, Hubbard hopping/onsite term, preparation and measurement for statics and time evolution for dynamics, qualified early usefulness. Fixed missing explicit Hubbard/statics/early-target items. K140/S127.
2. Answer explicitly names simulation, spin/Fermi-Hubbard, equilibrium and dynamics, early targets.
3. H's one-excitation block is −JI/4+JX/2, ideal exchange sin²(Jt/2), local mapped simulation polynomial in system size/time/inverse accuracy; state prep and observables have additional costs. Primary evidence for promising target: https://arxiv.org/abs/1507.08969 (Hubbard variational tests), https://arxiv.org/abs/1902.10673 (fault-tolerant condensed-phase estimation).
4. EvolutionCurve uses simulation state for selected J=−1,0,1,2, t=0,.5,1,2,3 and analytic curve on [0,3]. Intro now matches ideal curve, not samples. Large Hubbard simulation is not implemented, explicitly limited to spin dynamics.
5. New independent singlet/triplet decomposition (energies −3J/4, J/4) predicts full complex four-component state for all 20 settings, not merely the printed probability.
6. Myth correctly rejects toy model proof of practical advantage.

## ctqw
1. Scope: “A walk driven by a graph's adjacency matrix used as a Hamiltonian; base for spatial search and glued trees.” Kid: table of links drives continuous wave; marked-room search and two joined branching networks/glued trees. Student: adjacency matrix=A Hamiltonian, exp(−itA), explicitly both applications. Engineer: undirected adjacency Hamiltonian, Schrödinger equation, simulation dependencies, both application links. Added missing glued trees/spatial search scope at lower depths and explicit adjacency in Engineer. K146/S120.
2. Answer names continuous-time quantum walk, adjacency-Hamiltonian and both applications.
3. i∂t|ψ⟩=A|ψ⟩, two-node amplitudes cos(t), −i sin(t). Graph efficient sparse access governs cost; no universal speedup. Primary applications: https://arxiv.org/abs/quant-ph/0209131 and https://arxiv.org/abs/quant-ph/0306054 .
4. WalkGraph displays disk area (not radius) proportional to ideal probability on path/cycle/complete simple graph, 2,4,6,8 vertices; t=0,.5,1,2,3. Updated intro to these actual ranges and no sampling; numerical Taylor propagation. For n=2, a simple cycle has one edge, same as path.
5. Independent dense spectral decomposition: sine eigenvectors for paths, discrete Fourier eigenvectors for cycles, uniform/orthogonal projector for complete graphs, all 60 combinations.
6. Myth valid: adjacency Hamiltonian is not a classical stochastic transition matrix; unitary exponential.

## data-encoding
1. Scope: “Put classical data into a circuit (basis, angle, amplitude encoding), and why loading cost matters.” Kid now explicitly names basis switches, angle dials, amplitude wave weights, normalization/scale and loading cost. Student: feature map, basis rounding, Y rotations, amplitude normalization, preparation and retrieval. Engineer: all three precise maps and costs, structured-vs-generic loading, readout. K128/S127.
2. Answer names all three maps and caveat that compact state is not cheap loading/readout.
3. Basis rounding to two bits; RY(a)|0⟩⊗RY(b)|0⟩, radians; (a|0⟩+b|1⟩)/√(a²+b²), a,b nonnegative nonzero norm. Arbitrary vector needs linear-size preparation in general, d feature angles O(d), efficient structured access may change cost. Feature map reference: https://arxiv.org/abs/1804.11326 .
4. EncodingComparison shows separate normalized states and ideal probability bars, six nonzero pairs within [0,1]. Intro now says ideal, no samples.
5. Independent full basis and product-rotation states plus unit-circle direction from atan2, all six pairs. Uses no state preparation helper from simulator.
6. Myth valid: logarithmic qubit count does not guarantee logarithmic-time arbitrary data loading.

## deutsch-jozsa
1. Scope: “Same test for n-bit functions: one query, where a sure classical answer needs 2^(n-1)+1.” Kid: many bits, all-same or half-and-half promise, one coherent query vs half the buttons plus one, off-promise caveat. Student: N=2ⁿ, exact promise and query counts, H/phase kickback and classical randomized distinction. Engineer: Walsh amplitude, exact deterministic query separation and oracle construction caveat. Fixed missing quantitative query comparison in kid and answer. K126/S133.
2. Answer names Deutsch-Jozsa, promise, quantum and exact classical query costs.
3. $A_z=N^{-1}\sum_x(-1)^{f(x)+x\cdot z}$; p(0)=1 constant or 0 balanced; off-promise can produce either. Exact deterministic proof: after N/2 identical replies, both promise options remain; next reply settles. Fixed-error random classical queries O(1). Modern exact circuit credited to Cleve et al. 1998, who distinguish it from original two-call DJ: https://arxiv.org/html/quant-ph/9708016v1 section 3.
4. GateLab input n=2,3,4, constant 0/1, parity, threshold half, only zero marked. Circuit shows one oracle; final input distribution and sampled shots separate, generic intermediate-state samples hypothetical. Intro now explicit.
5. Independent full outcome spectrum per truth-table case, verifying constant zero, parity all-ones, threshold high bit, uniform off-promise nonzero mass and oracle count, all 15 settings.
6. Myth valid: property test, not truth-table printing.

## deutsch
1. Scope: “Tell if a one-bit function is constant or balanced with one query instead of two.” Kid: two buttons same/different, one coherent vs two classical presses, Deutsch test. Student: four possibilities, helper and phase kickback, one vs two. Engineer: XOR deterministic and meaning, exact query comparison. Fixed missing explicit query count in kid and answer. K126/S123.
2. Answer names Deutsch, constant/ balanced one-bit Boolean function and 1 vs 2 exact query separation.
3. U_f reversible bit flip, minus-target eigenstate, final bit f(0)⊕f(1), three H gates starting |01⟩, not asymptotic speedup. Cleve et al. modern exact circuit source: https://arxiv.org/html/quant-ph/9708016v1 section 2 (original Deutsch had inconclusive output half the time).
4. GateLab all four truth tables, target stays minus, final distribution on input alone and sampling. Intro now exact, ideal vs sampled.
5. Independently specified full signed input/helper kets for all four tables; test exact amplitudes and one oracle stage.
6. Myth valid: XOR not both function values.

## differential-equations
1. Scope: “Solve linear and some nonlinear ODEs and PDEs by turning them into linear systems or simulation.” Kid: cooling and steps into one system or simulated motion; linear additive and certain more complex rules, space/time. Student: ODE/PDE, linear example, linear-system solver or simulation, selected nonlinear via expanded linear system, some PDE space discretization. Engineer: Euler lower-bidiagonal system, ODE, Carleman truncation and PDE discretization, stability and cost. Fixed absent nonlinear/PDE items and simulation route in kid. K134/S146.
2. Answer explicitly names all scope equation types and both reduction/simulation routes under assumptions.
3. y'=-ay, y(0)=1; Euler recurrence and O(h) global error on fixed interval, stability/conditioning/access/readout caveats. Quantum higher-order linear ODE precision bound: https://arxiv.org/abs/1701.03684 ; nonlinear restrictions: https://doi.org/10.1073/pnas.2026805118 and https://arxiv.org/abs/2202.01054 .
4. OdeComparison uses ordinary arithmetic and exact exponential, controls a=.5,1,2, n=2,4,8,16,32 and time [0,1]. All displayed point values classical. Intro distinguishes no quantum samples and gives actual range. Note that the visual component independently computes the same Euler recurrence.
5. Independent dense augmented system and Gaussian elimination for every time row and all 15 settings; exact value comparison; row tolerances permit six-digit display rounding.
6. Myth valid: full trajectory readout not free.

## discrete-log
1. Scope: “Shor's second algorithm: solve g^x = h, which breaks Diffie-Hellman and elliptic curve crypto.” Kid: backwards modular dial, Shor's other algorithm, reverse secret jumps, named DH/elliptic-curve security. Student: g^s=h, modulo r, Shor and both crypto targets, corrected coset vs mixed label discard. Engineer: h=g^s, F(a,b)=g^a h^-b, kernel and reconstruction; polynomial time and crypto under large fault-tolerant machine. Added missing target names and scope in kid/student. K136/S143.
2. Answer names Shor's discrete-log algorithm, exact equation, method and security impact.
3. For cyclic subgroup order r, kernel generated by (s,1), Fourier pair satisfies su+v=0 mod r; r prime and nonzero u yields s=-v/u. Efficient reversible group operations and QFT needed, generic classical lower bound vs no proven explicit separation. Shor source https://arxiv.org/abs/quant-ph/9508027 ; 2017 P-256 estimate 2,330 logical qubits, ~1.26e11 Toffoli gates verified directly in §1.0.7 https://arxiv.org/abs/1706.06752 (not demonstrated attack, physical qubits, or latest resource estimate).
4. GateLab r=3,5,7, s=0,1,2, ideal Fourier probability from zero coset, simulated samples of ordered frequencies, recovery relation for nonzero u. Intro updated to actual options and distinction. Tiny finite-group character sums are not an implementation of cryptanalysis.
5. Independent finite-field cyclic groups with genuine modular generators, evaluates F(a,b) for every pair then Fourier-transforms conditional labels and sums over all labels, all nine settings.
6. Myth valid: modular group discrete logs differ from real logs.

## early-ft-qpe
1. Scope: “Energy estimates with short circuits and one ancilla, using many runs and classical signal processing.” Kid: energy sets rotation rate, one extra measuring qubit reused for short tests, averages and classical fit. Student: single ancilla many shorter Ramsey runs, X/Y means and energy formula, multiple-time classical fitting context, overlap and noise. Engineer: phase-energy relation, Ramsey probabilities, weighted signal, one ancilla, sample costs, Fourier filter and least-squares estimator with limitations. Fixed absent energy target and actual sample distinction in kid and answer; added precise named algorithms and assumptions. K141/S143.
2. Answer names early FT QPE, energy target, shorter circuits, one ancilla, repeated runs and classical processing.
3. U=e^(-iHτ), φ=−Eτ/(2π) mod 1, spectral interval to avoid aliasing, X+iY mean=⟨ψ|U^k|ψ⟩. Single setting k costs k base evolutions by repetition, mean error η at fixed confidence uses O(η^-2) shots. Lin/Tong 2022 (https://arxiv.org/abs/2102.11340, Corollary 3) total evolution inverse precision up to logs at fixed positive overlap bound/confidence. Ding/Lin 2023 (https://doi.org/10.1103/PRXQuantum.4.020331) maximum time δ/ε with smaller prefactor at high starting overlap or suitable filtering, total inverse-precision up to logs. Idealized controlled evolution, preparation and noise explicitly separate.
4. GateLab eigenphase .11,.25,.375,.7; power 1,2,4,8,16; X/Y, ideal probabilities/mean, simulated ±1 outcomes/empirical mean/ideal standard error. Intro revised. Not a noise model or full robust estimator.
5. Independent phase repeated multiplication followed by H or S† then H basis measurement, all 40 choices; checks both outcome probabilities and displayed mean.
6. Myth valid: reduced circuit depth not free precision.

## element-distinctness
1. Scope: “Decide if any two of N items are equal in about N^(2/3) queries with a walk on the Johnson graph.” Kid: cards with any duplicate, one-swap graph named Johnson, Ambainis and million→ten thousand query growth. Student: r-subsets and query cache, marked fraction, Johnson graph and N^(2/3). Engineer: Ambainis, one-pair mark fraction, Johnson gap and optimal query complexity for arbitrary list. Fixed missing named graph/exponent at kid depth. K150/S128.
2. Answer names Ambainis Johnson-graph walk, decision, exponent and optimality.
3. ε=r(r-1)/(N(N-1)), nonlazy gap δ=N/[r(N−r)], MNRS bound O(S+1/√ε(U/√δ+C)); S=r, U=O(1), C=0 queries, choose r∼N^(2/3). Laziness changes constants; cached check incurs time. Primary: https://arxiv.org/abs/quant-ph/0311001 ; https://arxiv.org/abs/quant-ph/0608026 ; https://arxiv.org/abs/quant-ph/0112086 .
4. SubsetMarks classically enumerates marks on eight items with r=2..6 and pattern all distinct/one/two disjoint pairs. Intro now clearly says not quantum simulation; no samples/edges shown; exact gap shown for nonlazy chain only.
5. Independent bitmask enumeration and explicit neighbor graph, verify degree/counts/fraction for all 15 settings; numerically estimate lazy spectral gap via converged projected power iteration and compare converted nonlazy gap.
6. Myth rejects borrowing collision's N^(1/3) under many-collisions promise; now states correct N^(2/3).

## Verification and limits
- New test suite: `node --test src/lib/sims/algorithms-round3-b2.test.ts`: 10/10 pass.
- Focused test command with new suite + algorithms-{search,fourier,simulation,applications,ui}.test.ts: 123/123 passed (audit-b2-focused.log). Existing custom UI mock executes all slider/control combinations but is not browser layout verification.
- Shared all-90 coverage suite executed during parallel edits. All-labs check passed; global prose standard initially failed only on otoc-echoes 153 student words, then later only on quantum-walks 152 student words, both owned by peers. Reported to root; rerun globally after all agents settle. Explicit word counts on own ten all pass 80–150 at each Kid/Student depth.
- No full build or live browser QA run by this agent to avoid races with peers; root handles final integrated checks. No mathematical simulator discrepancies under tested inputs. Toy models do not establish speedup, hardware noise behavior or empirical algorithm resource estimates.
