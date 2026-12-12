# self-testing: independent scientific audit

Audit by GPT, 2026-12-04, [#61](https://github.com/alinademi/quantum-algos/issues/61), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Exact maximal CHSH certifies state and measurements up to local isometries. Required Needs: tsirelson. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/self-testing.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/self-testing.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/self-testing.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX / simulator | Type | Status |
|---|---|---|
| 2–6,16–22,28–32,40–62: true CHSH maximum gives extracted Φ+, on-state measurement action, junk | Separate tensor factors, free inputs, quantum reflections | PROVEN A |
| 22,34,48: i.i.d. is a statistical model not exact hypothesis | Fixed distribution | PROVEN by exact proof; sim verdict contradicts it, FALSE [#495](https://github.com/alinademi/quantum-algos/issues/495) |
| 32,68,72–75; sim devices/stats | 16 exact conditional probabilities and five modeled devices | PROVEN B; 5 settings, 4 invalids; Guess index 1 |
| 34,64–66: robust bounds, histories, 2.11 threshold | Extractability metric with exact score | SOURCE-VERIFIED Kaniewski analytic bound; independent quantitative theorem and history unresolved [#499](https://github.com/alinademi/quantum-algos/issues/499) |
| 68: all finite-dimensional pure bipartite entangled states self-testable and one-inequality question attributed to 2017 paper | General theorem, historical scope | UNRESOLVED proof and historical source [#499](https://github.com/alinademi/quantum-algos/issues/499) |

## A. Independent exact rigidity

The SOS square in :53 follows from A_x²=B_y²=I and commuting sides; vanishing expected sum forces P_iψ=0. Write Z_A=A0, X_A=A1; define Z'_B=(B0+B1)/√2 and X'_B=(B0−B1)/√2. They match Alice on ψ and square to I on ψ. Let Z_B and X_B be their signs via functional calculus (assign +1 on null subspace). Since (Z'_B²−I)ψ=0, sign agrees with Z'_B on ψ, similarly X. On the support of Bob's reduced state, these operators are reflections; support invariant because Z_Bψ=Z_Aψ, X_Bψ=X_Aψ and Alice's are unitaries. By the same reasoning Alice's support invariant. Applying cross-party commutation to the relations gives {Z_A,X_A}ψ={Z_B,X_B}ψ=0, implying anticommutation on reduced supports (Schmidt decomposition, including purification). Thus X maps +Z eigenspace unitarily onto −Z eigenspace. Map v_+ to |0⟩v_+ and v_- to |1⟩Xv_-; orthogonality and norm preservation give isometry (extend to unused subspace with additional junk). Then Z and X act as Pauli Z,X on the extracted qubits. Z_Aψ=Z_Bψ enforces joint support |00⟩,|11⟩; X_Aψ=X_Bψ forces their junk vectors equal. Normalization gives Φ+⊗ξ; B0,B1 act as (Z_B±X_B)/√2 on ψ by original relation. Dilation of general binary POVM contractions to reflections as in Tsirelson preserves statistics. No repeated-round hypothesis appears. This also proves the on-state anticommutation and eigenvalue diagnostics. Šupić–Bowles [1904.10042](https://arxiv.org/abs/1904.10042), §§3,4 source body.

## B. Independent readouts and contradiction

For binary outcomes signs u,w, P=(1+u⟨A⟩+w⟨B⟩+uw⟨AB⟩)/4. On Φ+, E00=E01=E10=1/√2,E11=−1/√2 and marginals unbiased, hence (1±1/√2)/4≈.4268,.0732. Singlet sign swap in XZ plane restores all these; extra unmeasured normalized junk factors out; overlap singlet/Φ+ zero. Product |00⟩ measured Z always outputs 00, S=2. Partial cos30°|00⟩+sin30°|11⟩ has local z=.5, T=diag(√3/2,−√3/2,1); Bob optimum cos ξ=2/√7, sin ξ=√3/√7, S=2√(1+3/4)=√7; optimum from orthogonal sum/difference axes and top two eigenvalues of TᵀT. For each setting use above probabilities, anti norms 0 for Alice, 2|cos2ξ| for Bob, residual from 2cosξ ZZ+2sinξ XX−2√2I. Independent checker confirms all 16, norms, overlap and differences for every device. Exact score below threshold cannot certify perfect Φ+ because noisy state can realize each allowed S in [−2√2,2√2]. At |S|≤2 score alone is compatible with convex mixture of deterministic extremes.

P2 contradiction: self-testing.ts:91–94 near-bound verdict explicitly says exact self-test assumes i.i.d.; MDX :3,34,48 says no. Remove i.i.d. from theorem verdict; preserve statistical caveat. [#495](https://github.com/alinademi/quantum-algos/issues/495).

## C. Robustness and scope

Kaniewski [1604.08176](https://arxiv.org/abs/1604.08176), CHSH extractability bound section, operator inequality with threshold (16+14√2)/17≈2.1058 and fidelity maximized over local channels, read. Product output maximum 1/2 by Schmidt decomposition; bound better above threshold. Independent reconstruction of operator inequality and O(ε^1/4) vector-norm estimate plus arbitrary-dimensional pure-state theorem outstanding [#499](https://github.com/alinademi/quantum-algos/issues/499); source verification is not theorem proof. Mayers–Yao [quant-ph/0307205v3](https://arxiv.org/abs/quant-ph/0307205v3) theorem, three observables; Šupić–Bowles §§5,7, Table 2 for review. Distinguish historical open-at-publication from current claim. No experimental data is asserted.

Disposition: FIX [#495](https://github.com/alinademi/quantum-algos/issues/495), proof gates [#499](https://github.com/alinademi/quantum-algos/issues/499). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #61)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`, including FALSE row 2 and UNRESOLVED rows 4–5. Its batch links point at the moving branch `issue-413-batch-17-evidence`; read them at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17.md) (with the [2026-12-06 follow-up](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-followup-2026-12-06.md)).

**Repairs and dependencies merged.**

- #495 (closed; commit `49847970`, merge `eb3896e5`; record [chsh-exact-assumptions-495.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/chsh-exact-assumptions-495.md)): the exact-score verdict no longer lists i.i.d. rounds as a hypothesis. Closes ledger row 2 and the reviewer's first finding.
- #499 (closed; commits `f40d4754`, `0dd7417f`, merge `15a44b2b`; record [self-testing-499/README.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/self-testing-499/README.md), [kaniewski.py](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/self-testing-499/kaniewski.py)): independent proofs of exact extraction (§1), O(√ε) norm robustness (§2), the Kaniewski operator inequality by an exact Bernstein certificate (§3) and the pure-state extraction for every finite Schmidt rank (§4); lesson lines 34, 64, 66, 68, the partial-pair verdict and `docs/curriculum.md:319` corrected. Closes rows 4–5. CGS measurement identification and RUV sequential rigidity are reported research theorems under #526, at the source locations below.
- These are the only commits to `self-testing.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`.

**Re-verified on the candidate (current lesson lines).** Numbers re-derived here with `python3 -I`, not copied.

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `ts:89` exact-score verdict: "quantum tensor-product realization, separate devices that cannot communicate, and free inputs ... No i.i.d. rounds are required for the exact theorem"; `mdx:48` "single quantum probability distribution and assumes no repetition"; RUV "Appendix B.2, Theorem B.5" | PROVEN; SOURCE-VERIFIED (RUV) | #495 §1–2: the SOS proof uses one state and one conditional distribution; no trial law appears. RUV v1 PDF p. 8: §B.2 "Main rigidity theorem", Theorem B.5 (sequential CHSH). |
| 2b | `ts:90` partial verdict "The CHSH value alone does not identify the state; the full table ... can carry more information"; `ts:91` "S is at most 2: this device has a local deterministic table" | PROVEN | Partial pair θ = 30°: S = 2√(1+sin²60°) = √7 ≈ 2.645751. Its table is the tilted-CHSH maximum at α = 2cos60°/√(1+sin²60°) = 2/√7 ≈ 0.755929 (#499 §4–5), so the old "other devices might give them too" was wrong for the full table. Product device: all Z on \|00⟩ gives p(00\|xy) = 1 for every xy, a deterministic local table, S = 2. |
| 1 | `mdx:62` "a local swap-gate isometry extract[s] a qubit on each side ... qubits are in \|Φ⁺⟩ and the measurements are Z, X and (Z ± X)/√2" | PROVEN | #499 §1: V_i = \|0⟩⊗P₊ + \|1⟩⊗X_iP₋ is an isometry and gives Vψ = (\|00⟩+\|11⟩)v with ‖v‖ = 1/√2. |
| 4 | `mdx:34` "One historical bound (Kaniewski 2016, Proposition 1) ... above about 2.11"; `mdx:66` "0 < ε < 1 ... (2012, Theorems 1–2) ... O(ε^(1/4)) ... Kaniewski (2016), Proposition 1 ... finite-dimensional devices ... S > (16 + 14√2)/17 ≈ 2.11" | PROVEN; SOURCE-VERIFIED | s = (4+5√2)/16, m = −(1+2√2)/4: s·2√2 + m = 1 and sS + m = 1/2 at S = (12+8√2)/(4+5√2) = (16+14√2)/17 ≈ 2.105823. #499 §3 certificate. Kaniewski v3 PDF p. 3, Proposition 1 and Eqs. (6), (10). MYS v1 PDF p. 2 Theorem 1, p. 3 Theorem 2 "where 0 < ε < 1", ε₂ = 4(ε√2)^(1/4). Šupić–Bowles v4 PDF p. 25 Table 2, p. 26 Eq. (54). Worked example `mdx:32`: E = 1/√2 ≈ 0.707107, S = 2√2 ≈ 2.828427, (1 ± 1/√2)/4 = 0.426777 / 0.073223, agree 0.853553 (unchanged). |
| 5 | `mdx:68` "every pure bipartite entangled target state of Schmidt rank d ... three settings on Alice's side, four on Bob's and d outcomes ... (Coladangelo, Goh and Scarani 2017, Theorem 1) ... Their 2017 conclusion asked whether a family of Bell inequalities could do this" | PROVEN (state part); SOURCE-VERIFIED (measurement part, history) | #499 §4 state extraction by telescoping tilted blocks. CGS v2 PDF p. 4 Theorem 1: correlations in C_{3,4,d,d}; §VI for the dated question. |
| 3 | `mdx:64` "[Mayers and Yao (2004), Theorem 1] ... three measurements per side, equivalent by a common basis rotation to Z, X and (Z + X)/√2"; MYS "Theorems 1–2" | SOURCE-VERIFIED | Mayers–Yao v3 PDF pp. 3–4: bases at angles −π/8, 0, π/8 and Theorem 1. Polarization angles −π/8, 0, π/8 are Bloch angles −π/4, 0, π/4 in the X–Z plane; a common rotation by π/4 gives 0, π/4, π/2, that is Z, (Z+X)/√2, X. |

**Source manifest (new, scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence; Šupić–Bowles is CC BY 4.0 but not committed); re-fetch from the URL. Every PDF body is byte-identical to the #499 [sources.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/self-testing-499/sources.md) row, and the Šupić–Bowles and Mayers–Yao rows match the issue-413 manifest at `6dcbe8a2`. Text read with macOS PDFKit.

| Key | URL opened | Version | HTTP, bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| supic-2020-selftesting (reader pick and lesson link) | https://quantum-journal.org/papers/q-2020-09-30-337/pdf/ (lesson `#page=7`); article page 200, 337680 bytes | Quantum 4, 337 (2020), 62 pages | 200, 3678760 | `9c058ac0fdfbf613c6d33a09521c746e0f5ce9d862da100c8ebcc2f7e8c973c1` | Title "Self-testing of quantum systems: a review" | PDF p. 7 Definition 1; §3.2; §4; Table 2 p. 25; Eq. (54) p. 26 |
| supic-2020-selftesting (arXiv) | https://arxiv.org/pdf/1904.10042v4 | arXiv v4 | 200, 3674355 | `0ef661e94910d1c0ebf329af5852f8e8d1e6fc6860f956f351f178764c965a4a` | arXiv id | same sections |
| mayers-2003-selftesting | https://arxiv.org/pdf/quant-ph/0307205v3 (abs v3 200, 39098 bytes, `6644f8bb…`) | arXiv v3 (latest) | 200, 175808 | `7c803791b0a672a2495337daff646fa57e083d312e826ec9c585b4175c3f6f18` | Title "Self testing quantum apparatus" | PDF pp. 3–4 bases −π/8, 0, π/8; Theorem 1 |
| mckague-2012-singlet | https://arxiv.org/pdf/1203.2976v1 (abs 200, 40294 bytes) | arXiv v1 (latest) | 200, 164746 | `edc2d577998f038fd989f777ac9e7d134ad2c14c67ccc55085721c69ea57ce64` | Title "Robust Self Testing of the Singlet" | PDF p. 2 Theorem 1; p. 3 Theorem 2, 0 < ε < 1 |
| kaniewski-2016-bounds | https://arxiv.org/pdf/1604.08176v3 (abs 200, 42685 bytes) | arXiv v3 (latest) | 200, 658960 | `c383dd623eb693172bdea69d5b33901933f82796f88404cb3b1aa1271f99c93f` | Title "Analytic and nearly optimal self-testing bounds for the Clauser-Horne-Shimony-Holt and Mermin inequalities" | PDF p. 3 Proposition 1, Eqs. (6), (10), threshold (16+14√2)/17 |
| coladangelo-2017-pure | https://arxiv.org/pdf/1611.08062v2 (abs 200, 41138 bytes) | arXiv v2 (latest) | 200, 1201766 | `10b8002bdc2958596b2a9d50fc7a0de466beeae710d3ca00bfc2d5d2589aaa13` | Title "All Pure Bipartite Entangled States can be Self-Tested" | PDF p. 4 Theorem 1 (C_{3,4,d,d}); §VI |
| reichardt-2013-classical | https://arxiv.org/pdf/1209.0449v1 (abs 200, 40031 bytes, `287275ca…`) | arXiv v1 (latest) | 200, 1163800 | `933719514a85f45c9841b04513fe741caf0836e2a3f5e44fee911d3768fa489d` | Title "Classical command of quantum systems via rigidity of CHSH games" | PDF p. 8 §B.2, Theorem B.5 |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/self-testing.test.ts`: 13/13 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; #495 and #499 each recorded build and 4-width browser runs on their candidates (records above).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, self-testing)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `self-testing` (batch 17): None.
