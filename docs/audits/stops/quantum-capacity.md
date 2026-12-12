# Batch 16 stop audit: quantum-capacity (#53)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 310:

| quantum-capacity | Quantum capacity | entropy-family, channels | - | Advanced | - | How many qubits per use survive a channel, given by coherent information (LSD theorem). | Lloyd, PRA 55, 1613 (1997); Devetak, IEEE TIT 51, 44 (2005); Wilde ch. 24 |

Needs: entropy-family, channels. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/quantum-capacity.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/quantum-capacity.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/quantum-capacity.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P5](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,16,22,28–34 “highest asymptotic rate ... without assistance” | memoryless, preserve reference | PROVEN | P5 decoupling direct, data-processing converse |
| 2 | 28–31 “S(output)−S(environment)=−S(R\|B)” | Stinespring pure RBE | PROVEN | purity complementary entropy |
| 3 | 34–37 “Q(N)=lim ... max coherent information” | regularization, no assistance | PROVEN | P5 product superadditivity and coding |
| 4 | 5–6,16,22,40 “block codes ... beat the one-use value” | DSS superadditivity | PROVEN | P6 5-use repetition code, rational positive I_c and optimized max-one-shot zero |
| 5 | 22,40 “Q=max(0,1−2e)” | qubit erasure, degradable range e≤.5 | PROVEN | P5 degrading maps, additivity and antidegradable zero |
| 6 | 22,40,44–47 “negative coherent information ... not negative capacity” | pure input zero, mixed at .25 gives .5 | PROVEN | P5 20 settings, exact entropy spectra |

## Sources and tests

Lloyd 1997 arXiv:quant-ph/9604015, original capacity derivation; Devetak arXiv:quant-ph/0304127v6 Theorem 5 pp11–15; Watrous §8.2.2 PDF p529, Wilde §24.3 p661; Devetak–Shor quant-ph/0311131 degradable p13; BDS erasure quant-ph/9701015; DSS quant-ph/9706061 §cat codes, Table I, PDF p25. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 20 settings, 140 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #53)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P5, P6) and [batch report](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16.md).

**Inputs unchanged.** `git log 67b0a3f..06fc972f` shows no commit to `quantum-capacity.mdx`, `quantum-capacity.ts` or `quantum-capacity.test.ts`. So the 6 ledger rows and the 20-setting finite-menu check above still describe the lesson and the lab. This change adds evidence only; no lesson, registry or code edit.

**FAIL finding (Review on `510cd8a`): the erasure check does not prove the general theorem, and the cited sources were not verified. Addressed.**

- Rows 1 and 3 (the capacity theorem, `quantum-capacity.mdx:2–3,16,22,28–40`) rest on the independent proof sketch P5: random-subspace decoupling for the direct part, conditional-entropy continuity and data processing for the converse, with the reduction from a general encoder to an isometric one. The erasure numbers are not used as evidence for the general theorem. The exact statement was then checked against two primary bodies, read today:
  - [Watrous TQI](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=545), Theorem 8.55 (Quantum capacity theorem), printed p. 537, PDF p. 545: for every channel Φ, Q(Φ) = lim_n I_C(Φ^⊗n)/n (Eq. 8.416), with the full proof on pp. 537–538. §8.2.2 starts on PDF p. 529, which is the page the lesson links.
  - Devetak, quant-ph/0304127v6: Theorem 5 (PDF p. 11, Eq. 36) gives the entanglement-generation capacity E(N) as the regularized maximum coherent information; Proposition 7 (PDF p. 14, Eq. 53) and its proof (PDF p. 15) give Q(N) = E(N). Model: memoryless channel, no assistance, fidelity to the maximally entangled state tending to 1. That is the lesson's model (`mdx:40`, "error tends to zero while preserving reference entanglement").
  - Credit: Devetak PDF p. 2 says Lloyd stated the theorem with heuristic arguments, and Shor gave a rigorous direct part. The lesson's "Lloyd (1997)–Shor–Devetak theorem" (`mdx:34`) matches this.
- Row 5 (erasure, `mdx:40`, Q = max(0, 1−2e)): PROVEN in P5 (degrading map for e ≤ 1/2, antidegradable for e ≥ 1/2). Source check: Bennett, DiVincenzo and Smolin, quant-ph/9701015v2, PDF p. 2: "Q = max{0, 1−2ε}" for the qubit erasure channel. Devetak and Shor, quant-ph/0311131v3, PDF p. 13: Q(N) = Q⁽¹⁾(N) for degradable channels, which is the lesson's statement.
- Row 4 (superadditivity, `mdx:6`): PROVEN in P6. DiVincenzo, Shor and Smolin quant-ph/9706061v3, Table I on PDF p. 25 (cat-code threshold fidelities) is the credit for the myth's "block codes ... beat the one-use value".

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -L`, no cookies. Bodies kept outside Git (arXiv licence not established for redistribution; Watrous author PDF, redistribution not established); re-fetch from the URL. Text read with macOS PDFKit. Every SHA-256 matches the 2026-12-06 batch manifest (`batch-16-sources-followup-2026-12-06.json` at `30bdd111`).

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| devetak-2005-private (lesson link quant-ph/0304127v6) | https://arxiv.org/pdf/quant-ph/0304127v6 (abs page also 200) | arXiv v6, 22 pages | 200, 306818 bytes | `ba69cd44e6634d80d9a35ca47e858c766d8e4b9cf95ac18e852718798c09976a` | Title "The private classical capacity and quantum capacity of a quantum channel", arXiv id | PDF p. 2 history; p. 11 Theorem 5, Eq. 36; p. 14 Proposition 7, Eq. 53; p. 15 proof end |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=529 | author PDF, Last-Modified 2020-10-22, 598 pages | 200, 2459123 bytes | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | Book PDF from the author's site | PDF p. 529 §8.2.2 start; p. 545 Theorem 8.55 |
| lloyd-1997-capacity | https://arxiv.org/pdf/quant-ph/9604015v2 (abs page 200) | arXiv v2, 19 pages | 200, 160624 bytes | `b508c2a477fb85ec22ec0d23378afff7d4c1d70a3fcecf6b6ab7cf69a0e30873` | Title "The capacity of the noisy quantum channel", arXiv id | PDF p. 1 title; credit only (heuristic, per Devetak p. 2) |
| bennett-1997-erasure | https://arxiv.org/pdf/quant-ph/9701015v2 (abs page 200) | arXiv v2, 4 pages | 200, 111482 bytes | `47afc642faaedc66b30e44c7bfb3ba15671e545cfc9bd32eaa52ac970ba8f2f3` | Title "Capacities of Quantum Erasure Channels", authors | PDF p. 2 Q = max{0, 1−2ε} |
| devetak-2005-simultaneous | https://arxiv.org/pdf/quant-ph/0311131v3 (abs page 200) | arXiv v3, 17 pages | 200, 212239 bytes | `f3bddc473508016be8a2cee6b85df0b715b2268c9d86247201d953a258e8f098` | arXiv id, title "The capacity of a quantum channel for simultaneous transmission of classical and quantum information" | PDF p. 13 degradable definition and Q = Q⁽¹⁾ |
| DSS 1998 (myth credit, no reader link) | https://arxiv.org/pdf/quant-ph/9706061v3 | arXiv v3, 31 pages | 200, 275314 bytes | `ef2c0745231cbc8001cd9472a70c7a50c31c70951ca7578d96a4a2813ebc0b19` | arXiv id | PDF p. 25 Table I |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0 (quantum-capacity stays queued). `node --test src/lib/sims/quantum-capacity.test.ts`: 2/2 pass. Full `npm test` not rerun (report-only change; the #54 candidate on the same main ran 3356/3356).

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Build and browser: not rerun; lesson, sim and tests are unchanged since the 12-04 batch run, and this change touches only this report.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, quantum-capacity)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `quantum-capacity` (batch 16): None.
