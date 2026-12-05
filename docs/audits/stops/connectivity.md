# connectivity — independent scientific audit (#82)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #82](https://github.com/alinademi/quantum-algos/issues/82); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L447](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L447): grid, heavy-hex, all-to-all ions, moving atoms and SWAP cost. Needs: native-gates, toffoli. Read pinned [src/content/stops/connectivity.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/connectivity.mdx), [src/lib/sims/connectivity.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/connectivity.ts), [src/lib/sims/connectivity.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/connectivity.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: count vs runtime, fixed path vs global routing optimality.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| connectivity-01 | Graph edges specify allowed direct interactions; grid/heavy-hex/ions/moving atoms (2–6,16,22,30,38) | Ideal undirected static graph; hardware exceptions | **SOURCE-VERIFIED** | Chamberland graph/device discussion, Linke and Bluvstein demonstrations |  |
| connectivity-02 | Grid q0→q6 length3, 2 keep/4 restore SWAP, 13 CNOT; heavy cell path6/10 restore, all-to-all one (24,38) | Given route rule, both CNOT directions | **PROVEN** | P1–P2; all ordered distinct site pairs |  |
| connectivity-03 | d−1 and 2(d−1), SWAP=CNOTab CNOTba CNOTab, total 6(d−1)+1 (30–36) | Particular method, not global optimum | **PROVEN** | P1 reversible basis action; cost formulas |  |
| connectivity-04 | Grid Manhattan, isolated hex cycle with inserted sites, complete graph, larger heavy hex degree 3 (38; sim) | Specified model graphs | **PROVEN** | P2 coordinate/ring proof, 396 cases +36 rejected |  |
| connectivity-05 | Lower degree can reduce collisions/crosstalk; ion all-to-all, atom transport, no runtime guarantee (16,22,24,38) | Device and layout-specific data | **SOURCE-VERIFIED** | Chamberland, Linke, Bluvstein body; routing trade-offs |  |
| connectivity-06 | No copying unknown state; routing cost not timing or optimal circuit (16,24,36,38; lab) | Unitary SWAP, code graph model | **PROVEN** | P1 and no-cloning inner product argument |  |

## Independent argument and falsification

**P1.** CNOTab, CNOTba, CNOTab maps bits (a,b)→(a,a⊕b)→(b,a⊕b)→(b,a), unitary equivalence by linearity. For path v0…vd, apply d−1 SWAPs on successive prefix edges so original control reaches v_(d−1) and target untouched. CNOT there followed by inverse permutation returns every wire and is exactly desired CNOT, by conjugation. d−1 and doubled count are for this method, not a lower bound on all circuits. A direct edge needs no swap. Bidirectional CNOT decomposition costs three per swap, so restore 6(d−1)+1. Quantum no-cloning: if a unitary copied distinct nonorthogonal states, inner product a would equal a², impossible when 0<|a|<1.

**P2.** In 3×4 grid each edge changes a single coordinate by one, so distance at least Manhattan; monotone row+column path attains it. q0=(0,0),q6=(1,2): d=3, costs 2/4/13. In isolated subdivided hex perimeter, two arcs have lengths |p−q| and 12−|p−q|; shortest is min, opposite 6 and restore10. Complete graph has d=1. Independently verify adjacency, unique path, endpoints and these formulas for all 396 ordered distinct pairs across graphs and reject 36 equal-site choices. Actual physical gate times, transfer overhead, crosstalk, error and parallelism cannot be derived from these counts. No hidden demand for optimal global routing.

## Primary source body locations (checked 2026-12-04)

- Chamberland et al., *Topological and subsystem codes on low-degree graphs with flag qubits*, PRX 10 (2020), 1907.09528v2, introduction and heavy-hex Fig.1.
- Linke et al., *Experimental comparison of two quantum computing architectures*, PNAS (2017), 1702.01852v1, Fig.1, five-qubit chip vs trapped-ion connectivity.
- Bluvstein et al., *A quantum processor based on coherent transport of entangled atom arrays*, Nature 604 (2022), 2112.03923v1, Fig.1 transport between layers, Rydberg gates. These are experimental systems, not universal speed comparisons.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **396** valid settings, Guess answer **2** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared all graph labels, q indices, choice of different sites, path, restore/leave counts and resource-model disclaimer; no runtime metric.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed defect; routing count correctly limited to the modeled construction. Pending independent review; no self-approval or unconditional release PASS.
