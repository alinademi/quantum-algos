# tsirelson: independent scientific audit

Audit by GPT, 2026-12-04, [#62](https://github.com/alinademi/quantum-algos/issues/62), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Quantum CHSH ceiling and why no-signaling alone is insufficient. Required Needs: bell-test. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/tsirelson.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/tsirelson.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/tsirelson.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| Pinned MDX | Type / hypotheses | Status |
|---|---|---|
| 2–6,16–22,28–34,52–60: local, quantum, nonsignaling maxima and game win | Uniform inputs, separate labs, binary outputs | PROVEN A |
| 36–44,62–68: B² identity, spectrum, norm, equality anticommutation | Hermitian reflections, cross-commutation | PROVEN A; general POVM extension needed [#489](https://github.com/alinademi/quantum-algos/issues/489) |
| 44,70: dial/Bloch relation, optimum for fixed angle and noisy pair | Nontrivial spin measurements; v∈[0,1] | PROVEN B with scope correction; unrestricted optimum claim FALSE [#489](https://github.com/alinademi/quantum-algos/issues/489) |
| 70: entangled iff v>1/3; violation iff v>1/√2 | Two-qubit isotropic family | PROVEN B |
| 72: IC, postquantum boxes, ML, NPA hierarchy/commuting limit | Historical and mathematical | PR random access counterexample PROVEN C; further source results not independently proven [#490](https://github.com/alinademi/quantum-algos/issues/490) |
| 72: 2026 generalized IC characterizes 2-2-2 correlations | Attributed preprint | SOURCE-VERIFIED arXiv:2609.10508v1 Thm 1 and App A; no independent proof |
| 74,78–81; sim 20–108 | Ideal calculator and PR table, no shots | PROVEN A–C; 35 settings, 7 invalid, Guess 45° |

## A. CHSH

Deterministic products a_x,b_y∈{±1}: B=a0(b0+b1)+a1(b0−b1), one bracket zero and other ±2. Mixtures preserve |S|≤2. Quantum square expands diagonal terms A_x²(B0±B1)² summing 4I and cross terms −[A0,A1][B0,B1]. Commutator operator norm ≤2, so |trρB|≤||B||≤√8. General binary POVM observable T=E0−E1 is Hermitian contraction; extend each locally to reflection [[T,√(I−T²)],[√(I−T²),−T]], with input embedded in first block. Thus no additional strategy exceeds bound. At equality ||(B∓2√2)ψ||=0. SOS 2√2I−B=(P0²+P1²)/√2 gives (B0±B1)ψ/√2=A_{0,1}ψ and squaring gives anticommutator zero on ψ. Reverse for Alice using B0ψ=(A0+A1)ψ/√2. PR model uniform over two parity-compatible outputs gives both marginals 1/2, each correlation (−1)^{xy}; S=4; actual game win =average (1+(−1)^{xy}E_xy)/2=.5+S/8. Bell measurements achieve quantum strict separation.

## B. Dial and noisy-state exact range

Pauli algebra (a·σ)(b·σ)=a·b I+i(a×b)·σ, comm size 2|a×b|. For nontrivial qubit reflections, B²=4I+4(a×a')·σ⊗(b×b')·σ; eigenvalues 4±4sinφ sinψ for angles in [0,π]. B anticommutes with a Pauli perpendicular to Alice axes on Alice, hence signs symmetric; max is 2√(1+sinφ sinψ). For Φ+ and real XZ axes correlation cos2(a−b); Bob along sums/differences gives S=2v(cos δ+sin δ) for 0≤δ≤90°; extremes 2v and 2√2v, win as above. More generally Φ+ correlation T=diag(1,−1,1) orthogonal; optimize each Alice vector aligned with T(b0±b1), then ||b0+b1||+||b0−b1||≤2√2, attainable. White noise vanishes only for traceless observables. Counterexample to unrestricted optimum on noisy state: v=.5, all observables I gives S=2>√2. If at least one observable is trivial, that party's measurements commute and bound 2 holds; global optimum max(2,2√2v). Same violation threshold. Partial transpose of Φ+ is F/2, min eigenvalue (1−3v)/4; at v=1/3 state is uniform mix of six paired Pauli eigenstates with Y flipped, and smaller v mix with I/4. This proves separability iff v≤1/3.

## C. Why no-signaling is not enough

Alice inputs x=u⊕w to PR, sends m=u⊕a, Bob uses y=k and outputs m⊕b=u⊕k(u⊕w), hence learns either bit, two accessible mutual-information bits for one communicated bit. The rest of :72 is not independently reconstructed: Brunner et al. [1303.2849v3](https://arxiv.org/abs/1303.2849v3), Sec II.A.3, V.C.1–2 body covers Q/NS, IC and ML/NPA. Gachechiladze–Miklin [2609.10508v1](https://arxiv.org/abs/2609.10508v1) Thm 1 and App A explicitly assert characterization given refined IC with correlated inputs and full transcript, not ordinary IC. Must retain preprint qualifier. Historical chronology and exact quantum IC proof/convergence require [#490](https://github.com/alinademi/quantum-algos/issues/490). The lab does not assert a physical PR device. Browser/test gates below.

Disposition: FIX wording/measurement scope [#489](https://github.com/alinademi/quantum-algos/issues/489); required independent advanced proofs [#490](https://github.com/alinademi/quantum-algos/issues/490). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #62)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written, including the FALSE unrestricted-maximum row against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link moves; read it at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits).

**Repairs merged.** These are the only commits to `tsirelson.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`.

- #489 (closed; lesson commit `2e278a08c8f063be8be86e7bcee4e0ac147dc335`, merge `856fc469`; record [repairs/489.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/repairs/489.md)): spin-axis vs all-binary CHSH maximum, local dilation for binary POVMs, lab labels "spin axes".
- #490 (closed; lesson commit `4bc2a9f521f26a2a9a9212393d31c8ed25d35093`, merge `d62b45fa`; proof [proofs/ic-npa-490.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/ic-npa-490.md), scientific PASS): ordinary IC, ML, NPA and the generalized-IC preprint scope at mdx:84.

**Re-verified on the candidate (current lesson lines).** Numbers re-derived with an independent pure-Python script (explicit 4×4 matrices from kets and Kronecker products, not the sim), all checks pass.

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `mdx:3` answer and `mdx:36` "A sharp measurement ... More general binary measurements obey the same final bound"; `mdx:70-80` dilation Ã = [[A, √(I−A²)], [√(I−A²), −A]] | PROVEN | Spectral calculus: √(I−A²) commutes with A, so Ã² = diag(A² + I − A², I − A² + A²) = I and the first-block compression is A. Numerically for a biased complex contraction (eigenvalues 0.3, −0.7, complex unitary): Ã² = I and compression = A to 1e-12. Separate auxiliary qubits keep cross-party commutation. |
| 3 | `mdx:82` "maximum for nontrivial spin-axis settings ... max(2, 2√2 v) ... all four observables I gives S = 2 even at v = 0" | PROVEN | Isotropic Φ⁺ state from matrices: spin S = 2√2 v = 0, 1.414213562, 1.697056275, 2, 2.828427125 at v = 0, .5, .6, 1/√2, 1; all-I gives 2 at every v. Grid over ±I and 288 spin axes on both sides: maximum ≤ max(2, 2√2 v) at v = 0, .5, .6, 1. Convex-combination step: eigenvalue λ ∈ [−1,1] = q(+1) + (1−q)(−1), score multilinear; a qubit reflection is ±I or traceless; with ±I the pair commutes, so 𝓑² = 4I. Threshold v > 1/√2 unchanged. Hall–Cheng 2109.09890v3 Eq. (9), PDF p. 4: S ≤ max{2, H(T)}. |
| 4 | `mdx:82` "entangled exactly when v > 1/3" | PROVEN | Unchanged; original section B. |
| 5 | `mdx:84` ordinary IC, PR random access, "when independent copies ... can be combined", ML strictly larger than Q | PROVEN | All 8 (u,w,y) and both a: Bob's G = u⊕y(u⊕w) is the chosen bit. f(z) = 1 − h₂((1+z)/2) ≥ z²/(2 ln 2) on a 1000-point grid; at E = 0.72 the nested sum (2E²)^k/(2 ln 2) first exceeds 1 at k = 10, finite as claimed. Full proofs in #490. |
| 6 | `mdx:84` "September 2026 preprint ... not yet peer reviewed ... correlators when the marginals are ignored, or ... unbiased marginals. It does not establish the full boundary of biased joint probabilities" | SOURCE-VERIFIED (preprint) / PROVEN separation | 2609.10508v1 Theorem 1 PDF p. 2, Theorem 2 PDF p. 3, Appendix A from p. 5. #490 biased witness: sum (1/4)log₂5 + (3/10)log₂3 > 1 since 5⁵·3⁶ = 2 278 125 > 2²⁰ = 1 048 576. |
| 7 | `mdx:90` Lab intro and notShown: "maximum over states for these four dials"; "fixed answers and general POVMs are not simulated" | PROVEN | Matches sim rows (`tsirelson.ts:83-87`); focused tests 10/10. |

**Historical original (owner rule).** Horodecki, Horodecki and Horodecki 1995 (Phys. Lett. A 200, 340, DOI 10.1016/0375-9601(95)00214-N) is credited in text without a reader link. Its logged-out DOI route goes to Elsevier (HTTP 403 in the #489 record); the body was not read. Following the owner decision on #485 (2026-12-11, [batch-16-historical.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/batch-16-historical.md)), this is recorded as a source-access gap, not a block. Legal route: the publisher page or a library subscription. The claim rests on the #489 proof and on free bodies: Horodecki et al. RMP 2009 (quant-ph/0702225v2) §III.B, PDF p. 14, Eq. (20), max |Tr(B_CHSH ρ)| = 2√M(ρ), and Hall–Cheng Eq. (9).

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence; other licences not established); re-fetch from the URL. Text read with macOS PDFKit. Every hash equals the one recorded in #489 or #490.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| brunner-2014-bell (lesson links, pick) | https://arxiv.org/pdf/1303.2849v3 | arXiv v3 | 200, 1443854 | `421c74c6caaf92333c8c69061fb1ff298f6717753d342d9cecbf09112478b38a` | Title "Bell nonlocality", arXiv id | §II.A.3 PDF p. 7; §V PDF p. 36; §V.C.1 PDF p. 38; §V.C.2 (macroscopic locality) PDF p. 39 |
| hall-cheng-2022-chsh (lesson link) | https://arxiv.org/pdf/2109.09890v3 | arXiv v3 | 200, 293379 | `f6c7b0e0c39f2825ee2a710eda14774cf927b56f885f3a23e1e244c439c30cae` | arXiv id, title | §3.1 Eqs. (8)–(9), PDF p. 4 |
| gachechiladze-2026-ic (lesson link, preprint) | https://arxiv.org/pdf/2609.10508v1 | arXiv v1 | 200, 421258 | `afe53608b67af130c34209790e93d0a98ad1fe1c089e3c044b8badc1d8b65f26` | arXiv id, title | Theorem 1 PDF p. 2; Theorem 2 PDF p. 3; Appendix A PDF p. 5 |
| horodecki-2009-entanglement (support for the 1995 credit) | https://arxiv.org/pdf/quant-ph/0702225v2 | arXiv v2 | 200, 2438489 | `b2fd1c1dde109b7b33a8a93105064d20ec911e59e97752f9a572aa3b83975080` | arXiv id | §III.B PDF p. 14, Eq. (20) |
| cirelson-1980-chsh (credit) | https://ma.huji.ac.il/~ohadfeld/Tsirelson/download/qbell80.pdf | scanned original, 8 pages | 200, 974323 | `0f2168e891980476522c87b25a8e50b40eb9185bdedb3a66ae0bbe5ef4549071` | Same bytes as #489 record | Image scan, no text layer here; Theorem 1 PDF p. 2 read in #489 |
| pawlowski-2009-ic (credit) | https://arxiv.org/pdf/0905.2292 | arXiv v3 | 200, 2246526 | `579fa3d3458930dec1cf182de551b85d9ebad68c005cfe2004b0eb09d7f71ba6` | Same as #490 | pp. 2–5 per #490 |
| navascues-2008-hierarchy (credit) | https://arxiv.org/pdf/0803.4290 | arXiv v1 | 200, 550866 | `a50e5ff8d4b15e8590e78d19d3d22b1ab07accaa67c0478bd0283d6a040d3b18` | Same as #490 | Theorem 8 p. 13 per #490 |
| navascues-2009-glance (credit) | https://arxiv.org/pdf/0907.0372 | arXiv v1 | 200, 481807 | `f1a2298c565e6eb852bc1c64367a1090e7582e9a306953f2c65cc4382471f978` | Same as #490 | pp. 2–3, 6 per #490 |
| cavalcanti-2010-ml (credit) | https://arxiv.org/pdf/1008.2624v2 | arXiv v2 | 200, 1196154 | `3e63a3718d83ceaa9a25a61acbe0cccbadb3f1fb55c0e06d5f3f16bf75b5011c` | Same as #490 | pp. 2–4 per #490 |
| aaronson-2018-qclec (pick) | https://www.scottaaronson.com/qclec.pdf#page=108 | lecture notes PDF | 200, 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Contents entry "14.1.3 Tsirelson's Inequality ... 108" | PDF p. 108 heading §14.1.3 |
| watrous-2025-understanding (pick) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game#case-by-case-analysis | live HTML | 200, 2222786 | `063ac5b9bbb69ade4de1541642af3961040a89b9ee0fac974b263b84b36e44e8` | Page text "Tsirelson's inequality"; id `case-by-case-analysis` present | Anchor section. The batch 17 GET on 2026-12-04 got 403; logged out today it is 200. |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/tsirelson.test.ts`: 10/10 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; #489 and #490 each ran a 4-width browser check on these lesson bytes.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, tsirelson)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `tsirelson` (batch 17): None.
