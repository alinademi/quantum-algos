# discord: independent scientific audit

Audit by GPT, 2026-12-04, [#64](https://github.com/alinademi/quantum-algos/issues/64), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Quantum correlations without entanglement, asymmetric measurement dependence. Required Needs: entropy-family, separability. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/discord.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/discord.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/discord.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type / hypothesis | Status |
|---|---|---|
| 2–6,16,22,28: gap between total and optimized classical information, directional; overlapping states cannot perfectly discriminate | Local POVM | PROVEN A,B |
| 22,28: separable CQ example nonzero B discord, A zero, worked values | Equal pure labels, overlap cosθ | PROVEN B conditional on equality/recovery theorem; full proof gap [#494](https://github.com/alinademi/quantum-algos/issues/494) |
| 28: zero discord on B iff classical on B | Arbitrary POVM, general state | SOURCE-VERIFIED Modi et al. review Sec II, independent general equality characterization [#494](https://github.com/alinademi/quantum-algos/issues/494) |
| 28,32–35; sim 7–20 | Fixed Z/X gap upper bound not optimized; endpoint zero | PROVEN A,B; 10 settings, 7 invalid, Guess Yes |

## A. Information identity

For measurement channel B→classical outcome C, I(A:C)=S(A)−Σ p_c S(A|c) by entropy of block diagonal state. DPI for quantum relative entropy, I(A:B)=D(ρ_AB||ρ_A⊗ρ_B), gives I(A:C)≤I(A:B); hence δ≥0 and fixed gap upper bound. A classical-on-B block diagonal state can be read in its diagonal label basis, preserving information. General converse uses equality in DPI/Petz recovery: the measure-and-prepare reconstruction must preserve all B conditional operators. Full fixed point decomposition not independently reconstructed, [#494](https://github.com/alinademi/quantum-algos/issues/494). Henderson–Vedral [quant-ph/0105028](https://arxiv.org/abs/quant-ph/0105028) definitions; Ollivier–Zurek [quant-ph/0105072v3](https://arxiv.org/abs/quant-ph/0105072v3) two classical MI versions; Modi et al. [1112.6238](https://arxiv.org/abs/1112.6238) Sec II definitions and vanishing discord. Original projective definition and POVM generalization differ; lesson explicitly chooses latter.

## B. Independent example

ρ_AB is equal orthogonal blocks each rank-one, spectrum (1/2,1/2,0,0), S(A)=S(AB)=1. ρ_B has trace 1, determinant sin²θ/4 so eigenvalues (1±|cosθ|)/2. Thus total I=h2((1+|cosθ|)/2). Measuring A preserves all correlation; B's pure conditional projectors commute iff same or orthogonal (their commutator has nonzero entry cosθ sinθ between 0 and π/2). If any measurement on B preserved mutual information, equality in DPI would imply a recovery channel prepares both conditional pure states from classical outcomes. To prepare distinct pure states each output with positive probability under a label must map exclusively to that pure state, so distributions disjoint. Perfect discrimination of nonorthogonal kets impossible: effect E with ⟨u|E|u⟩=1, ⟨v|E|v⟩=0 implies E u=u,E v=0 and inner product zero. Hence strict loss (optimization attained at a finite extremal POVM; full compactness/recovery argument part of follow-up). For θ=45° I≈.600876; Z joint table (1/2,0,1/4,1/4), MI =h2(.75)−.5≈.311278. X table (.25,.25,(cosθ+sinθ)²/4,(cosθ−sinθ)²/4). At same state I=0; at orthogonal θ=90° δ_B=0 though X readout loses all information and fixed gap 1. All menu numeric rows checked with classical joint-table MI, not same entropy subtraction formula. No entanglement by explicit product mixture.

Disposition: worked example and lab consistent; full zero-discord theorem remains [#494](https://github.com/alinademi/quantum-algos/issues/494). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #64)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link moves; read it at issue-413 head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits) (shared record [batch-17.md](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17.md), manifest [batch-17-sources-followup-2026-12-06.json](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json)).

**Repairs and dependencies merged.**

- #494 (closed; lesson commit `d3c943d7`, merged in `190201fc` and `a4b044cb`; proof [zero-povm-discord-494.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/zero-povm-discord-494.md), independent observer science PASS recorded there). This is the only commit to `discord.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`; simulator and tests unchanged. It supplies the missing equality/recovery argument: attainment of the POVM optimum (Section 1), the finite-dimensional Petz equality case of the data-processing inequality (Section 2), and equality ⇒ orthogonal classical blocks on B (Section 3). The two ledger rows marked "conditional on equality/recovery theorem" and "SOURCE-VERIFIED ... [#494]" are now PROVEN under that record's model: finite-dimensional A and B, arbitrary (also continuous-outcome) POVMs on B, entropy in bits.
- #7 (closed 2026-12-08): canonical metadata validation. The global `--links` replay is separate (below).

**Re-verified on the candidate (current lesson line):**

| Line | Current text | Status | Check |
|---|---|---|---|
| `mdx:28` | "the gap is the POVM version of the discord introduced for projective measurements by Ollivier and Zurek (2001)" | SOURCE-VERIFIED | Ollivier–Zurek v3 PDF p. 2: discord defined with one-dimensional projectors {Π_j}; Henderson–Vedral PDF p. 4, Eq. (1): C_B as a maximum over POVMs {B_i} on B. Both definitions are read in the body, not the abstract. |
| `mdx:28` | "In finite dimensions, even allowing arbitrary POVMs, zero discord on B holds exactly when the state is classical on B, diagonal in an orthonormal basis of B with conditional states on A" | PROVEN | #494 record Sections 1–3 (both directions; converse: measure the classical basis, J_M = I). Corroborated by Boyer 1608.08136v1 PDF p. 1, theorem and POVM remark. The finite-dimension hypothesis is stated in the line. |
| `mdx:22,28` worked example (unchanged text, re-derived) | θ = 45°: I ≈ 0.6009, Z readout ≈ 0.3113, "another basis can recover more" | PROVEN | Re-derived with python3: B marginal eigenvalues (1 ± cos θ)/2, I = h₂((1+1/√2)/2) = 0.600876037; Z joint table (1/2, 0, 1/4, 1/4), J_Z = h₂(3/4) − 1/2 = 0.311278124; basis along the Bloch-vector difference gives J = 1 − h₂((1+sin θ)/2) = 0.399123963 > J_Z. Matches the lesson, the #494 record and the reviewer's numbers. |

**Source manifest (scoped, new fetch).** Fetched logged out on 2026-12-11 with plain `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv and personal-site copies; redistribution not established); re-fetch from the URL. Page text read with macOS PDFKit. Every PDF SHA-256 matches the #494 record.

| Key | URL opened | Version | HTTP, bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| henderson-2001-correlations (lesson link, reader pick) | https://arxiv.org/pdf/quant-ph/0105028 (abs: 200, 38539 bytes, `4ee48c3c…`) | arXiv v1 | 200, 110227 | `6fa7cff920ca54d950b1c65c2d6561e7d65898d1663a29464a11d1711e37587e` | arXiv id, authors | PDF p. 4, Eq. (1): maximum over POVMs on B |
| ollivier-2001-discord (lesson link, reader pick) | https://arxiv.org/pdf/quant-ph/0105072v3 (abs v3: 200, 39527 bytes, `b21a7b1e…`) | arXiv v3 | 200, 164879 | `d07b0d53e0d1b60f1c531a7bf4462551e04280001a411ee812ddb92899f7b4eb` | arXiv id, authors | PDF p. 2: one-dimensional projectors, discord definition, asymmetry |
| modi-2012-discord (lesson link, reader pick) | https://www.tomasz.paterek.info/physics/34_discord_review.pdf#page=3 | published RMP 84, 1655 typeset copy on an author's site | 200, 2218975 | `ad14687ee2cf0984e60b5563d7e3b5d434b19962c947d655c30485c2dccda5bc` | Title, authors | PDF p. 3 Sec. II.A "Quantum discord"; p. 4 POVM elements |
| modi-2012-discord (arXiv copy, cross-check) | https://arxiv.org/pdf/1112.6238 | arXiv v3 | 200, 2218975 | `db7c848b205634b2507362ed27371d074c35f08d5dd0923cfb4489661cabdefd` | arXiv id | Same section |
| boyer-2016-zero-discord (corroboration) | https://arxiv.org/pdf/1608.08136 | arXiv v1 | 200, 63865 | `2f13227d7d53ca7fb9aa35144740f21d1a8bc5942680293e53e7231d4f453cfc` | Title "Zero discord implies classicality" | PDF pp. 1–2: theorem and POVM argument |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/discord.test.ts`: 2/2 pass. Lesson, simulator and tests are byte-identical to `main` (and to repair commit `d3c943d7`), so no new build or browser run here; the #494 record has the 345-page build and the 4-width Chromium run (8 page/theme visits, 32 axe scans) on that lesson.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, discord)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `discord` (batch 17): None.
