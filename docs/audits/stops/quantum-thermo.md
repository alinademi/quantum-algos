# quantum-thermo: independent scientific audit

Audit by GPT, 2026-12-04, [#67](https://github.com/alinademi/quantum-algos/issues/67), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Landauer heat bound and quantum thermal transition constraints. Required Needs: resource-theories, von-neumann-entropy. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/quantum-thermo.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/quantum-thermo.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/quantum-thermo.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type / assumptions | Status |
|---|---|---|
| 2–6,16,22,28–36: ideal erasure heat ≥kBT ln2 h2(p); assumptions independent Gibbs bath and no entropy sinks, cyclic control | Fixed H bath, joint unitary, T>0 | PROVEN A; original F05/#398 repaired |
| 16,22,36: finite bath strict for entropy decrease, impossible full-rank reset; correlation counterexample; ideal limit | Finite full-rank Gibbs; reversible limiting reservoirs | PROVEN A for bound, rank, counterexample; approximate attainability source verified and constructive outline B |
| 22,38: thermal operations, Gibbs free state, monotone free energy | Fixed bath T/H, energy-conserving unitary | PROVEN C |
| 16,22,38: generalized second laws, small systems, coherence | Finite systems; catalytic restrictions need qualification | SOURCE-VERIFIED Brandão et al., Goold et al.; theorem/domain gate [#498](https://github.com/alinademi/quantum-algos/issues/498) |
| 42–45, sim 7–21: independent bits entropy and ideal heat | No physical measurement or engine | PROVEN A; 45 settings, 10 invalid, Guess 81% |

## A. Exact identity and edge cases

Let s=-trρ lnρ (dimensionless natural units) and initial ρ_A⊗τ_B, final ρ' same global entropy. I'=s(A')+s(B')−s(A)−s(τ); rearrange s(B')−s(τ)=Δs+I'. Gibbs lnτ=−βH−lnZ implies D(ρ'_B||τ)=βQ−(s(B')−s(τ)). Hence βQ=Δs+I'+D≥Δs by subadditivity and Klein inequality. Full reset Δs=ln2 h2(p). Equality implies D=0 hence B unchanged, I=0 and Δs=0. Therefore positive entropy removal strictly exceeds bound for finite reservoir, not zero-entropy case. If p∈(0,1), initial rank 2d_B, exact pure A final forces product support rank≤d_B, impossible under unitary. Memory counterexample: 1/2 mixtures of MA=00,11 map reversibly to 00,10, entropy one bit remains joint, zero heat with degenerate Hamiltonian. No old finding reopened; #398 fixed the exact wording. k_B=1.380649e−23 J/K; at 300 K kBT ln2≈2.87098e−21 J. For independent bits add entropy; p=.75 h2≈.811278, p=0 or1 exact 0. All 45 rows checked using natural entropy and specified rounding.

## B. Limit

A sequence of Gibbs ancillary bits with probabilities approaching pure state, swap each in turn. Per step entropy decrease is difference of binary entropies; heat added to each bath bit equals Δpopulation times its gap. Choose gap matching next Gibbs bias: βE=ln((1−q)/q). This yields Riemann sum approaching ∫ ln((1−q)/q)dq = entropy decrease, starting at bias p (relabel known basis if needed), with finite terminal q>0 and increasing number of small steps, then q→0; integrable endpoint. Control reset/restoring degeneracy work accounted separately from bath heat. Reeb–Wolf [1306.4352v3](https://arxiv.org/abs/1306.4352v3) Theorem 3, Cor 4, Prop 5,6 and Prop 8 pp.9–21 body read. Finite exact reset not attained; approximate limit is not physical zero-speed device data.

## C. Thermal free energy

Energy preserving unitary and Gibbs append/discard maps γ→γ because total Gibbs ∝exp(−β(H⊗I+I⊗H_B)) is invariant. F(ρ)−F(γ)=kBT D(ρ||γ) (natural units), so relative entropy DPI yields monotonicity. Generalized second laws involve specific Rényi divergences and catalytic return/error hypotheses, especially energy-diagonal (“classical”) states; general coherent transitions have further constraints. Brandão et al. [1305.5278](https://arxiv.org/abs/1305.5278), sections on classical/quantum second laws and cyclic catalysts; [1111.3882](https://arxiv.org/abs/1111.3882) thermal operations; Goold et al. [1505.07835v3](https://arxiv.org/abs/1505.07835v3) Sec III Example 3 and Sec VI thermal machines. Independent proof of family and precise applicability still needed [#498](https://github.com/alinademi/quantum-algos/issues/498). No machine efficiency or measured heat claim.

Disposition: historical Landauer repair confirmed, finite lab passed; generalized transition proof/scope [#498](https://github.com/alinademi/quantum-algos/issues/498). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #67)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link points at a moving branch; read it at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits), including the [2026-12-06 source manifest](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json).

**Repairs and dependencies merged.**

- #498 (closed; lesson commit `926dcd742d78fd9174490d271e83c3692228ae55`, merged by `4aefb6a7b4add0fed7256b81868ea9708d408f1b` and `852be2b3e4b549c59c65006f8df14f669df41a4d`; record [thermal-second-laws-498.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/thermal-second-laws-498.md), exact check [thermal-second-laws-498-check.py](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/thermal-second-laws-498-check.py)): `mdx:38` now states the generalized second laws as necessary conditions only, under exact hypotheses (finite system, fixed H, T>0, energy-diagonal states, energy-diagonal catalyst returned exactly and uncorrelated, α>0), separates the approximate and catalyst-error models, and adds the time-translation coherence restriction. This is the only commit to `quantum-thermo.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`. Ledger row 4 ("theorem/domain gate #498") is now PROVEN for the stated necessary family, and SOURCE-VERIFIED for the model distinctions (Brandão et al. Theorems 18 and 20).

**Re-verified on the candidate (current lesson lines):**

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 3 | `mdx:38` "ordinary nonequilibrium free energy F=tr(Hρ)−kBT ln2 S(ρ) cannot increase" | PROVEN | Unchanged in substance. F(ρ)−F(γ)=k_BT D(ρ‖γ) (S in bits times ln2) and thermal operations preserve γ, so the DPI gives monotonicity (ledger C). |
| 4a | `mdx:38` "every F_α = k_BT D_α(p‖g) − k_BT ln Z with α>0 must also be nonincreasing for an exact transition", D_α = (α−1)⁻¹ ln Σ p_i^α g_i^(1−α) | PROVEN | Own argument: a thermal operation on energy-diagonal inputs induces a column-stochastic K with Kg = g; with r_i = p_i/g_i and weights K_ji g_i/g_j, Jensen on x^α (convex for α>1, concave for 0<α<1, sign restored by 1/(α−1)) gives D_α(Kp‖g) ≤ D_α(p‖g); α=1 by continuity. D_α is additive on products, so an exactly returned uncorrelated diagonal catalyst cancels. Numerical sanity check: 3000 random Gibbs-preserving maps, α ∈ {0.3, 0.7, 1, 2, 5}, 0 violations. Formula and sign convention agree with Brandão et al. 1305.5278v4 Eqs. (2)–(3), PDF p. 2 (sgn(α)=1 for α>0) and the monotone statement for α≥0, PDF p. 3. |
| 4b | `mdx:38` "These are necessary conditions, not a sufficiency claim" | PROVEN | The family adds constraints beyond F₁: H=0, g uniform on 3 levels, p=(3/5,2/5,0) → p'=(7/10,3/20,3/20). Recomputed S(p)=0.67301 < S(p')=0.81881 nats (F₁ falls) but Σp²=13/25 < Σp'²=107/200 (F₂ rises), so the transition is ruled out. `python3 -I -B docs/audits/proofs/thermal-second-laws-498-check.py`: "Exact F1 decrease / F2 increase example PASS". |
| 4c | `mdx:38` "Brandão et al. 2015, Appendix F, Theorems 18 and 20 distinguish more complete criteria for approximate target preparation from different catalyst-return error models; a small trace-distance error on an arbitrarily large catalyst is not equivalent to exact return" | SOURCE-VERIFIED | Re-read 1305.5278v4: Appendix C "Catalytic thermal operations" PDF p. 13 (exact return); Theorem 18 (second laws for block-diagonal states) PDF p. 23; Theorem 20 (borrowed qubit) PDF p. 24; catalyst-error regimes Appendix G per the #498 record (PDF p. 27). |
| 4d | `mdx:38` "thermal operations are covariant under time translation and cannot create such coherence from an energy-invariant input with energy-invariant ancillas" | PROVEN | [U, H+H_R]=0 and e^(−iH_R t) γ_R e^(iH_R t) = γ_R give E(T_t(X)) = T_t(E(X)); if [X,H]=0 then E(X) is invariant for all t, so [E(X),H]=0. Example: H=E\|1⟩⟨1\|, \|1⟩ has F=E and \|+⟩ has F=E/2, so F allows \|1⟩→\|+⟩ but covariance forbids it. |
| 1, 5 | `mdx:16,22,28–36`, lab: Q ≥ k_BT ln2 · n h₂(p) | PROVEN | Unchanged since #398. Recomputed k_B·300 K·ln 2 = 2.870978885×10⁻²¹ J (k_B = 1.380649×10⁻²³ J/K exact); p=0 or 1 gives 0. Matches the reviewer's 2.87098×10⁻²¹ J. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. All bodies byte-identical to the 2026-12-06 issue-413 manifest and, for 1305.5278v4, 1111.3882 and 1505.07835v3, to the #498 record. Bodies kept outside Git (arXiv non-exclusive licence; Landauer is a 2000 IBM reprint hosted on a university page, redistribution not established); re-fetch from the URL. Text read with macOS PDFKit.

| Key | URL opened | Version | HTTP | Bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| landauer-1961 (lesson link) | https://www.cpt.univ-mrs.fr/~verga/pdfs/Landauer-1961uq.pdf#page=1 | IBM J. Res. Dev. 44 (2000) reprint of 1961 paper, 9 pages | 200 | 833997 | `aca8682acbc592a2069ee525fec9c64499833c9b19902ba07720444e07b240cc` | PDF p. 1 "REPRINTED FROM IBM JOURNAL OF RESEARCH AND DEVELOPMENT, VOL. 5, NO. 3, 1961", R. Landauer | p. 1 start of paper |
| goold-2016-thermo | https://arxiv.org/pdf/1505.07835v3 (#page=16, #page=24) | arXiv v3 | 200 | 1536088 | `055b7441287bccc7ff27a3a76363eac9344e2dd047db5142c6cd5ff4574d2498` | arXiv id | PDF p. 16 "Example 3: Landauer's principle"; PDF p. 24 "VI. QUANTUM THERMAL MACHINES" |
| brandao-2015-second-laws (lesson link) | https://arxiv.org/abs/1305.5278v4 | arXiv v4 (25 Sep 2014) | 200 | 46094 | `435ad1e6ad2ab9510864427d5cad35eadcd721510ce734cb3b703a598a870218` | abstract page | reader link |
| same | https://arxiv.org/pdf/1305.5278v4 | arXiv v4, 41 pages | 200 | 1069746 | `a1d8089c3751d956f4f316b44bfa6a3b50cd83dccd7e5eae3c0a9257682067f0` | PDF p. 1 "arXiv:1305.5278v4", title "The second laws of quantum thermodynamics" | PDF p. 2 Eqs. (2)–(3); p. 3 monotones; p. 13 Appendix C; p. 23 Theorem 18; p. 24 Theorem 20 |
| brandao-2013-thermal (lesson link) | https://arxiv.org/abs/1111.3882 | abstract resolves to v3 | 200 | 43199 | `6c42686cf45f402e2d88de9e04e2a5992a2d014c7d4c0022f13fe29217064203` | abstract page | reader link |
| same | https://arxiv.org/pdf/1111.3882 | arXiv v3 (6 Oct 2013), 17 pages | 200 | 463786 | `ac35cd8390596ee2c380ab8d4c1e2772c94ac6e2dd8c4201f645441f5ec481be` | PDF p. 1 "arXiv:1111.3882v3", title "The Resource Theory of Quantum States Out of Thermal Equilibrium" | PDF pp. 1–2 energy-preserving thermal operation framework |
| reeb-2014-landauer | https://arxiv.org/pdf/1306.4352v3#page=9 | arXiv v3 | 200 | 666485 | `18539e266db33cb8934113cfa423d861281b59f3235eb81c8d373d6397db2fba` | arXiv id | PDF p. 9 "Theorem 3 (Equality form of Landauer's Principle)" |
| reeb-2014-landauer | https://arxiv.org/abs/1306.4352v3 | arXiv v3 | 200 | 42214 | `b5a7448a7a82aceab5c6db554c138323cab01bc347fd49b02b79aff95b95dbff` | abstract page | ledger B link |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/quantum-thermo.test.ts`: 3/3 pass. `python3 -I -B docs/audits/proofs/thermal-second-laws-498-check.py`: PASS. Lesson, simulator and tests are byte-identical to `main` `28fde4af`, so no new build or browser run is claimed here; the #498 record holds the build and 4-width browser run for this lesson text.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, quantum-thermo)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `quantum-thermo` (batch 17): None.

**Source gap, 2026-12-11 (finding on the Verga copy).** The Landauer 1961 reader link was a personal copy at cpt.univ-mrs.fr/~verga/pdfs, not an author, publisher or repository release, so it is dropped under the #399 and #504 rule. `quantum-thermo.mdx:38` and `reversible.mdx:28` (the same registry row) now cite Landauer (1961) as paywalled with no reader link; registry row `landauer-1961-heat` has URL `-` and a paid, body-not-read note, and the `reversible` pick row for it is removed. No lawful free copy was found (OpenAlex: closed, no repository full text; the IBM Journal PDF path is not served). Legal route: IBM Journal of Research and Development 5(3) 183 (DOI 10.1147/rd.53.0183) or a library. The claim keeps its free support: Goold et al. 2016, Example 3 (arXiv:1505.07835, linked in the same sentence) and Reeb and Wolf 2014 Theorem 3 (arXiv:1306.4352, linked just before it) give Q >= k_B T ln 2 for resetting a bit. The Landauer manifest row above, if any, is history and is no longer used as evidence.
