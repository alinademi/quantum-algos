# randomized-benchmarking — independent scientific audit (#72)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #72](https://github.com/alinademi/quantum-algos/issues/72); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L327](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L327): average gate error from random sequences, robustness to SPAM. Required Needs: noise-channels, clifford-group. Read the pinned [src/content/stops/randomized-benchmarking.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/randomized-benchmarking.mdx), [src/lib/sims/randomized-benchmarking.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/randomized-benchmarking.ts), [src/lib/sims/randomized-benchmarking.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/randomized-benchmarking.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: stationary gate-independent assumptions, average versus worst-case/individual gates, recovery gate and identifiability. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| randomized-benchmarking-01 | Random Clifford sequence + inverse; average gate error not individual or process fidelity (2–6,16,22,28) | Stationary gate-independent Markov noise, uniform Clifford sampling | **PROVEN** | P1 toggling frame; mean channel |  |
| randomized-benchmarking-02 | Clifford 2-design twirl yields depolarizing f; survival A f^m+B (22,28) | CPTP common noise per gate and fixed inverse noise, variable m | **PROVEN** | P1 Pauli-sign/permutation argument |  |
| randomized-benchmarking-03 | r=(d−1)(1−f)/d; f=.98→.01 for qubit (22,28) | Average state fidelity, not entanglement fidelity/diamond norm | **PROVEN** | P2 Haar average |  |
| randomized-benchmarking-04 | SPAM changes A,B not f; inverse included in constants; gate-dependence/leakage/drift caveats (16,22,28) | Nonzero contrast, correct model and fixed SPAM | **PROVEN** | P1; v=0 would make ratio undefined | No general RB claim |
| randomized-benchmarking-05 | Interleaved RB compares target interleaved and reference run (6,28) | Variant, estimates/bounds; noise assumptions | **SOURCE-VERIFIED** | Magesan et al. 2012 §§Theory, experiment | No exact primitive fidelity asserted |
| randomized-benchmarking-06 | Ideal p0,p1 ratio, v>0, no sample/fit; Guess 1% (28,32; sim) | Exact toy; 4×3×4 settings | **PROVEN** | P2; checker verifies unrounded ratio and 9-decimal rows |  |

## Independent derivation and falsification
**P1.** For independent uniformly chosen Cliffords C1,…,Cm, accumulated products Dj=Cj…C1 are themselves independent uniform group elements: the map from C to D is bijective. In the toggling frame, common noise Λ becomes Dj† Λ Dj. Average of product of independent superoperators equals product of their averages, so the state after perfect inverse is T^m(ρ), T=E_D D†ΛD. If the final inverse has the same fixed noise Λ, survival tr(E Λ T^mρ); absorb Λ into effect. Twirling first by Pauli signs kills off-diagonal transfer-matrix entries and the nonunital translation; Clifford conjugation permutes nonidentity Paulis transitively, so all traceless diagonal entries become equal to f. The trace-preserving identity coordinate is fixed. T(ρ)=fρ+(1−f)I/d. Thus T^mρ=I/d+f^m(ρ−I/d); A=tr(EΛ(ρ−I/d)), B=tr(EΛ I/d). If A=0, no decay can be identified; the lesson's v>0 toy avoids it. Gate-dependent inverse, context-dependent SPAM, drift/leakage invalidate this simple factorization. An individual primitive may have a much larger error than an average over composite Cliffords.

