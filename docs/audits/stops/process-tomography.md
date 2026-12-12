# process-tomography: independent scientific audit

Audit by GPT, 2026-12-04, [#69](https://github.com/alinademi/quantum-algos/issues/69), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Reconstruct a quantum channel from known spanning inputs and informationally complete readout. Required Needs: tomography, channels. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/process-tomography.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/process-tomography.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/process-tomography.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: spanning inputs and output tomography determine linear channel; one probe not enough | Fixed linear trace-preserving map, known probes/measurements | PROVEN A |
| 22,28: qubit probes span, affine Bloch inversion | Hermiticity preserving TP qubit map | PROVEN A |
| 3,22,28: d^4−d² real parameters, positivity constraints | d→d CPTP Choi | PROVEN B |
| 3,16,22,28: calibration bias and finite shot unphysical inversion | Fixed SPAM / finite statistics | PROVEN C |
| 28,32–35; sim 7–21: bit-flip affine map and readout scaling | Ideal model, no shot or CP fit | PROVEN C: 10 settings, 7 invalid, Guess Unchanged |

## A. Independent reconstruction

ρ_i=(I+r_i·σ)/2. Inputs +Z and −Z give their sum I and difference Z; +X,+Y then recover X,Y. Thus four inputs span real Hermitian space; complex linearity extends to all matrices. Any linear Hermitian-preserving TP map has output tr=1 with affine coordinates r'=t+Mr; measurements X,Y,Z yield its Bloch components. Solve t=(r0'+r1')/2, M_z=(r0'−r1')/2, M_x=r+'−t, M_y=r+i'−t. General d² linearly independent density matrices can be built from computational projectors and pairwise real/imaginative superposition projectors; differences recover off-diagonal Hermitian basis. A single input |0⟩ cannot distinguish I and Z; their action on |+⟩ differs. Chuang–Nielsen [quant-ph/9610001](https://arxiv.org/abs/quant-ph/9610001) Sec III Eq 3.1–3.5 and Poyatos–Cirac–Zoller [quant-ph/9611013](https://arxiv.org/abs/quant-ph/9611013) reconstruction prescription body.

## B. Dimension

J=Σ_ij |i⟩⟨j|⊗E(|i⟩⟨j|); Hermiticity preservation gives J Hermitian on d², hence real dimension d⁴. Partial trace output surjective onto Hermitian d×d (preimage H⊗I/d), so TP constraint tr_out J=I has exactly d² independent real constraints. CP iff J PSD: CP→J=(I⊗E)|Ω⟩⟨Ω|≥0; spectral decomposition of J gives Kraus maps by reshaping its eigenvectors, conversely CP. Positive-definite J of depolarizing map I⊗I/d is interior in affine TP space; positivity imposes inequalities not fewer dimensions there. Thus exact d⁴−d², qubit 12. Unit rank channels are boundary not full dimension.

## C. Model and SPAM

Pauli X conjugates X→X,Y→−Y,Z→−Z, so bit flip mixture M=diag(1,1−2p,1−2p), t=0. Visibility η scales each output readout, giving inferred diag(η,η(1−2p),η(1−2p)), probes (0,0,±η(1−2p)),(η,0,0),(0,η(1−2p),0). p=.25 gives Y,Z half, X unchanged at η=1. For p=.5 erase Y,Z; p=1 flips them. Visibility .8 biases estimates even on identity; finite-shot independent linear expectation estimates are unbiased in ideal calibration but a realization can be unphysical: a single +1 sample for all X,Y,Z on maximally mixed state gives r=(1,1,1) with norm>1. Constrained estimator can introduce statistical bias. Lesson says can bias or make unphysical, not every finite-shot linear estimate biased. The modeled uniform readout noise itself can also be an actual depolarizing channel, hence indistinguishable SPAM in this model. Greenbaum [1509.02921v1](https://arxiv.org/abs/1509.02921v1), Sec 3.2 process tomography and SPAM discussion. No claim hardware data.

Disposition: no confirmed scientific defect in scoped mathematical content, lab and examples; remaining common release/source gates and independent review. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #69)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`. Its "Batch 17 evidence branch" link points at a moving branch; read it at the issue-413 head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/tree/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits) (12-06 manifest: [batch-17-sources-followup-2026-12-06.json](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-sources-followup-2026-12-06.json)).

**Repairs and dependencies merged.** None for this stop. The FAIL review (2026-12-08) found no scientific defect and independently confirmed the SPAM example (p = 0.25, η = 0.8 gives diag(0.8, 0.4, 0.4), not diag(1, 0.5, 0.5)); its findings were the shared gates (sync, scoped source manifest, current candidate checks, native AT, `--links` replay). `process-tomography.mdx`, `.ts` and `.test.ts` have no commit since `fb0c9bf2` and are byte-identical to `main`. Shared lab files changed on `main` since the pin (`MathLab.astro`/`math-lab.ts` announcements `549104ff`, `3e7ba994`; lab validation `951b6e12`, #389); the focused tests below run against them.

**Re-verified on the candidate (lines unchanged, numbers re-derived 2026-12-11 from explicit 2×2 matrices, not the sim):**

| Claim | Lines | Status | Check |
|---|---|---|---|
| Probe formulas t, M_z, M_x, M_y | `mdx:22,28` | PROVEN (§A) | Applied N(ρ) = (1−p)ρ + pXρX to the four probe states and read X, Y, Z: t = 0 and M = diag(1, 1−2p, 1−2p) with all off-diagonal entries 0, for p = 0.25 (diag(1, 0.5, 0.5)), 0.5 (diag(1, 0, 0)) and 1 (diag(1, −1, −1)). |
| Bit flip 1/4 keeps X, halves Y and Z | `mdx:22` | PROVEN | 1 − 2·(1/4) = 1/2. |
| Readout bias | `mdx:3,16,22,28`, lab | PROVEN (§C) | Visibility η = 0.8 scales every column: p = 0.25 gives diag(0.8, 0.4, 0.4); the identity channel (p = 0) gives diag(0.8, 0.8, 0.8), a false depolarizing estimate. |
| One input is not enough (myth) | `mdx:6,16` | PROVEN | The identity and Z-conjugation channels give the same output on |0⟩ but differ on |+⟩. |
| d⁴ − d² real parameters | `mdx:3,28` | PROVEN (§B) | d = 2: 12; d = 3: 72. |

**Source manifest (new, scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (redistribution not established for any of them); re-fetch from the URL. Text read with macOS PDFKit. Every body is byte-identical to the 12-06 manifest row.

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| nielsen-2021-gst (lesson link `#page=9`) | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/ | Quantum 5, 557 (2021); body carries arXiv:2009.07301v2 | 200, 2292038 bytes | `2be2de673b3e5c5006d6b6435a829eb80d247960b4390e9d696eda2b353d9bb2` | Title "Gate Set Tomography", arXiv id on p. 1 | PDF p. 9 §2.2 "State, Process, and Measurement Tomography" (anchor opens here); PDF p. 10 §2.2.2 process tomography, known fiducials, full-rank conditions |
| greenbaum-2015-gst (lesson link `#page=19`) | https://arxiv.org/pdf/1509.02921v1 | arXiv v1 (9 Sep 2015) | 200, 546207 bytes | `b2083e0b241dff4df7ccf8ec0b4c0db8489315a6923c53d927ddda72c682cabd` | Title "Introduction to Quantum Gate Set Tomography", arXiv id | PDF p. 19 §3.2 QPT, Eq. (3.2); PDF pp. 19–20: faulty SPAM gates make QST and QPT estimates faulty |
| chuang-1997-qpt (lesson link in `mdx:28`, abs page) | https://arxiv.org/abs/quant-ph/9610001 | abs page | 200, 40161 bytes | `47aead3d0083cd16d3cdf2412358397a3d9ab6378231262d1c6293df1529314d` | arXiv id, title | Abstract |
| chuang-1997-qpt body | https://arxiv.org/pdf/quant-ph/9610001v1 | arXiv v1 (1 Oct 1996) | 200, 124249 bytes | `92e04ea4005b02dfad7d9c4fd083e9a3850abfa5718afad2ad05a9910ae845f5` | Title "Prescription for experimental determination of the dynamics of a quantum black box", Chuang and Nielsen | PDF p. 2 §III, Eqs. (3.1)–(3.5) reconstruction procedure |
| poyatos-1997-qpt (lesson link and pick, abs page) | https://arxiv.org/abs/quant-ph/9611013 | abs page | 200, 39448 bytes | `98082facf660ba52215d59df18e87f4e6e8241ec98d96c5ae13538c7c73c7dac` | arXiv id, title | Abstract |
| poyatos-1997-qpt body | https://arxiv.org/pdf/quant-ph/9611013v1 | arXiv v1 (10 Nov 1996) | 200, 340560 bytes | `94170faaeac8cf4d519b676dbb9ce61272ad97c920ff66703ccf01cac20ae760` | Title "Complete Characterization of a Quantum Process: the Two-Bit Quantum Gate", Poyatos, Cirac, Zoller | PDF p. 1 title and reconstruction prescription (credit only) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/process-tomography.test.ts`: 2/2 pass. No build or browser run: the lesson, sim and tests are byte-identical to `main`, and the shared MathLab changes carry their own browser checks (#389 and the announcement commits).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader and manual contrast: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, process-tomography)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `process-tomography` (batch 17): None.
