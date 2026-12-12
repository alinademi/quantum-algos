# magic: independent scientific audit

Audit by GPT, 2026-12-04, [#68](https://github.com/alinademi/quantum-algos/issues/68), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Efficient stabilizer computation, magic states supply missing non-Clifford resource. Required Needs: resource-theories, universal. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/magic.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/magic.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/magic.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: stabilizer free states/ops, efficient classical simulation | Efficiently specified stabilizer inputs, sampled outcomes, polynomial gates/qubits | PROVEN tableau outline A; full theorem/complexity gate [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 22,28: pure T injection and universality, consumption per successful injection | Ideal stabilizer circuit + pure resource | PROVEN injection A; full dense universality [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 22,28: single-qubit octahedron and noisy T threshold | Bloch radius r∈[0,1] | PROVEN B |
| 28: H-type vs T-type names, distillation thresholds, finite-copy limits, odd-d bound magic | BBK protocols, Wigner-positive mixed states | SOURCE-VERIFIED Bravyi–Kitaev Sec VII, Campbell–Browne and Veitch body; independent theorem gate [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 28: historical classical cost 2^(.47t), 2^(.228t), relative error/output L1 | Explicit Clifford+T on \|0^n⟩, computational output, polynomial precision factors | SOURCE-VERIFIED Bravyi–Gosset Eqs 2–4; full independent runtime proof [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 32–35/sim: not general magic monotone or hardness test | 6 finite settings | PROVEN B; 4 rejected invalids, Guess No |

## A. Stabilizer and injection

A stabilizer state is specified by n independent commuting signed Pauli generators. Clifford conjugation of each generator updates a 2n-bit symplectic vector and phase in polynomial time. Pauli measurement either commutes with all and is determined by stabilizer membership (linear solve), or anticommutes with one: probabilities half by that generator reversing sign; replace one anticommuting generator with outcome sign, multiply others by old pivot to commute. Follow feedback, sample initial efficiently specified mixtures and discard (can retain tracked ignored qubits); no need enumerate 2^n amplitudes. Aaronson–Gottesman [quant-ph/0406196](https://arxiv.org/abs/quant-ph/0406196), tableau sections. Full bit-complexity/mixture qualifications and universal generating set proof follow-up [#497](https://github.com/alinademi/quantum-algos/issues/497). Inject |T⟩ via CNOT data control ancilla target, measure ancilla Z. Input α|0⟩+β|1⟩ gives unnormalized data (α,ωβ)/√2 for 0 and (ωα,β)/√2 for 1, ω=e^(iπ/4). Second is ω T†|ψ⟩/√2 and S correction gives ωT|ψ⟩/√2; probabilities 1/2. Consumes one resource per ideal injection; not all implementations or arbitrary noisy magic.

## B. Hull proof

Pure one-qubit stabilizers ±x,±y,±z. Any convex combination satisfies |x|+|y|+|z|≤1 by triangle inequality. Conversely weights |r_i| on signed axis vertices and remaining weight on origin (average opposite vertices) realize any vector in this octahedron. |T⟩ has x=2Re(ω/2)=1/√2, y=2Im(ω/2)=1/√2,z=0; mixture with I/2 scales vector r. Thus sum √2r and outside exactly r>1/√2. .5 inside, 1 outside, boundary included. All rows matched independently using Pauli expectation and triangle inequality; fixed menu no exact threshold input.

## C. Sources and limits

Veitch et al. [1307.7171v1](https://arxiv.org/abs/1307.7171v1) stabilizer resource definitions; Bravyi–Kitaev [quant-ph/0403025](https://arxiv.org/abs/quant-ph/0403025) H/T directions and Sec VII discussion; Campbell–Browne [0908.0836](https://arxiv.org/abs/0908.0836) finite-copy distillation limits (not a proof of qubit bound magic under unlimited copies); Veitch et al. [1201.1256](https://arxiv.org/abs/1201.1256) Wigner simulation class. Bravyi–Gosset [1601.07601](https://arxiv.org/abs/1601.07601), Eqs (2)–(4) and appendix: estimating output probability multiplicatively and L1-approximate sampling are different problems, β=(log₂7)/6≈.4679 and γ≤−2log₂cos(π/8)≈.2284. Historical upper bounds not classical lower bounds. No independent full construction of decomposition, stochastic estimator, distillation and odd-dimensional bound theorem in this audit; [#497](https://github.com/alinademi/quantum-algos/issues/497). Mathematical claims on threshold not inferred from simulator.

Disposition: hull and injection verified; larger theorem proofs remain [#497](https://github.com/alinademi/quantum-algos/issues/497). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.

## Follow-up, 2026-12-11 (Claude, #68)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `fb0c9bf2`, including the rows left to #497. Its batch links point at the moving branch `issue-413-batch-17-evidence`; read them at its head [`6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c`](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17.md) (with the [2026-12-06 follow-up](https://github.com/alinademi/quantum-algos/blob/6dcbe8a2fe040ba9730e3a9f9f3aa28f2e41507c/docs/audits/batch-17-followup-2026-12-06.md)).

**Repairs and dependencies merged.**

- #497 (closed; commit `d80fd71f`, merges `b9b4db75` and `d991934e`; record [magic-497/README.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/magic-497/README.md), checker [check.py](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/magic-497/check.py)): independent proofs of efficient stabilizer sampling (§1), injection and approximate universality (§2), historical distillation recurrences (§4), the odd-prime positive-Wigner obstruction (§5) and the Bravyi–Gosset rank and exponents (§6). Lesson lines 16, 22, 28 and `docs/curriculum.md:323` corrected (efficient input and feedback; finite-protocol quantifier; odd-prime dimension; no hardness from magic). CB Theorems 1–2 and BK §VII are reported under #526. This closes every ledger row left to #497 and the reviewer's finding that the finite hull test cannot establish simulation, injection, universality or distillation claims.
- This is the only commit to `magic.mdx`, `.ts` or `.test.ts` since `fb0c9bf2`.

**Re-verified on the candidate (current lesson lines).** Numbers re-derived here with `python3 -I`, not copied.

| Row | Current text and lines | Status | Check |
|---|---|---|---|
| 1 | `mdx:22` "With efficiently sampled stabilizer inputs and efficient classical feedback, a classical computer can sample the outcomes of these circuits in polynomial time"; `mdx:28` "(including efficiently sampled mixtures) and efficient classical feedback" | PROVEN | #497 §1 (tableau update, Pauli measurement rule, sampled inputs and feedback). Aaronson–Gottesman v5 PDF pp. 4–6 §III. |
| 2 | `mdx:16` kid "Together the tools can approximate any quantum circuit"; `mdx:22` "Clifford plus T is universal" | PROVEN | #497 §2. Injection re-checked here: data α\|0⟩+β\|1⟩, ancilla \|T⟩, CNOT data→ancilla, measure ancilla Z: each outcome has probability 0.5; outcome 0 leaves T\|ψ⟩, outcome 1 after S leaves T\|ψ⟩ up to phase (overlap 1.0 for α = 0.6, β = 0.8i). |
| 3 | `mdx:22,28` hull: \|T⟩ Bloch (1/√2, 1/√2, 0), noisy sum √2r, outside iff r > 1/√2 | PROVEN (unchanged) | x = y = 0.707107; √2·0.5 = 0.707107 ≤ 1 (inside), √2·1 = 1.414214 > 1 (outside). |
| 4 | `mdx:28` "Their particular distillation protocols improve fidelity only above their own thresholds"; "Campbell and Browne ... for each fixed finite-copy stabilizer protocol, there are non-stabilizer qubit inputs near the center of an octahedron face whose magic-state fidelity the protocol cannot improve. This is not a single obstruction for all block sizes." | PROVEN (thresholds §4); SOURCE-VERIFIED | CB v3 PDF p. 2 Theorems 1–2 (any protocol on a fixed device; states just above the faces). BK v2 PDF p. 13 §VII open problem. |
| 5 | `mdx:28` "For qudits of odd prime dimension, Veitch et al. (2012, §§III–IV) proved that some non-stabilizer states with nonnegative discrete Wigner functions cannot be distilled into negative-Wigner magic states" | PROVEN | #497 §5 (qutrit example, Clifford maps preserve Wigner positivity). Veitch v4 PDF p. 10 §IV, Theorem 4. |
| 6 | `mdx:28` Bravyi–Gosset 2^((log₂7)t/6) ≈ 2^(0.47t), 2^(0.228t), historical upper bounds | PROVEN; SOURCE-VERIFIED (unchanged text) | log₂7/6 = 0.467892; −2log₂cos(π/8) = 0.228447. BG v3 PDF pp. 1–2 Eqs. (2)–(4). |
| 7 | `mdx:28` de Wolf link now `https://arxiv.org/pdf/1907.09415v6#page=188` | SOURCE-VERIFIED | v6 PDF p. 188 "20.4 T-gates and magic states"; body byte-identical to the CWI copy in the issue-413 manifest (`b797f416…`). |

**Source manifest (new, scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv licences; de Wolf notes copyright, redistribution not established); re-fetch from the URL. Every PDF body is byte-identical to the #497 [sources.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/proofs/magic-497/sources.md) row; the de Wolf and Veitch 2014 rows also match the issue-413 manifest at `6dcbe8a2`. Text read with macOS PDFKit.

| Key | URL opened | Version | HTTP, bytes | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| aaronson-2004-stabilizer (lesson link) | https://arxiv.org/pdf/quant-ph/0406196v5 (abs 200, 43193 bytes, `5cb43e6b…`) | arXiv v5 (latest) | 200, 314174 | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | Title "Improved Simulation of Stabilizer Circuits" | PDF p. 1 Gottesman–Knill statement; pp. 4–6 §III |
| veitch-2014-magic (reader pick) | https://arxiv.org/pdf/1307.7171v1 (abs v1 200, 40827 bytes, `3a3c87dd…`) | arXiv v1 | 200, 846160 | `9b67289a01f655d54aaf8d8fb39b219eb9bbe9fc359745a723a15e61518bcf95` | Title "The Resource Theory of Stabilizer Computation" | PDF pp. 3–5 §II, Definition 1 |
| bravyi-2005-magic (reader pick) | https://arxiv.org/pdf/quant-ph/0403025v2 (abs 200, 42094 bytes) | arXiv v2 (latest) | 200, 306043 | `10f50c4d23b916068cb5e0de5e77db100bbaf33b8355da61dfaddcd4d61f2a59` | Title "Universal Quantum Computation with ideal Clifford gates and noisy ancillas" | PDF pp. 2–3 Definition 1; §§V–VI; p. 13 §VII |
| dewolf-notes (reader pick) | https://arxiv.org/pdf/1907.09415v6#page=188 | arXiv v6 | 200, 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 239-page notes; §20.4 heading | PDF p. 188 §20.4 |
| campbell-2010-bound | https://arxiv.org/pdf/0908.0836v3 (abs 200, 41193 bytes, `23bab80a…`) | arXiv v3 (latest) | 200, 1381646 | `01039817e04a16e265913f2c2cdc2f121538ccc78e1031039672bcd4b8644e15` | Title "Bound States for Magic State Distillation in Fault-Tolerant Quantum Computation" | PDF p. 2 Theorems 1–2 |
| veitch-2012-negativity | https://arxiv.org/pdf/1201.1256v4 (abs 200, 41934 bytes) | arXiv v4 (latest) | 200, 796189 | `422cbf78428aca18d43563bf85a17c478d291aec64884962bc48c340bf0cd46f` | Title "Negative Quasi-Probability as a Resource for Quantum Computation" | PDF p. 10 §IV, Theorem 4; bound states |
| bravyi-2016-clifford | https://arxiv.org/pdf/1601.07601v3 (abs 200, 43552 bytes, `abf383d6…`) | arXiv v3 (latest) | 200, 615351 | `9eec83e784f5a7fa9800ba5e21462c8776adf9f79796785e9614dd65dbb380ca` | Title "Improved classical simulation of quantum circuits dominated by Clifford gates" | PDF pp. 1–2 Eqs. (2)–(4) |

The issue-413 manifest also lists the old CWI de Wolf URL (`homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=188`, same SHA-256); the lesson no longer links it. The IOP URL for Veitch 2014 is listed with HTTP 403 in the access table of `docs/references.md`; it is not a reader link.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/magic.test.ts`: 2/2 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; #497 recorded its build and 4-width browser run on its candidate (record above).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Native screen reader: not run; tracked in batch issue #496 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, magic)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `magic` (batch 17): None.
