# bound-entanglement: independent scientific audit

Audit by GPT, 2026-12-04, [#59](https://github.com/alinademi/quantum-algos/issues/59), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Entangled states with no distillation at positive rate. Required Needs: separability, entanglement-distillation. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/bound-entanglement.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/bound-entanglement.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/bound-entanglement.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| Pinned MDX lines and claim | Hypotheses / type | Status / argument |
|---|---|---|
| 2–3,16,22,28: PPT entangled states have zero distillable entanglement under LOCC | Finite dimensional bipartite, tensor copies, asymptotic near-Bell pairs | PROVEN A |
| 5–6: PPT iff separable in 2×2, 2×3, not larger generally | Positive-map criterion | SOURCE-VERIFIED Horodecki et al., [quant-ph/9605038](https://arxiv.org/abs/quant-ph/9605038), Thms 1–3; independent decomposition proof unresolved [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 22,28: all two-qubit entangled states distillable | NPT, local filtering, recurrence/hashing | SOURCE-VERIFIED Horodecki et al. [quant-ph/9607009](https://arxiv.org/abs/quant-ph/9607009), filtering and purification pp. 2–3; full converse operational proof unresolved [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 22,28: five orthonormal UPB vectors, complement rank 4, positive, PPT and entangled | Tiles construction, standard basis | PROVEN B |
| 3,16,22,28: NPT bound entanglement was open, new November 2026 preprint makes claim | Not established theorem | SOURCE-VERIFIED Faisal v2 2026-12-01, Thms 1–3 (v1 dimension 8; v2 adds all d≥3); state remains attributed. New version follow-up [#493](https://github.com/alinademi/quantum-algos/issues/493) |
| 32–35 and sim 6–25: PPT states purity, rate and Guess | Only two fixed density matrices | PROVEN B; test below |

## A. PPT obstruction (independent)

For separable ρ=Σ p_i A_i⊗B_i, partial transpose is Σ p_i A_i⊗B_i^T≥0. A product Kraus branch sends ρ^Γ to (K_A⊗K_B*)ρ^Γ(K_A†⊗K_B^T), positive. Branch summation, conditioning with nonzero probability, and tensors preserve positivity. Thus every finite LOCC output of PPT input remains PPT. For any PPT σ on d×d, ⟨Φ_d|σ|Φ_d⟩=tr(σ^Γ F/d)≤1/d because F≤I, trσ^Γ=1. In particular no Bell output can approach unit fidelity, so no positive-rate distillation. I/9 separable as uniform computational-basis mixture. Source body: Horodecki et al. 1998, [quant-ph/9801069v1](https://arxiv.org/abs/quant-ph/9801069v1), equations (4)–(10).

## B. UPB proof and new preprint

The five product kets in :28 are normalized; any distinct pair has at least one orthogonal local factor (including stopper, whose local dot with differences is zero). On each subsystem the five local directions are e0,e2,e0−e1,e1−e2,s (permuted). Every triple is independent: with both e0,e2 the remaining vector has nonzero e1 component; triples with one or zero of them have nonzero determinant by expansion (difference vectors span the zero-sum plane, s is perpendicular). A product ket orthogonal to all five would assign each constraint to its A or B factor, so one factor must be orthogonal to at least three independent directions, forcing zero. P²=P rank 5; (I−P)/4 spectrum four 1/4 and five 0; trace 1, purity 1/4. Real B projectors transpose unchanged. A positive sum of product projectors cannot have a range smaller than the span of its kets (kernel is intersection), so separability impossible. Bennett et al. [quant-ph/9808030](https://arxiv.org/abs/quant-ph/9808030), Tiles construction and Lemma 1 body. I/9 purity 1/9; both transpose entry changes zero, exact support checked by projection argument. 2 settings, 4 invalids, Guess No.

Faisal [2611.34921v2](https://arxiv.org/html/2611.34921v2), introduction and Sections IV–VII read: J±Q PSD, input-transposed Q PSD and (J−Q)V=0 are stated certificate. Tensor positivity follows expanding J=J_++J_−, Q=J_+−J_−; odd-parity terms give J^⊗n−Q^⊗n≥0. Actual certificate matrices and reversed block-to-undistillability lemma not fully independently verified. For v1 state (23I−3F)/1448, eigenvalues (23±3)/1448 positive, trace (23·64−3·8)/1448=1; F^Γ=8Φ, partial-transpose eigenvalue −1/1448 on Φ. NPT verified, not boundness. v2 claims stronger theorem, still an attributed preprint. No claim of falsity or settlement.

Disposition: required independent proof gates and current preprint update [#493](https://github.com/alinademi/quantum-algos/issues/493); no novel defect in the finite model. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #59)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link moves; read it at issue-413 head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits) (shared record [batch-17.md](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17.md), manifest [batch-17-sources-followup-2026-12-06.json](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json)).

**Repairs and dependencies merged.**

- #493 (closed; lesson commit `15ee2abf`, merged in `c04e7839` and `bcab7a4c`; record [npt-status-493.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/npt-status-493.md)). This is the only commit to `bound-entanglement.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`; the simulator and tests are unchanged. It closes the two open ledger rows: PPT iff separable in 2×2 and 2×3 is now a reported deep published theorem under the #526 rule (Horodecki 1996, Theorem 3, with the easy direction and the witness reduction proved in the record), and "every entangled two-qubit state is distillable" is PROVEN in the record from that theorem plus filtering, twirling, recurrence and hashing. The NPT preprint row is updated from v1 to v2 and stays an attributed, unconfirmed claim: a correctly stated open problem, not an asserted theorem.
- #7 (closed 2026-12-08): canonical metadata validation. The global `--links` replay is separate (below).

**Re-verified on the candidate (current lesson lines, all changed by `15ee2abf`):**

| Lines | Current text | Status | Check |
|---|---|---|---|
| `mdx:3` answer | "long-standing open question, with a December 2026 revised preprint claiming a solution in every equal local dimension d ≥ 3" | SOURCE-VERIFIED (as a report of a claim) | Faisal v2 PDF p. 1 title "... Exists in Every Local Dimension at Least Three" and abstract "exist in every local dimension d≥3"; v2 revision note PDF p. 1. The answer says "claiming", so it stays true read alone. |
| `mdx:16` kid | "A new claim, revised in December 2026, still needs checking." | SOURCE-VERIFIED | Same v2 body; v2 submitted 1 December 2026 (abs page). |
| `mdx:22` student | link `2611.34921v2`, "claims such states for every equal local dimension of at least three; we do not treat that claim as established" | SOURCE-VERIFIED | v2 PDF p. 2 Theorem 1 ("Let d≥3 ..."), p. 3 Table I and Theorem 2. |
| `mdx:28` engineer | "Horodecki et al. (1996), Theorem 3 prove that PPT is also sufficient for separability in 2×2 and 2×3 systems" | SOURCE-VERIFIED, reported deep theorem (#526) | Horodecki 1996 v2 PDF p. 8: "Theorem 3 A state ̺ acting on C2 ⊗ C2 or C2 ⊗ C3 is separable iff its partial transposition is positive". Exact dimensions match. Reduction to the positive-map decomposition proved in #493 record. |
| `mdx:28` engineer | "Every entangled two-qubit state is distillable (Horodecki et al., 1997)", link now `9607009v2` | PROVEN (#493 record) / SOURCE-VERIFIED | Horodecki 1997 v2 PDF p. 1: "any inseparable mixed two spin-1/2 state can be purified". |
| `mdx:28` engineer | "Faisal (1 December 2026, preprint v2), Theorems 1 and 2 claims NPT bound-entangled Werner states for every equal local dimension d ≥ 3, extending the first version's 8×8 example. The claimed zero two-way LOCC distillation rate is not treated here as established." | SOURCE-VERIFIED (claim) | Theorems at v2 PDF pp. 2–3. Independently re-derived NPT for the v2 example (47I−6SWAP)/2960 on C⁸⊗C⁸: SWAP has eigenvalues ±1, so the state has eigenvalues 41/2960 and 53/2960 (positive); trace (47·64−6·8)/2960 = 1; SWAP^{T_B} = 8Φ, so the partial transpose has eigenvalue (47−48)/2960 = −1/2960 on Φ and 47/2960 elsewhere. NPT, as the record says. For the v1 state (23I−3SWAP)/1448: eigenvalues 20/1448, 26/1448, trace 1, partial-transpose eigenvalue −1/1448. Undistillability is not verified and the lesson does not claim it. |

Unchanged rows (PPT obstruction A, Tiles construction B, purities 1/4 and 1/9, Guess "No") are as in the original ledger; focused tests below still pass.

**Source manifest (scoped, new fetch).** Fetched logged out on 2026-12-11 with plain `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv and author-site licences do not grant redistribution); re-fetch from the URL. Page text read with macOS PDFKit. Every SHA-256 matches the #493 record or the issue-413 manifest where they list the same URL.

| Key | URL opened | Version | HTTP, bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| faisal-2026-npt | https://arxiv.org/pdf/2611.34921v2 (abs v2: 200, 40809 bytes, `073f9cf4…`) | arXiv v2, 23 pages | 200, 695358 | `1282b92080d0eaebf1ac5c10883be522e99754ce91ce55cc365d867555744151` | Title on PDF p. 1 | p. 1 abstract and revision note; p. 2 Theorem 1; p. 3 Table I, Theorem 2(b) state (47I−6SWAP)/2960 |
| horodecki-1996-ppt (lesson link) | https://arxiv.org/pdf/quant-ph/9605038v2 (abs v2: 200, 39923 bytes, `2f691fb8…`) | arXiv v2, 14 pages | 200, 129216 | `399e3bfe9d02e9279d1931968487bfd5312e0a7cc76e19b8b63b4b820acdde70` | arXiv id, authors | p. 8 Theorem 3 |
| Horodecki et al. 1997 distillability (lesson link) | https://arxiv.org/pdf/quant-ph/9607009v2 (abs v2: 200, 38088 bytes, `77a18643…`) | arXiv v2, 4 pages | 200, 105150 | `a3834ec8863b4c4bdf54901098febd6421fa4162d414f7b4f68dacf83d91e7ec` | Title "Distillability of Inseparable Quantum Systems" | p. 1 claim for all inseparable two-qubit states; pp. 1–3 filtering and purification |
| horodecki-1998-bound (lesson link, reader pick) | https://arxiv.org/pdf/quant-ph/9801069v1 (abs v1: 200, 40236 bytes, `c19c34c6…`) | arXiv v1, 4 pages | 200, 114656 | `74f6ecd9cc663274432f1a94075537048d84b93cb8c52344ce2b2924e84cac55` | arXiv id, authors | p. 1: distillable states must violate the Peres (PPT) criterion; Eqs. (4)–(10) |
| bennett-1999-upb (lesson link) | https://arxiv.org/pdf/quant-ph/9808030 (abs: 200, 41287 bytes, `c0f5a440…`) | arXiv latest | 200, 129661 | `633759d15f1b58de8dbfd3df512ec5051edbf5138bbf6ddeb26a6f07f7faceb0` | Title "Unextendible Product Bases and Bound Entanglement" | pp. 1–2 Tiles UPB definition and the five product vectors |
| horodecki-2009-entanglement (reader pick) | https://arxiv.org/pdf/quant-ph/0702225v2#page=44 | arXiv v2 | 200, 2438489 | `b2fd1c1dde109b7b33a8a93105064d20ec911e59e97752f9a572aa3b83975080` | arXiv id | PDF p. 44: heading "G. Bound entanglement — when distillability fails" |
| watrous-tqi (reader pick) | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=360 | author PDF (no version label) | 200, 2459123 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | Book title | PDF p. 360: "6.2.3 Bound entanglement and partial transposition" |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/bound-entanglement.test.ts`: 3/3 pass. Lesson, simulator and tests are byte-identical to `main` (and to the #493 repair commit `15ee2abf`), so no new build or browser run here; the #493 record has the 345-page build and the 4-width functional Chromium run on that lesson.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, bound-entanglement)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `bound-entanglement` (batch 17): None.
