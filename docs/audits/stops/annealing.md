# annealing — independent scientific audit (#85)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #85](https://github.com/alinademi/quantum-algos/issues/85); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L469](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L469): transverse mixing into Ising low-energy candidate, D-Wave approach. Needs: qubit. Read pinned [src/content/stops/annealing.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/annealing.mdx), [src/lib/sims/annealing.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/annealing.ts), [src/lib/sims/annealing.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/annealing.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: ground gap/endpoint degeneracy vs adiabatic promise; matched empirical benchmark.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| annealing-01 | Low-energy Ising solution candidates, no guarantee of optimality or general speedup (2–6,16,24,38–40) | Device/restricted optimization, not universal model | **SOURCE-VERIFIED** | Kadowaki, Hauke, Preskill; P1–P2 |  |
| annealing-02 | Spin s=(-1)^b, Ising energies and diagonal operator, example J=2 opposite states tied (16,22,30–36; sim) | Real fields/couplings, lab integer bounds | **PROVEN** | P1 explicit eigenvalues, all 6859 combinations |  |
| annealing-03 | Transverse-field mixer, initial \|+⟩^n, final ground measurement gives minimizer (24,38) | A(0)>0 B(0)=0; A(1)=0 B(1)>0 | **PROVEN** | P1 eigenbasis and ground space |  |
| annealing-04 | Smooth isolated nondegenerate path positive gap follows ground in adiabatic limit; not degenerate/noisy guarantee (6,24,38) | Finite dimensional, smooth family, uniform positive gap | **PROVEN** | P2 integration by parts with gap and bounded derivatives |  |
| annealing-05 | General ideal adiabatic/circuit polynomial equivalence (24,40) | Universal constructed paths, not annealer | **UNRESOLVED** | Aharonov et al. theorem body, history-state attempt and reverse direction P3; existing #434 | #434 (not duplicate) |
| annealing-06 | D-Wave flux qubits, coupling/temperature, tunneling may aid barriers (16,24,38) | Architecture source, runtime not inferred | **SOURCE-VERIFIED** | Hauke §§2.1–2.2,4.1; tunneling is not generic algorithm guarantee |  |
| annealing-07 | Munoz-Bauza/Lidar 2025: QAC scaling better than PT-ICM for one 2D spin-glass family at ≥1% gap; fair matched total TTS (40) | Empirical finite-instance heuristic comparison | **SOURCE-VERIFIED** | 2401.07184v1 Fig.3/results and conclusion; no exact/general speedup |  |
| annealing-08 | Lab classical energy enumeration, no anneal evolution, all ties, Guess opposite (lab, sim) | Bounded integers, not real hardware | **PROVEN** | P1 and exhaustive checker |  |

## Independent argument and falsification

**P1.** Pauli Z eigenvalue on |b⟩ is (−1)^b, so ZjZk eigenvalue sjsk and diagonal H_P gives E(s) exactly. Diagonal ground space spanned by all minimizing strings, including degeneracy; measurement of any normalized state in it yields some minimizer. For two spins, spectrum (h0+h1+J,h0−h1−J,−h0+h1−J,−h0−h1+J); J=2,h=0 gives (2,−2,−2,2). All 19³ integer triples compared with direct formula and all tied strings, including zero Hamiltonian. Independent X eigenvectors |±⟩, energies ∓A, yield unique initial product |+⟩^n for A>0. End diagonal positive B preserves ground minimizers. No minimization speedup follows from enumerating four strings.

**P2.** Finite-dimensional smooth H(u), nondegenerate ground projector P and gap g>0 on compact path. In gauge ⟨0|0'⟩=0, differentiate eigen-equation (H−E0)|0'⟩=−(H'−E0')|0⟩; on Q remove ground with reduced resolvent R=Q(H−E0)^−1Q, norm ≤1/g, so P' bounded. Let adiabatic intertwining evolution add K=[P',P] to generator −iTH; it carries P(0) to P(u) since [K,P]=P'. Define X=R P' P+P P' R, with [H,X]=Q P'P−P P'Q=K. With bounded X,X' (smoothness and gap), Duhamel difference between usual and intertwining propagators is ∫ U† K U_A du. Differentiate U† X U_A = U†(X'+iT[H,X]+XK)U_A. Integration by parts bounds difference by (2 sup||X||+∫(||X'||+||XK||)du)/T. Thus leakage tends to zero, constants depend on gap/derivatives. Endpoint degeneracy in the lab example does not satisfy simple nondegenerate hypothesis. Open-system annealer not covered; runtime may be huge if gap small.

**P3 (open imported theorem).** History state Σ_t (U_t…U_1|ψ⟩)|t⟩/√(L+1); propagation terms penalize inconsistent neighbors. Conjugating by controlled prefix unitaries maps legal-clock propagation to a path Laplacian; gap inverse polynomial in clock length. But full Aharonov interpolation spectral gap, illegal clock sectors/input penalties and uniform synthesis need separate proof; prior #434 explicitly tracks these. Reverse digital simulation uses local product formula with error ∝T² commutator norm/r for r slices (plus schedule discretization), polynomial under locality/norm/time/smoothness precision promises. This is not a full equivalence proof, and no implication for restricted D-Wave optimization.

**P4.** Matched target quality and success probability: if per-shot success q, repetitions needed ceil(log(1−P)/log(1−q)) for independent trials, with q=0 impossible, q=1 one trial. Include preparation/encoding/etc in total time; approximate vs exact quality matters. Finite empirical fit for 2D degree-five spin glasses and gap ≥1% does not establish asymptotic speedup or comparison to all classical algorithms.

## Primary source body locations (checked 2026-12-04)

- Kadowaki & Nishimori, *Quantum annealing in the transverse Ising model*, PRE 58 (1998), cond-mat/9804280v1, Hamiltonian and simulations.
- Hauke et al., *Perspectives of quantum annealing: methods and implementations*, RPP 83 (2020), 1903.06559v1, §§2.1–2.2,4.1; Preskill 1801.00862v3 §6.3.
- Aharonov et al., *Adiabatic quantum computation is equivalent to standard quantum computation*, SIAM J. Comput. (2007), quant-ph/0405098v2, Theorem 1/history-state and gap construction. Existing #434 for unresolved proof.
- Munoz-Bauza & Lidar, *Scaling advantage in approximate optimization with quantum annealing*, 2401.07184v1, figures/results and conclusions, ε≳1%, specific PT-ICM comparator; dated 2025 publication, preprint body inspected.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **6859** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared integer fields and coupling, bit ordering, minimum/all tied minima labels and classical-demo/no-dynamics scope.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** Ising and scoped adiabatic limit proven; universal equivalence proof still explicitly open #434. Pending independent review; no self-approval or unconditional release PASS.
