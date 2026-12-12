# steering: independent scientific audit

Audit by GPT, 2026-12-04, [#63](https://github.com/alinademi/quantum-algos/issues/63), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Steering strictly between entanglement and Bell nonlocality; trusted side. Required Needs: bell-test, separability. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/steering.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/steering.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/steering.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type / hypotheses | Status |
|---|---|---|
| 2–6,16–24,46–52: LHS, directional, hierarchy | One-copy trust, projective / POVM distinguished | Definition and inclusions PROVEN A; explicit one-way and general strictness source proof follow-up [#492](https://github.com/alinademi/quantum-algos/issues/492) |
| 30–36,60: Werner singlet and threshold entanglement, finite axes | p∈[0,1] | PROVEN B; student sign/CHSH wording FALSE #399 (existing) |
| 34–40,54–60: finite LHS bound, n=2,3,6,10 and continuum | unit Bloch vectors | PROVEN B |
| 3,38–40,62–74: exact PVM steering p>.5, CHSH violation p>1/√2 | Projective two-qubit spin measurements | PROVEN B; scope CHSH [#489](https://github.com/alinademi/quantum-algos/issues/489) |
| 69–74: 2023 rounded local/Bell intervals, equals reciprocal of KG(3), current open | One copy PVMs | PROVEN C for relation; SOURCE-VERIFIED 2023 Table I; UPDATE [#491](https://github.com/alinademi/quantum-algos/issues/491) |
| 3,40,74: all POVMs same steering threshold, LHV ≥.5 | single copy, arbitrary POVMs | SOURCE-VERIFIED Zhang–Chitambar and Renner; proof gap [#492](https://github.com/alinademi/quantum-algos/issues/492) |
| 78–81, sim 11–136 | Computed linear tests, published constants not simulated | 32 settings, 7 invalids and Guess validated; no all-POVM sim |

## A. Assemblage

POVM completeness gives Σ_aσ_{a|x}=ρ_B. Separable decomposition induces LHS by using Alice Born probabilities and Bob density operators. Any LHS implies LHV for Bob POVM by Born response. Strictness for projective follows B and sourced local bound: p=.4 entangled unsteerable; p=.6 steerable Bell-local (conditional on published model). Directionality is intrinsic; non-symmetric state can have distinct LHS feasibility. The actual one-way example and general POVM strictness still need proof. Uola et al. [1903.06663v3](https://arxiv.org/abs/1903.06663v3) Sec I.B, Eq 10; Wiseman et al. [quant-ph/0612147v3](https://arxiv.org/abs/quant-ph/0612147v3) definitions and Werner example.

## B. Independent Werner math

Singlet has correlations −a·b and maximally mixed marginals; σ_{±|m}=(I∓p m·σ)/4. Same axis gives −p, not +p. Reverse Bob's sign before computing +np. This confirms existing #399, not duplicate. ρ^Γ unitarily equivalent to pF/2+(1−p)I/4 with minimum (1−3p)/4; at p=1/3 uniform six antiparallel product Bloch vectors ±x,±y,±z has tensor correlation −I3/3, smaller p by I/4 mixture.

For any r in unit ball and deterministic signs, Σ s_k m_k·r≤||Σ s_k m_k||; maximize over finite signs, saturate with r parallel to maximizing vector. For 2,3 orthogonal axes L=√n. For 6 and 10 normalized Platonic axes, finite sign maxima 1+√5 and 3+√5; independently compare lab to these expressions for all 32 menu combinations. Continuum maximum normalized integral ∫|m·r|dΩ/(4π)=|r|/2≤1/2. Finite evenly spread axes converge uniformly in r (integrand uniformly Lipschitz on compact sphere; finite net), so p>1/2 eventually violates finite inequality. At p=1/2 use uniform hidden pure direction λ and Alice gives a=−sign(m·λ); conditional hemisphere average λ=−a m/2, each outcome probability 1/2. Reproduces assemblage exactly; p<1/2 by mixing fully random response. CHSH max over spin-axis settings is 2√2p by sum/difference optimization; if trivial ±I allowed always S=2 possible, so unrestricted claim needs [#489](https://github.com/alinademi/quantum-algos/issues/489). Example p=.6 yields min −.2, score 1.8>√3, spin CHSH≈1.697<2. Avoid conflating no CHSH violation with Bell locality.

## C. Published bounds and fresh evidence

For nontrivial projective spin correlations p E, all marginals zero; any local correlator model symmetrized by jointly flipping outcomes has zero marginals and thereby reproduces full binary conditional distribution. Separation of finite local correlation polytope gives Bell inequalities with classical bound max_{signs}Σ M_ij a_i b_j. Quantum max spin correlation is sup of vector dot products in R³. Taking ratio supremum in definition KG(3) yields threshold 1/KG(3), including boundary by closed finite polytopes. Trivial observables can be inserted as deterministic outputs. Designolle et al. [2302.04721](https://arxiv.org/abs/2302.04721) Table I, Eq 4–5 verify rounded historical numbers 0.6875/0.6961, not exact decimals. December audit found newer [2409.03739v4](https://arxiv.org/abs/2409.03739v4) Table II and [2611.22893](https://arxiv.org/abs/2611.22893) Table 4: preprint reports ratio approximately 1.438746 (1/ratio≈.69505), integer bound 320975385 for M81×321. Exact branch-and-bound certificate and rational numerator not independently verified. Preserve historical label and qualify preprint; [#491](https://github.com/alinademi/quantum-algos/issues/491). Zhang–Chitambar [2309.09960](https://arxiv.org/abs/2309.09960), Sec I Lemma 1, Thms 1–2; Renner [2309.12290](https://arxiv.org/abs/2309.12290), Local models for entangled quantum states, explicit construction and threshold half read. Independent arbitrary POVM joint measurement proof still needs reconstruction [#492](https://github.com/alinademi/quantum-algos/issues/492). No claim of general all-copy steering or exact Bell threshold.

Disposition: FIX #399 and [#489](https://github.com/alinademi/quantum-algos/issues/489), historical-vs-current bounds [#491](https://github.com/alinademi/quantum-algos/issues/491), proof gate [#492](https://github.com/alinademi/quantum-algos/issues/492). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #63)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written, including the FALSE sign/CHSH rows against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link moves; read it at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits).

**Repairs and dependencies merged.** The first three are the only commits to `steering.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`.

- #399 (closed; `f214da181533ce0649f6732149c75e20be486e7c`, merge `b1c23a27`; [repairs/399.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/repairs/399.md)): singlet same-axis correlation −p, Bob reverses his outcome.
- #489 (closed; `2e278a08c8f063be8be86e7bcee4e0ac147dc335`, merge `856fc469`; [repairs/489.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/repairs/489.md)): CHSH limited to nontrivial spin axes; all-binary max(2, 2√2 p).
- #491 (closed; `bd11d9386ec7a02caad5904329a20ec8563b6e82` and `9b620adc84ab9fdbf5d2431c87a2d6bd6ebffc3b`, merge `1aeaf9dc`; [proofs/werner-bell-491](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/werner-bell-491/README.md)): conservative Bell cutoffs 0.6874 / 0.6961 and preprint-only 0.69505.
- #492 (closed; merge `06fc972f`; [proofs/werner-povm-492](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/werner-povm-492/README.md), Q1–Q5 PROVEN, observer PASS): all-POVM Werner steering threshold 1/2, POVM Bell-local model, one-way and general-measurement strictness, pure-state myth. No lesson change. Ledger rows 1 and 6 are now PROVEN under that record's models.

**Re-verified on the candidate (current lesson lines).** Numbers re-derived with an independent pure-Python script (explicit 4×4 matrices from kets and Kronecker products, not the sim), all checks pass. The #491 exact checker was rerun on freshly fetched inputs.

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 2 | `mdx:32` "Along matching axes the pure singlet gives opposite answers ... raw correlation is −p ... score is +3 ... +3p"; `mdx:34`, `mdx:54-60` reversed-sign LHS sum | PROVEN | ⟨m·σ ⊗ m·σ⟩ = −0.6 for ρ(0.6) on 15 axes; reversed 3-axis score 1.800000000 > √3 = 1.732050808. With Bob reversed, −Σ a_k m_k·r ≤ |Σ a_k m_k| for |r| ≤ 1 (Cauchy–Schwarz). |
| 3 | `mdx:57-60` thresholds L_n/n | PROVEN | Sign maxima: L = √2, √3, 1+√5 = 3.236067977 (6 icosahedron axes), 3+√5 = 5.236067977 (10 dodecahedron axes); thresholds 0.707106781, 0.577350269, 0.539344663, 0.523606798. |
| 4 | `mdx:40` "best CHSH value for nontrivial spin-axis measurements is 2√2 p ≈ 1.70. Fixed answers ... 2 ... does not prove Bell locality"; `mdx:75` max(2, 2√2 p) | PROVEN | Matrix CHSH with Alice Z, X and Bob −(Z±X)/√2 at p = 0.6: 1.697056275 < 2; all-I strategy scores 2 (Tsirelson follow-up and #489). (1−3p)/4 = −0.2. |
| 5 | `mdx:3`, `mdx:69-73` table and paragraph: local p ≤ 0.6874, published violation above about 0.6961, preprint 0.69505 | PROVEN (rounding) / SOURCE-VERIFIED / preprint | `check.py` rerun on `DIB+23_sup.jl` (SHA-256 `c068bb4c…`, from https://arxiv.org/src/2302.04721v4, tarball `7db089da…`), IBB `M81x321.txt` (`f1dac97e…`) and `strategy_L1_M81x321.txt` (`f66f4f72…`) at IBB commit `7cb51f32`: "2023 exact endpoint arithmetic PASS", "2026 rational vector witness and attained classical value PASS", "cutoff 0.69505 is conservative". 1/1.43670 = 0.696039535 (< 0.6961); 1/1.438746 = 0.695049717 (< 0.69505). Sources: 2302.04721v4 Eqs. (4)–(5) PDF p. 4; 2409.03739v4 Table II(b) PDF p. 7 (K_G(3) ≥ 1.43670); 2611.22893v1 Table 4 PDF p. 14 (L = 320 975 385, ratio 1.438746). |
| 1, 6 | `mdx:3`, `mdx:77` all-POVM threshold 1/2, Renner title "Compatibility of Generalized Noisy Qubit Measurements" | PROVEN (#492) | Title matches 2309.12290v2 PDF p. 1; Zhang–Chitambar 2309.09960v1 §I. |
| myth | `mdx:6` "Pure bipartite entangled states violate a Bell inequality" | PROVEN (#492 Q5) | — |
| 7 | `mdx:81` Lab intro and notShown; sim status bands | PROVEN | Status for all 12 p options matches the cutoffs (0.6874 → band 2, 0.69 and 0.69505 → 3, 0.6951 → 4, 0.7 → 5); Guess at p = 0.6 is choice 2. Focused tests 13/13. |

**Historical originals (owner rule).** Horodecki et al. 1995 (CHSH row, DOI 10.1016/0375-9601(95)00214-N) and Werner 1989 (Phys. Rev. A 40, 4277, DOI 10.1103/PhysRevA.40.4277) are credited in text without reader links; their bodies are behind publisher access and were not read. Under the owner decision on #485 (2026-12-11, [batch-16-historical.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/batch-16-historical.md)) this is a recorded gap, not a block. Legal route: publisher page or library subscription. The claims rest on #489/#492 proofs and free bodies: Horodecki RMP 2009 PDF p. 14 Eq. (20) and Wiseman et al. v3 (Werner states, PDF pp. 1–3).

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence); re-fetch from the URL. Text read with macOS PDFKit. Every hash equals the one recorded in #399, #491 or #492.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| uola-2020-steering (lesson links, pick) | https://arxiv.org/pdf/1903.06663v3 | arXiv v3 | 200, 2980312 | `b80c95e322e1ab4f2298cf45ff795a85237bde7c500d52c474e61239a29b3922` | arXiv id, title "Quantum steering" | §I.B; Eq. (10) PDF p. 5 |
| wiseman-2007-steering (pick) | https://arxiv.org/pdf/quant-ph/0612147v3 | arXiv v3 | 200, 157983 | `a83166b7d3511511ba77ae1622d43bb73bfae85bbeef9976b1bd838fed8264f9` | arXiv id, title | Werner and isotropic states, strictness, PDF pp. 1–3 |
| zhang-2024-werner-steering (lesson link, pick) | https://arxiv.org/pdf/2309.09960v1 | arXiv v1 | 200, 668822 | `df35971fd640771de835f9f954a4926d7e373128a777821fe514005fa226a108` | Title "Exact Steering Bound for Two-Qubit Werner States" | §I; Lemma 1, Theorems 1–2 pp. 2–5 per #492 |
| renner-2024-qubit-compatibility (lesson link) | https://arxiv.org/pdf/2309.12290v2 | arXiv v2 (29 Jan 2026) | 200, 1482220 | `bd8265b55a5d3831ba544148ae8330218468eb8564faad76b8a26a919d89e736` | Title on PDF p. 1 | pp. 2–4, App. A–C per #492 |
| designolle-2023-fw (lesson link) | https://arxiv.org/pdf/2302.04721v4 | arXiv v4 | 200, 1154080 | `e04be53abdd3559519ef13a6591ee36ffedd865ccfbc564de275dfc595e7ddc3` | arXiv id | Eqs. (4)–(5) PDF p. 4; Table I |
| designolle-2026-grothendieck (lesson link) | https://arxiv.org/pdf/2409.03739v4 | arXiv v4 | 200, 554864 | `8a7f0a225ce1139f4a61c3e9224865b50b9f8b0d0bca1147d9086de84f74d74d` | arXiv id | Table II(b) PDF p. 7, d = 3 row 1.43670 |
| marton-2026-ibb (lesson link, preprint) | https://arxiv.org/pdf/2611.22893v1 | arXiv v1 (17 Nov 2026) | 200, 462277 | `c22b7965a0726b115644bd366b5c71a8945725f4456fa60fa1af9c6657761578` | arXiv id | Table 4 PDF p. 14 (M81×321, L = 320 975 385, 1.438746); abstract p. 2 |
| brunner-2014-bell (lesson link) | https://arxiv.org/pdf/1303.2849v3 | arXiv v3 | 200, 1443854 | `421c74c6caaf92333c8c69061fb1ff298f6717753d342d9cecbf09112478b38a` | arXiv id | §III.A hidden nonlocality |
| acin-2006-grothendieck (credit) | https://arxiv.org/pdf/quant-ph/0606138 | arXiv | 200, 183237 | `ea52d6825d4df640e49681a3ac6469db007f28dc3271330172e3344b709320b2` | Same as #491 | Theorem 1 per #491 |
| cavalcanti-2009-steering (credit) | https://arxiv.org/pdf/0907.1109 | arXiv | 200, 413957 | `5ebea3f7e1eb76655c47c47e855e53b4172c8f68bfafbc8df840b45e6ac20ef5` | Same as #399 | Linear steering inequalities |
| saunders-2010-steering (credit) | https://arxiv.org/pdf/0909.0805 | arXiv | 200, 1927859 | `0b58e03b3bf1c889593f4e4e71210eba51d2e74ce02a2ff367169444d1effab9` | Same as #399 | Fig. 2 Platonic axes |
| quintino-2015-general (credit) | https://arxiv.org/pdf/1501.03332v3 | arXiv v3 | 200, 345415 | `3def1fabb1029dc3ad0a0368705400880b31780de4b63d1cde2b2a3d2d0c3ad0` | Same as #492 | pp. 2–5 per #492 |
| horodecki-2009-entanglement (support for the 1995 credit) | https://arxiv.org/pdf/quant-ph/0702225v2 | arXiv v2 | 200, 2438489 | `b2fd1c1dde109b7b33a8a93105064d20ec911e59e97752f9a572aa3b83975080` | arXiv id | §III.B PDF p. 14, Eq. (20) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/steering.test.ts`: 13/13 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; #399, #489 and #491 ran 4-width browser checks on their lesson changes.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, steering)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `steering` (batch 17): None.
