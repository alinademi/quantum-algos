# coherence-resource: independent scientific audit

Audit by GPT, 2026-12-04, [#65](https://github.com/alinademi/quantum-algos/issues/65), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Measure superposition as a resource in chosen basis. Required Needs: resource-theories. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/coherence-resource.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/coherence-resource.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/coherence-resource.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: basis dependence and IO Kraus branches preserve diagonality | Fixed reference basis | PROVEN A |
| 22,28: l1 and entropy coherence monotones, dephasing formula and worked values | Finite density matrices, IO | PROVEN A |
| 28: Cr rate of distilling \|+⟩, coherence cost C_f | Asymptotic IO, vanishing error | SOURCE-VERIFIED Winter–Yang Thms 6,8; independent operational coding proof [#500](https://github.com/alinademi/quantum-algos/issues/500) |
| 28: any coherent state with incoherent ancilla can generate entanglement | IO, dimension of ancilla at least system | PROVEN B |
| 32–35 and sim 7–19 | phase-flip family, numerical row checks | PROVEN A, 20 settings, 7 invalid, Guess 1/2 |

## A. Definitions and independent proof

\|+⟩ density has both off-diagonal entries .5 in Z, diagonal in X. IO Kraus K has at most one nonzero entry per column (otherwise individual basis projector gives non-diagonal outer product). For l1 average, each output off-diagonal |Σ K_ai ρ_ij K_bj*| ≤ sum of absolute terms; i=j contributes nothing. Summing a≠b and branches yields ≤Σ_{i≠j}|ρ_ij|Σ_k ||K_k e_i|| ||K_k e_j||≤Σ_{i≠j}|ρ_ij| by Cauchy–Schwarz and completeness Σ K†K=I. Convexity adds deterministic monotonicity. Cr=min_{δ diagonal}D(ρ||δ), by identity D(ρ||δ)=S(Δρ)−S(ρ)+D(Δρ||δ); nonnegative. Apply flagged CP map (classical outcome k) to ρ and Δρ. Relative entropy contractivity and block decomposition give D≥D(p||q)+Σ p_k D(ρ_k||δ_k)≥Σ p_k Cr(ρ_k). Convexity via joint convexity and optimal diagonal states gives deterministic monotone. Imported foundational DPI/relative entropy facts; Baumgratz et al. [1311.0275v3](https://arxiv.org/abs/1311.0275v3), conditions C2a/b and Appendix F, source read. ρ=(I+rX)/2 eigenvalues (1±r)/2, Δρ=I/2, C_l1=r, Cr=1−H2((1+r)/2). Z conjugates X to −X so phase mixture multiplies r by 1−2e. r=1,e=.25 gives .5, Cr≈.188722; I/2 gives 0; endpoints exact. All menu values independent scalar entropy and matrix-entry derivation.

## B. Operational distinction

Generalized controlled addition U|i,0⟩=|i,i⟩ is permutation of product basis, hence IO. Output Σρ_ij|ii⟩⟨jj| partial transpose has orthogonal 2×2 blocks [0,ρ_ij;ρ_ji,0], eigenvalues ±|ρ_ij| for i≠j. Any nonzero coherence makes an NPT state, thus entangled by positivity of partial transpose for separable states. Converse follows IO preserving diagonal states. Streltsov et al. [1502.05876](https://arxiv.org/abs/1502.05876), Thm 2. Winter–Yang [1506.07975](https://arxiv.org/abs/1506.07975) Definition 5, Thms 6 and 8 body state distillation/cost with asymptotic copies and fidelity tending to 1; lesson should state operational hypotheses. Monotonicity gives one converse bound, not coding achievability nor cost additivity. Required independent proof gate [#500](https://github.com/alinademi/quantum-algos/issues/500); no inference from lab to rates.

Disposition: finite calculation and monotonicity proven; operational proof gate [#500](https://github.com/alinademi/quantum-algos/issues/500). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #65)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link points at a moving branch; read it at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits), including the [2026-12-06 source manifest](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json).

**Repairs and dependencies merged.**

- #500 (closed; lesson commit `03f3ce4af22570e4daeb45690b5e1e60dbbd6df3`, merged by `2c437a405015c6936efeb1704e65c56c9c9546c3` and `0225eed8722cfa94d42ad5d1c04faee62f91f49e`; record [coherence-rate-500.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/coherence-rate-500.md)): the operational-rate sentence now states the exact model. The two coding theorems are reported as Winter and Yang's published result under the AGENTS.md deep-theorem exception (#526), not re-proved; the record proves the additivity of C_f and keeps ledger A and B. This is the only commit to `coherence-resource.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`. Ledger row 3 ("independent operational coding proof #500") is now SOURCE-VERIFIED as a reported research theorem with its exact hypotheses in the lesson.

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 3 | `mdx:28` "Winter and Yang (2016), Theorems 6 and 8 prove the following rates for independent copies of a finite-dimensional state ρ, with IO in the product reference basis and fidelity tending to 1 ... largest rate of \|+⟩ qubits distilled per input copy is C_r(ρ) ... smallest rate ... consumed per output copy is ... C_f(ρ), the minimum average S(Δ(\|ψ⟩⟨ψ\|)) over pure-state ensembles" | SOURCE-VERIFIED (reported, #526) | Re-read 1506.07975v3: PDF p. 2 fixed basis in a finite-dimensional space and the tensor product basis for many copies; PDF p. 3 Definition 5 (rates with fidelity F ≥ 1−ε, n→∞, ε→0) and Theorem 6 "C_d(ρ) = C_r(ρ) = min_{σ∈Δ} S(ρ‖σ)"; PDF p. 4 Definition 7 and Theorem 8 "C_c(ρ) = C_f(ρ)" with C_f the convex-roof minimum. The lesson states supremum/infimum asymptotic rates only; no finite-copy claim. No stronger statement than the source. |
| 1–2, 5 | `mdx:22,28` worked values: \|+⟩ gives C_l1 = 1, C_r = 1 bit; phase flip e maps r → (1−2e)r; halved entries give C_l1 = 1/2 and C_r = 1−h₂(3/4) ≈ 0.189 bits | PROVEN | Unchanged. Recomputed: r=1, e=1/4 gives r'=1/2 and 1−h₂(3/4) = 0.188721876; e=1/2 gives 0; r=1/2, e=1/4 gives r'=1/4, C_r = 0.045565997. Z conjugation sends X to −X, so the mixture scales r by (1−2e). Matches the reviewer's 0.188722. |
| 4 | `mdx:28` "any coherent state, with an incoherent ancilla, can become entangled" | PROVEN B; source located | Unchanged. Streltsov et al. 1502.05876v4 PDF p. 3, Theorem 2: "A state ρS can be converted to an entangled state via incoherent operations if and only if ρS is coherent." |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. All bodies byte-identical to the 2026-12-06 issue-413 manifest and, for Winter–Yang, to the #500 record. Bodies kept outside Git (arXiv non-exclusive licence; no redistribution assumed); re-fetch from the URL. Text read with macOS PDFKit.

| Key | URL opened | Version | HTTP | Bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| baumgratz-2014-coherence | https://arxiv.org/abs/1311.0275v3 | arXiv v3 (6 Oct 2014) | 200 | 39893 | `30d5a8110a30004d918acf05ff7fd5b718e7251cec50a78ed52a81ab694c4b70` | abstract page, arXiv id | reader link (lesson and registry) |
| baumgratz-2014-coherence | https://arxiv.org/pdf/1311.0275v3 | arXiv v3, 11 pages | 200 | 167322 | `c70b296ff2628a49bfb6ffd3e0abb02ad1aa50162dec040cf32047eb3a450825` | PDF p. 1 title "Quantifying Coherence", Baumgratz, Cramer, Plenio | p. 1 framework; conditions C2a/b and Appendix F per original ledger A |
| streltsov-2017-coherence | https://arxiv.org/pdf/1609.02439v3#page=3 | arXiv v3, 34 pages | 200 | 1337391 | `892f2b24d43fa846ddc31ac49ebad7c5c233bddf9ecac647dd806a4bc5436239` | arXiv id in body | PDF p. 3: heading "II. RESOURCE THEORIES OF QUANTUM COHERENCE" (link opens at the section) |
| winter-2016-coherence | https://arxiv.org/abs/1506.07975v3 | arXiv v3 | 200 | 41896 | `0ca2d67a607b85db9ff5c890c3651973346fd1dc60b67073a1eeb0846b7791eb` (same as #500) | abstract page | reader link (lesson and registry) |
| winter-2016-coherence | https://arxiv.org/pdf/1506.07975v3 | arXiv v3, 12 pages | 200 | 272561 | `97e4631a2c263788e773c98b2d9badfdfe7133b9b051f82bae34c5421e2c4570` (same as #500) | title, arXiv id | PDF p. 2 model; p. 3 Definition 5, Theorem 6; p. 4 Definition 7, Theorem 8 |
| streltsov-2015-coherence-entanglement (lesson text link) | https://arxiv.org/abs/1502.05876 | abstract resolves to v4 | 200 | 44044 | `2f27d39cf74e37c0507a30051ef87dc7867bfe45ed5289f35784d3da3a03f4d3` | abstract page | reader link |
| same | https://arxiv.org/pdf/1502.05876 | arXiv v4 (18 Jun 2015), 8 pages | 200 | 594628 | `0c7e5fa10dc78d9d45da08dfe7659c2d333a4bc12849ee1282e1a15c10afc1a5` | PDF p. 1 "arXiv:1502.05876v4", title "Measuring Quantum Coherence with Entanglement" | PDF p. 3 Theorem 2 |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/coherence-resource.test.ts`: 2/2 pass. Lesson, simulator and tests are byte-identical to `main` `28fde4af`, so no new build or browser run is claimed here; the #500 record holds the build and 4-width browser run for this lesson text.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, coherence-resource)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `coherence-resource` (batch 17): None.
