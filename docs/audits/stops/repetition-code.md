# Scientific audit — repetition-code (#93, Batch 20 #416)

Audited revision: `9900a05529e32cf134fd66b57f45181ec5eb1f60`. [Curriculum](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/docs/curriculum.md#L486), [reading picks](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/docs/references.md#L2105-L2107), [lesson](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/content/stops/repetition-code.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/lib/sims/repetition-code.ts), [tests](https://github.com/alinademi/quantum-algos/blob/9900a05529e32cf134fd66b57f45181ec5eb1f60/src/lib/sims/repetition-code.test.ts). Required Needs: error-correction, hadamard; internal routes verified by pinned registry/build. All statements at front matter, kid/student/engineer and lab reviewed as grouped below.

### Claim ledger — proven

- L16–30,36–45: CNOT map as #89, code basis |000>,|111>, check projectors (I±ZZI)/2 and (I±IZZ)/2. X0,X1,X2 give 10,11,01 from parity of the affected edges; X1 codeword a|010>+b|101> restored by X1. For Z on any wire, the 000 amplitude unchanged and 111 negated; no syndrome. Y=iXZ yields logical Z after X correction. Direct check reveals no encoded amplitudes for definite Pauli errors.
- Phase twin: H=1/√2[[1,1],[1,−1]], H²=I, HXH=Z, HZH=X and HYH=−Y by multiplication. H^⊗3V yields a|+++>+b|−−−>, conjugates ZZI/IZZ to XXI/IXX. Z on q1 maps to a|+−+>+b|−+−>; turning back gives 11, applying X in frame equals Z in original. X on any wire is blind logical Z; Y leaves phase (up to phase). In either basis two different protected flips yield syndrome of remaining flip because XXX commutes, leaving logical X. General one-wire channel not covered (KL PZP not scalar in bit basis, conjugate in phase basis). For independent protected flips with probability p, failure=3p²(1−p)+p³=3p²−2p³; better than p only 0<p<1/2 (not a claim of physical threshold). Checks assumed perfect; same argument for reference-entangled logical input linear in its coefficients. F is squared overlap not universal guarantee.
- Myth and kid analogy: 3 qubits are entangled codeword, not clones. Phase error is invisible in computational measurement but relative phase changes.

### Body evidence

[Watrous, Repetition codes: Encoding qubits / Modified repetition code](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#modified-repetition-code-for-phase-flip-errors), official public indexed body headings Encoding and modified code, H after encoding; direct fetch 403, [author notes §13.1 pp.374–384](https://arxiv.org/pdf/2507.11536) support exact circuit and blind spots. [IBM Error correction II §1.2](https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii#12-a-worked-example-the-three-qubit-repetition-code) indexed body, direct 403. [Google 2021 arXiv:2102.06132 abstract + Fig.1](https://arxiv.org/pdf/2102.06132), repeated 1D checks in superconducting grid suppress bit OR phase separately; no proof of full arbitrary protection. [Aaronson §27.2](https://www.scottaaronson.com/qclec.pdf#page=238) offers freely accessible textbook-equivalent derivation; Nielsen–Chuang 10.1 original closed text not reobtained.

### Lab (L51–54)

144 cases = 2 code modes × 6 states × 12 fault selections, independent matrix H and tensor single Paulis, all state vectors in physical and check bases, probability/syndrome, selected repair, output and squared fidelity verified. Readout rows run exhaustively; six decimal approximate, global phase ignored. Default phase, Z1, syndrome 11, Z on q1 (Guess), F=1. Wrong X/no repair contradict conjugation. Invalid mode/start/fault rejected. No P1/P2.

## Verification and disposition

Independent oracle: [batch-20-check.mjs](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-check.mjs), independently written using explicit complex matrices, binary symplectic algebra, and logical-Pauli comparisons, not using implementation helpers as oracle. [Raw results](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-results.txt); [browser script](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser.mjs), [80 visit records](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser-results.jsonl), [source-check evidence](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-source-results.txt). Shared evidence pinned to the immutable artifact commit 89a6f0624a9005e58a961a03adbf6e532b5b75a7. All tests 3,269/3,269, build 345 pages, typecheck 803 files, 0 errors/0 warnings/181 hints. Each stop exercised at 320/390/768/1280 pixels × light/dark × 3 depths in real Chromium 158.0.8127.0; keyboard incorrect/correct Guess, select/input Calculate and Reset, MathML namespace, page overflow, targets ≥24px, reduced motion and axe WCAG tagged rules. 0 automated violations or browser errors. Axe reported contrast incomplete; no native screen reader/display/speech tool found. NOT certification: #514 native/manual contrast/AT; #513 direct reference replay (see exact source failures, no broken-link inference). No lesson/sim modifications, no lesson/release PASS, no closure. P1 none established; P2 claim/scope gaps specified below; P3 source/access verification where applicable.

## Follow-up, 2026-12-11 (Claude, #93)

Base: `main` at `e168ef2390c3e338e4dc5208de5c068651bbcf23`, merged into this branch. The original ledger above stays as written against pinned `9900a055`. Its shared evidence links already point at the immutable commit `89a6f0624a9005e58a961a03adbf6e532b5b75a7`. The 12-06 continuation and its source JSON are on the moving `issue-416-audit-batch-20` branch; read them at its head [`3e784b88ac76d791abd17fc6fb9d857646b01685`](https://github.com/alinademi/quantum-algos/blob/3e784b88ac76d791abd17fc6fb9d857646b01685/docs/audits/batch-20-followup-2026-12-06.md).

**Repairs merged: none touching this stop.** `repetition-code.mdx`, `repetition-code.ts`, `repetition-code.test.ts` and the shared `error-correction.ts` (inputs) are byte-identical to the pin. Curriculum row [`docs/curriculum.md:486`](https://github.com/alinademi/quantum-algos/blob/e168ef2390c3e338e4dc5208de5c068651bbcf23/docs/curriculum.md#L486) and picks [`docs/references.md:2129-2131`](https://github.com/alinademi/quantum-algos/blob/e168ef2390c3e338e4dc5208de5c068651bbcf23/docs/references.md#L2129-L2131) are unchanged in content.

**Review check: H swaps X and Z, opposite-axis errors stay logical, two protected flips become a logical flip; tests cover selected Pauli faults, not arbitrary channels.** Confirmed against the current lines: `mdx:3`, `:6`, `:30`, `:43`, `:45` say neither code alone corrects arbitrary single-qubit errors; `:45` says a pair of protected faults leaves a logical X and the guarantee must hold for all inputs; the lab `notShown` says ideal syndromes for chosen Pauli errors only.

**Re-verified on the candidate (current lesson lines, same as the pin).** Independent pure-Python script with explicit 2×2 and 8×8 complex matrices (Kronecker products, check projectors (I ± C_iC_j)/2 with C = Z or X, physical correction, decoding by overlap with the two codewords), not the sim.

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| H conjugation | `mdx:28`, `:43` H² = I, HXH = Z, HZH = X; phase code H^⊗3 V | PROVEN | Matrix products exact; also HYH = −Y. Phase codewords H^⊗3|000⟩ = \|+++⟩, H^⊗3|111⟩ = \|−−−⟩. |
| Syndrome tables | `mdx:26`, `:41`, `:43` X0, X1, X2 → 10, 11, 01 (bit); Z0, Z1, Z2 same table (phase) | PROVEN | Every one of the 144 cases has exactly one syndrome with probability 1 (tolerance 1e-12). Protected single faults give 10, 11, 01; I gives 00. |
| Blind spots | `mdx:28`, `:41`, `:43` Z on bit code and X on phase code: syndrome 00, logical Z; Y leaves logical Z after repair | PROVEN | Bit code, \|+⟩, Z1: syndrome 00, F = 0. Phase code, \|+⟩, X1: 00, F = 0; on \|0⟩, F = 1 (state-specific survival, as `mdx:45` says). Bit code, (3/5, 4i/5), Y1: syndrome 11, repair X1, F = 0.0784 = \|0.36 − 0.64\|². |
| Two faults | `mdx:30`, `:45` pair of protected faults → logical X | PROVEN | Bit X0X1 and phase Z0Z1: syndrome 01, repair on q2, residual of weight 3 (logical X); F = 1 on \|+⟩ only because \|+⟩ is an X eigenstate. |
| Lab, Guess | `mdx:51`; default phase, \|+⟩, Z1 | PROVEN | All 144 settings (2 codes × 6 inputs × 12 faults): syndrome, chosen repair and squared fidelity equal the sim's `repeatCode` (0 mismatches, tolerance 1e-8); 88 settings restore the input. Default: syndrome 11, "Z on q1", F = 1; Guess answer index 2 ("Z on q1"). Focused tests 3/3. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (IBM and author pages not redistributable; arXiv non-exclusive licence); re-fetch from the URL. Text read with macOS PDFKit. PDF hashes equal the 12-06 JSON at `3e784b88`. The IBM pages returned 403 to curl on 12-06; today all return 200 with the anchor ids present. HTML hashes only identify what was served.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| watrous-2025-understanding (picks 1–2) | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes | publisher page | 200, 580387 | `314d95e6ec019021db86193a925eacfc691bcafebff08884c691b65fc30faf4c` | Title "Classical repetition codes \| IBM Quantum Learning" | `id="encoding-qubits"`, `id="modified-repetition-code-for-phase-flip-errors"` ("We've observed that the 3-bit repetition code is completely oblivious to phase-flip errors ..."), `id="bit-flip-errors"` |
| watrous-2025-understanding (body, author text) | https://arxiv.org/pdf/2507.11536v1 | arXiv v1 | 200, 2268851 | `e09d60732742de25542b69b3ebaeded0b47615c2618060aade297aebe72f81cc` | arXiv id, title, author | PDF p. 380 §13.1 start; p. 383 bit-flip errors; p. 386 phase-flip errors; pp. 387–390 modified code, Figs. 13.7–13.10 |
| ibm-course-toolsadvantage (pick 3) | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii | publisher page | 200, 2016008 | `efa6c825a0f4a3311f6c37cffa60cc0f5e1dc156478f16ebb2c1361e186cf4fd` | Title "Error correction II \| IBM Quantum Learning" | `id="12-a-worked-example-the-three-qubit-repetition-code"`, heading "1.2 A worked example: the three-qubit repetition code" (protected only against bit flips) |
| aaronson-2018-notes (audit evidence) | https://www.scottaaronson.com/qclec.pdf | author PDF | 200, 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Author's own site | PDF pp. 238–240 §27.2, Fig. 27.2 encoding circuit, phase-flip discussion |
| - (Google 2021, audit evidence, not a reader link) | https://arxiv.org/pdf/2102.06132 | arXiv v1 | 200, 10700330 | `d296436979f11006368a4846ca0e5269be9771f4964f137ebd80d39e1318eb76` | Title "Exponential suppression of bit or phase flip errors with repetitive error correction" | PDF p. 1 abstract: bit or phase flips suppressed separately, 5 to 21 qubits |

No paywalled original is needed: the lesson has no external inline links, and every claim rests on the free bodies above and on the independent proof.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/repetition-code.test.ts`: 3/3 pass. Lesson, sim and tests are byte-identical to `main` and to the pin, so no new build or browser run here; the shared MathLab changes since the pin (#537, #538, #549) were browser-checked under those issues.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #514 (AGENTS.md, Done means, #547).
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, repetition-code)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `repetition-code` (batch 20): None.