**P2.** Average pure-state fidelity invariant under conjugating Λ because Haar measure invariant. For twirled channel tr(ψTψ)=f+(1−f)/d for each pure ψ, hence infidelity (d−1)(1−f)/d. At d=2 and f=.98, r=.01. Model A=v/2,B=.5: p_m=.5+v f^m/2; ratio (p_{m+1}−.5)/(p_m−.5)=f when v f^m≠0. All choices f≥.9,v≥.5,m≤20 keep denominator positive. f=1 gives unchanged survival and r=0; no sample uncertainty is simulated. Average versus process fidelity: maximize distinct definitions, e.g. depolarizing qubit f=.98 has entanglement fidelity (1+3f)/4=.985, not .99.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Emerson, Alicki & Życzkowski, *Scalable noise estimation with random unitary operators*, J. Opt. B 7 S347 (2005), [quant-ph/0503243v2](https://arxiv.org/pdf/quant-ph/0503243v2), averaged superoperator/decay sections.
- Knill et al., *Randomized benchmarking of quantum gates*, PRA 77, 012307 (2008), [0707.0963](https://arxiv.org/pdf/0707.0963), protocols and SPAM; Magesan, Gambetta & Emerson, *Scalable and robust randomized benchmarking of quantum processes*, PRL 106, 180504 (2011), [1009.3639v1](https://arxiv.org/pdf/1009.3639v1), eqs.(2),(6),(10) and perturbative treatment.
- Magesan et al., *Efficient measurement of quantum gate error by interleaved randomized benchmarking*, PRL 109, 080505 (2012), [1203.4550v2](https://arxiv.org/pdf/1203.4550v2), theory and Fig.1; Kliesch & Roth, *Theory of quantum system certification*, PRX Quantum 2, 010201 (2021), [2010.05925v3 §III.C](https://arxiv.org/pdf/2010.05925v3#page=39). General gate-dependent cases require more than this lab; no experimental fidelity values were asserted.

## Lab and release evidence
- Independently checked **48** settings/cases and Guess answer **1%** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** Model and derivations hold in stated domain; no new defect. Reader cannot infer arbitrary gate-specific or worst-case fidelity. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #72)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `randomized-benchmarking.mdx`, `.ts` and `.test.ts` is empty, and the files are byte-identical to the pin. The curriculum row (`docs/curriculum.md:327`) and the registry rows for this stop are unchanged.

**Review check: F_avg = (1+f)/2 for a qubit, so f = 0.98 means 1% average infidelity, not worst case.** Confirmed against the current lines: `mdx:22` "(1−f)/2=0.01"; `mdx:28` "r=(d−1)(1−f)/d ... (average state fidelity to ideal gates, not process fidelity)"; `mdx:3` and `mdx:5-6` say average gate-set error, not individual gates. No line claims a worst-case or diamond-norm error. Magesan, Gambetta and Emerson 1009.3639v1 PDF p. 2, Eq. (5), r = 1 − p − (1 − p)/d, is the same formula.

**Re-verified on the candidate (current lesson lines, same as the pin).** Independent pure-Python scripts (explicit Pauli matrices and Kraus operators, the 24-element single-qubit Clifford group generated from H and S, not the sim).

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01, 02 | `mdx:3`, `mdx:22`, `mdx:28` Clifford twirl gives depolarizing f; survival A fᵐ + B | PROVEN | Twirling a non-unital, non-Pauli channel (amplitude damping 0.1 after a 0.07 rad Z rotation; raw Pauli transfer diagonal 0.94636, 0.94636, 0.9 with off-diagonal and translation terms) over the 24 Cliffords gives Pauli transfer diag(1, f, f, f) with f = 0.930906649 = (0.94636 + 0.94636 + 0.9)/3, all other entries 0. Then T^m ρ = I/2 + f^m(ρ − I/2). |
| 03 | `mdx:22`, `mdx:28` r = (d−1)(1−f)/d; f = 0.98 → 0.01 | PROVEN | Average over the six Pauli eigenstates (an exact 2-design for this quadratic average) of ⟨ψ|T(ψ)|ψ⟩: f = 0.9, 0.95, 0.98, 1 → F_avg 0.95, 0.975, 0.99, 1, so r = 0.05, 0.025, 0.01, 0 = (1−f)/2. Entanglement fidelity (1+3f)/4 = 0.985 at f = 0.98, a different number, as the lesson's "not process fidelity" says. |
| 04 | `mdx:16`, `mdx:22`, `mdx:28` SPAM enters A and B; noisy inverse changes constants; leakage, drift, gate dependence caveats | PROVEN / SOURCE-VERIFIED | A = tr(EΛ(ρ − I/2)), B = tr(EΛ I/2) from the twirl above; MGE Eqs. (4), (6) p. 2 ("A0 and B0 absorb state preparation and measurement errors as well as an edge effect from the error on the final gate"); Kliesch–Roth §III.C PDF pp. 39–40. |
| 05 | `mdx:6`, `mdx:28` interleaved RB | SOURCE-VERIFIED | Magesan et al. 2012, 1203.4550v2 PDF p. 1 abstract (estimate plus bounds for one gate, interleaved between random Cliffords, valid when average noise variation over Cliffords is small); Fig. 1 p. 2. |
| 06 | `mdx:28`, `mdx:32` lab: A = v/2, B = 1/2, ratio recovers f; Guess 1% | PROVEN | All 48 settings (f ∈ {0.9, 0.95, 0.98, 1}, v ∈ {0.5, 0.8, 1}, m ∈ {1, 5, 10, 20}): p_m − 1/2 = v fᵐ/2 > 0 and the ratio equals f to 1e-12. Default f = 0.98, v = 0.8, m = 5: p₅ = 0.861568319, p₆ = 0.854336952. Guess answer "1%" (choice 0). Focused tests 4/4. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence); re-fetch from the URL. Text read with macOS PDFKit. Every PDF hash equals the 12-06 JSON on the batch evidence branch. The arXiv abstract pages are dynamic HTML; their hashes are recorded only to identify what was served.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| kliesch-2021-certification (lesson link, pick) | https://arxiv.org/pdf/2010.05925v3#page=39 | arXiv v3 (20 Dec 2021) | 200, 3269086 | `3e144347fed6d0dc164ba84c41f63146b5cfcba0a6e5852251c6af2b7c499634` | arXiv id, "Theory of Quantum System Certification" | §III.C starts PDF p. 39 (2-designs, SPAM robustness); p. 40 |
| kliesch-2021-certification (APS page, registry note) | https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.010201 | publisher abstract page | 200, 152440 | `f19416e30edc48539aa5f11fad0fbc853045570493efc68247fbd31d901e5d6c` | Title "Theory of Quantum System Certification" | Abstract page only; the registry note at `docs/references.md:2478` recorded 403 earlier, today 200 |
| magesan-2011-rb (lesson link, pick) | https://arxiv.org/abs/1009.3639 | abstract page, latest v1 | 200, 41003 | `0110cf9e66fa36b79a186fa2cb8f102682757adf0b7d3f0215ee591ab8625d15` | arXiv title "Robust randomized benchmarking of quantum processes" (registry notes the title) | Metadata only |
| magesan-2011-rb (body) | https://arxiv.org/pdf/1009.3639v1 | arXiv v1 | 200, 394549 | `bba30fb0b3f6cdd9a8d0cfc3a6f48344a8688898b781477fa2595f5cebb26378` | arXiv id, title | PDF p. 1 Eq. (2); p. 2 Eqs. (4)–(6), (10) |
| knill-2008-rb (lesson link, pick) | https://arxiv.org/abs/0707.0963 | abstract page, v1 | 200, 42833 | `c7e9703ed4ae081ea403d13d3ce699b73d8d46dfbbd9ccd2907e8b5a014facf1` | Title "Randomized Benchmarking of Quantum Gates" | Metadata only |
| knill-2008-rb (body) | https://arxiv.org/pdf/0707.0963v1 | arXiv v1 | 200, 181881 | `0164991150c7d4e657ccac9f3c79db4875826d418e9c12a2d6a64f951b99fc40` | arXiv id, title | PDF p. 1 abstract (error probability per randomized π/2 pulse 0.00482(17)), method pp. 1–2 |
| emerson-2005-twirl (lesson link) | https://arxiv.org/abs/quant-ph/0503243 | abstract page, latest v2 | 200, 43091 | `876c58606f58c324e9f81469ca1ec2da8dcc0538905e11eb370dc14ebc37cd2c` | Title matches registry note | Metadata only |
| emerson-2005-twirl (body) | https://arxiv.org/pdf/quant-ph/0503243v2 | arXiv v2 | 200, 128869 | `f6598c139c323453c068874aacfe29fed6d5c08cf3fbc071c62f94b7ce42ee76` | arXiv id, title | PDF p. 1 abstract; p. 2 average gate fidelity section, twirl to a depolarizing channel |
| magesan-2012-interleaved (lesson link) | https://arxiv.org/abs/1203.4550 | abstract page, latest v2 | 200, 42344 | `23b4590a59c309f3b4242af01a8290f0895e4168446a8a5248c57fa64222ff01` | Title matches registry | Metadata only |
| magesan-2012-interleaved (body) | https://arxiv.org/pdf/1203.4550v2 | arXiv v2 | 200, 532345 | `49e66be50db63c9e7b1c727d699a3cf0528083e20482522c474ed2be621e3134` | arXiv id, title | PDF p. 1 abstract; p. 2 Fig. 1 |

No paywalled original is needed: every claim rests on the free bodies above.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/randomized-benchmarking.test.ts`: 4/4 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af` and to the pin, so no new build or browser run here; the 12-06 functional browser run on the batch branch covered the current shared MathLab.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, randomized-benchmarking)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `randomized-benchmarking` (batch 18): None.
