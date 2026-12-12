# Scientific audit — syndrome (#91, Batch 20 #416)

Audited revision: `9900a05529e32cf134fd66b57f45181ec5eb1f60`. [Curriculum](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/docs/curriculum.md#L487), [reading picks](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/docs/references.md#L2108-L2110), [lesson](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/content/stops/syndrome.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/lib/sims/syndrome.ts), [tests](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/lib/sims/syndrome.test.ts). Required Needs: repetition-code, measurement; internal routes verified by pinned registry/build. All statements at front matter, kid/student/engineer and lab reviewed as grouped below.

### Claim ledger — proven

- L16–30,36–42: CNOTs 0→3,1→3,1→4,2→4 on basis |abc>|00> leave data and set helper bits (a⊕b,b⊕c). For arbitrary data and reference, linearity maps a superposition to Σ_s(P_s⊗I_R)|χ>|s>; checks ZZI,IZZ commute, eigenvalues (−1)^s. P_s=product of two (I±S_i)/2; since each is a projector, P_sP_t=δ_stP_s, Σ_s P_s=I. Born rule gives p_s=||P_sχ||², normalized conditional for nonzero p_s. Zero branch has no defined conditional state. This is an exact instrument, not direct measurement of all data.
- L28,42: middle X maps to a|010>+b|101> with both parity 11, factorization; helper measurement leaves data (and reference) unchanged. Each singleton syndrome 00,10,11,01; classical correction exactly restores. Direct data Z measurement leaks amplitudes and dephases superposition (except basis state).
- L44–51: RX(pi/2)=(I−iX)/√2 gives orthogonal code and X1(code) branches, each 1/2, relative coefficients preserved within each; after syndrome only relative branch phase lost. X0X1→01 indistinguishable from X2, residual XXX logical X; Z1→00 logical Z; error class, not unique unknown location. If extraction faulty cannot claim this ideal guarantee. General arbitrary |χ> may reveal partial information; only correctable logical subspaces yield amplitude-independent syndrome, explicitly scoped.
- Myth helper parity only, no clone.

### Body evidence

[Watrous Repetition code revisited, Syndromes](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#syndromes) indexed body: checks stabilize α000+β111, partition Pauli errors; [Bit-flip errors](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors), author [§13.1 and §14.2](https://arxiv.org/pdf/2507.11536), exact parity extraction and projections. [Gottesman §2.1](https://arxiv.org/pdf/0904.2557), nine-qubit checks and measurement; [Terhal Fig.1, §II.A](https://arxiv.org/pdf/1302.3428) parity measurements with ancilla CNOTs, same maps. Direct IBM requests 403, #513; original public bodies accessed. Nielsen–Chuang 10.1 not retrieved independently.

### Lab (L55–58)

42 cases 6 states × 7 faults; independent matrices and basis CNOT parity map generate all 32 joint amplitudes, four exact probabilities and conditional data vectors. On RX90, p00=p11=.5, no data conditional for impossible outcomes. All readouts execute; only ideal helpers paths shown, no sampled shots or recovery gates. Default X1 yields 11 (Guess), other three impossible. Invalid selections rejected. No P1/P2.

## Verification and disposition

Independent oracle: [batch-20-check.mjs](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-check.mjs), independently written using explicit complex matrices, binary symplectic algebra, and logical-Pauli comparisons, not using implementation helpers as oracle. [Raw results](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-results.txt); [browser script](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser.mjs), [80 visit records](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser-results.jsonl), [source-check evidence](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-source-results.txt). Shared evidence pinned to the immutable artifact commit 89a6f0624a9005e58a961a03adbf6e532b5b75a7. All tests 3,269/3,269, build 345 pages, typecheck 803 files, 0 errors/0 warnings/181 hints. Each stop exercised at 320/390/768/1280 pixels × light/dark × 3 depths in real Chromium 158.0.8127.0; keyboard incorrect/correct Guess, select/input Calculate and Reset, MathML namespace, page overflow, targets ≥24px, reduced motion and axe WCAG tagged rules. 0 automated violations or browser errors. Axe reported contrast incomplete; no native screen reader/display/speech tool found. NOT certification: #514 native/manual contrast/AT; #513 direct reference replay (see exact source failures, no broken-link inference). No lesson/sim modifications, no lesson/release PASS, no closure. P1 none established; P2 claim/scope gaps specified below; P3 source/access verification where applicable.

## Follow-up, 2026-12-11 (Claude, #91)

Base: `main` at `e168ef2390c3e338e4dc5208de5c068651bbcf23`, merged into this branch. The original ledger above stays as written against pinned `9900a055`. Its shared evidence links already point at the immutable commit `89a6f0624a9005e58a961a03adbf6e532b5b75a7`. The 12-06 continuation and its source JSON are on the moving `issue-416-audit-batch-20` branch; read them at its head [`3e784b88ac76d791abd17fc6fb9d857646b01685`](https://github.com/alinademi/quantum-algos/blob/3e784b88ac76d791abd17fc6fb9d857646b01685/docs/audits/batch-20-followup-2026-12-06.md).

**Repairs merged: none touching this stop.** `syndrome.mdx`, `syndrome.ts` and `syndrome.test.ts` are byte-identical between the pin and `e168ef23`. The curriculum row (`docs/curriculum.md:487`) and the three reading picks (`docs/references.md:2132-2134`, moved from 2110-2112, text unchanged) are unchanged. The shared MathLab and GuessRun components changed on main for #537, #538 and #549; each was reviewed and browser-checked under its own issue.

**Review check (FAIL 2026-12-08): four CNOTs compute (b0⊕b1, b1⊕b2); 000 and 111 give 00; X on q0, q1, q2 give 10, 11, 01, independent of the logical amplitudes.** Confirmed on the current lines: `mdx:26`, `mdx:39`, `mdx:42` state exactly this map and these syndromes; `mdx:30`, `mdx:51` limit it to at most one X fault with ideal operations and name the X0X1 and Z1 counterexamples. No line claims correction of arbitrary or noisy-readout errors.

**Re-verified on the candidate.** Independent pure-Python script with explicit 32×32 CNOT matrices (q0 leftmost), the projectors P_s built from Z0Z1 and Z1Z2, and the six inputs |0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, (3|0⟩+4i|1⟩)/5. The sim was only compared against it.

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| Parity map | `mdx:26`, `mdx:36-42` | PROVEN | The product of the four CNOT matrices sends every basis ket \|abc⟩\|00⟩ to \|abc⟩\|a⊕b, b⊕c⟩. |
| Projector instrument | `mdx:44-49` | PROVEN | P_s P_t = δ_st P_s and Σ_s P_s = I (entrywise to 1e-12). For all 42 cases the helper-s branch after the circuit equals P_s applied to the damaged data, so the circuit is Σ_s P_s\|χ⟩\|s⟩ and p_s = ‖P_s χ‖². |
| Syndromes carry no logical information | `mdx:28`, `mdx:42`, Guess | PROVEN | Per fault the outcome distribution is the same for all six inputs: none (1,0,0,0), X0 → 10, X1 → 11, X2 → 01, Z1 → 00, X0X1 → 01, RX90 → 00 and 11 with 1/2 each. Guess answer index 3 = "11". |
| RX(π/2) branches | `mdx:49` | PROVEN | On (3\|0⟩+4i\|1⟩)/5: branch 00 has overlap 1 with the encoded state, branch 11 overlap 1 with X1 of it, each p = 1/2. |
| Error class, not error | `mdx:30`, `mdx:51` | PROVEN | Z1 equals logical Z on the code (F = 1, 1, 0, 0, 0, 0.0784 on the six inputs); X0X1 followed by the X2 repair equals X0X1X2 = logical X (F = 0, 0, 1, 1, 0, 0). |
| Lab | all 42 settings | PROVEN | Probabilities and every conditional data ket agree with the sim to 4.4e-16; impossible outcomes have no conditional state in both. Focused tests 3/3. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence; IBM pages under IBM terms); re-fetch from the URL. PDF text read with macOS PDFKit. The PDF and arXiv abstract hashes equal the 12-06 JSON at `3e784b88`. The IBM pages returned 403 on 12-06 and 200 today.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| watrous-2025-understanding (pick) | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#syndromes | live page | 200, 596414 | `a6feedcb02b816fe309b51731accb2b954a13689d2cb07d432012ef3730c411f` | Title "Repetition code revisited \| IBM Quantum Learning"; anchor `id="syndromes"` present | Syndromes: ZZI and IZZ as stabilizers; parity check circuit outputs 00 on the code |
| watrous-2025-understanding (pick) | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors | live page | 200, 580387 | `a0356b7dd429090d749ddc3fcacc017fabd7f3ab0f54b6fcaebcdd3bbe809f92` | Title "Classical repetition codes \| IBM Quantum Learning"; anchor `id="bit-flip-errors"` present | Bit-flip errors: circuit "nondestructively measures the parity" of the two adjacent pairs, at most one flip assumed |
| watrous-2025-understanding (author notes) | https://arxiv.org/pdf/2507.11536v1 | arXiv v1 | 200, 2268851 | `e09d60732742de25542b69b3ebaeded0b47615c2618060aade297aebe72f81cc` | arXiv id, title page | §13.1 Bit-flip errors printed p. 377 (PDF p. 383); §14.2 printed p. 409 (PDF p. 415), syndrome 00 for no error |
| gottesman-2009-intro (pick) | https://arxiv.org/abs/0904.2557 | abstract page | 200, 40059 | `590b1f695d49f8de2bf7b2bfce792ded13d26937ad04a4bebde134ebbc53b67f` | Title "An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation" | Metadata only |
| gottesman-2009-intro (body) | https://arxiv.org/pdf/0904.2557v1 | arXiv v1 | 200, 513193 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | arXiv id, title | §2.1 starts PDF p. 2; p. 3 "measure just what we want to know and no more"; p. 4 ancilla records the error type, then is measured |
| terhal-2015 (audit body evidence) | https://arxiv.org/pdf/1302.3428v7 | arXiv v7 | 200, 1905577 | `527ad18f17e6b85eb6dfc8e69403c77448e7eafbdadadcc386a7f1caa3984b2c` | arXiv id, title | PDF p. 5 Fig. 1 "Measuring parity checks the quantum-circuit way", §II.A parity checks |

The abstract page https://arxiv.org/abs/1302.3428 (200, 41846 bytes) is dynamic; it identifies the paper only. No paywalled original is needed: every claim rests on the free bodies above and on the independent proof.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/syndrome.test.ts`: 3/3 pass. Lesson, sim and tests are byte-identical to `main` `e168ef23` and to the pin, so no new build or browser run here.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #514 (AGENTS.md, Done means, #547).
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, syndrome)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `syndrome` (batch 20): None.
