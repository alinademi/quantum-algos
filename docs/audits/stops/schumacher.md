# Batch 16 stop audit: schumacher (#54)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD shared gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 308:

| schumacher | Schumacher compression | von-neumann-entropy | - | Advanced | - | Quantum data compresses down to its von Neumann entropy in qubits. | Schumacher, PRA 51, 2738 (1995); N&C 12.2 |

Needs: von-neumann-entropy. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/schumacher.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/schumacher.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/schumacher.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P3](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,6,16,22,28 “approximately nS(ρ) qubits with average fidelity tending to one” | pure iid, rate >S, no free side channel | PROVEN | P3 typical projector achievability and Holevo converse |
| 2 | 5–6,22,28 “I/2 and S=1 ... one qubit per draw” | equiprobable orthogonal qubit | PROVEN | P3 lower bound |
| 3 | 22,28 “h₂(1/4)≈0.811 bits” | binary eigenvalues | PROVEN | P3 and numeric checks |
| 4 | 22,28 “Fidelity here is the average ... squared overlap” / “entanglement fidelity” | distinct criteria same asymptotic rate | PROVEN | P3 Kraus Jensen; dephasing Fsignal=1, Fe=.5 |
| 5 | 28 “source that always emits I/2 needs 0 qubits” | mixed source, ensemble reproduction rather than reference | PROVEN | prepare constant state |
| 6 | 22,28,32–35 “dimension is 92 out of 256”; “frequency window ... 0.15” | fixed frequency model | PROVEN | P3 independent bitstring enumeration; 182/256 at .5 needs 8 qubits |
| 7 | 28,32–35 “Probability mass is not the achieved fidelity” / “pure ... zero probability” | finite block, rank-one and failure cases | PROVEN | P3 distinction; all 15 settings |

## Sources and tests

Schumacher, Quantum coding, Phys Rev A 51 2738 (1995), public author-hosted scan pp1–6, coding theorem and fidelity; Koashi–Imoto arXiv:quant-ph/0103128 compression with classical information; Watrous §5.3.2 p297, Wilde §18.2 PDF p524. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 15 settings, 126 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #54)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written. Its proof and evidence links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P3) and [batch report](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16.md).

**Inputs unchanged.** `git log 67b0a3f..06fc972f` shows no commit to `schumacher.mdx`, `schumacher.ts` or `schumacher.test.ts`. So the 7 ledger rows and the finite-menu check above still describe the lesson text and the lab. This change edits only the reading location below.

**FAIL finding (Review on `8c541aa`): citation opened PDF p. 1, not the theorem. Fixed.**

- The theorem is "Theorem (quantum noiseless coding theorem)" in §VI "Quantum bits and quantum coding", on PDF p. 8 (printed p. 2745). §VI starts on PDF p. 7 (printed p. 2744). Parts (i) (S(ρ)+δ qubits, fidelity F > 1−ε for large N) and (ii) (S(ρ)−δ qubits, F < ε) match ledger row 1 and the converse in `schumacher.mdx:28`.
- Changed `#page=1` to `#page=8` in `docs/references.md` (row `schumacher-1995-coding` and the `schumacher` pick, now "Section VI, quantum noiseless coding theorem (printed p. 2745)") and in `schumacher.mdx:28`.

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -L`, no cookies. Bodies kept outside Git (redistribution not established); re-fetch from the URL. Text read with macOS PDFKit (no poppler here).

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| schumacher-1995-coding | https://www.cpt.univ-mrs.fr/~verga/pdfs/Schumacher-1995uq.pdf | publisher scan, PRA 51(4) 2738–2747, 10 pages | 200, 384608 bytes | `529491c52113d806012c3a5f44ec479890179b4d1d2227dcf00d6f7c0e7d450d` (same as the 2026-12-06 manifest) | Title, author, journal, volume and page header 2744 on PDF p. 7 | PDF p. 1 abstract; p. 7 §VI; p. 8 theorem (i), (ii) |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=297 | author PDF, Last-Modified 2020-10-22, 598 pages | 200, 2459123 bytes | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | Book PDF from the author's site | PDF p. 297: §5.3.2 "Quantum source coding" |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=524 | arXiv v8, 774 pages | 200, 8835985 bytes | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | arXiv id and version | PDF p. 524: §18.2 "The Quantum Data-Compression Theorem", Theorem 18.2.1 |
| koashi-2001-mixed | https://arxiv.org/abs/quant-ph/0103128 (body https://arxiv.org/pdf/quant-ph/0103128v1) | arXiv v1, 7 pages | 200, 107381 bytes | `13cd1733d6f20b944056ed1611d437785f8a1c235742a4761f661105ac0f706d` | Title "Compressibility of Mixed-State Signals", arXiv id | PDF pp. 1–2: mixed-state compression rate is not S(ρ) in general. The I/2 example (rate 0) is proved here directly (ledger row 5), not taken from the paper. |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0 (schumacher stays queued). `node --test src/lib/sims/schumacher.test.ts`: 3/3 pass. Full `npm test`: 3356/3356 pass.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Build and real-browser checks at 320/390/768/1280 px were not rerun on this candidate (one link target changed, no layout change). The reviewer should run them or accept the 12-04 batch run.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, schumacher)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `schumacher` (batch 16): None.

**Source gap, 2026-12-11 (finding on the Verga copy).** The reader link was a personal copy at cpt.univ-mrs.fr/~verga/pdfs, which is not an author, publisher or repository release, so it is dropped under the #399 and #504 rule. `schumacher.mdx:28` now cites Schumacher (1995) as paywalled with no reader link; registry row `schumacher-1995-coding` has URL `-` and a paid, body-not-read note, and its pick row is removed. No lawful free copy was found (OpenAlex: closed, no repository full text; no arXiv posting). Legal route: APS (Phys. Rev. A 51, 2738, DOI 10.1103/PhysRevA.51.2738) or a library. The claim keeps its free support: Watrous TQI §5.3.2 (linked in the same paragraph, PDF p. 297) and Wilde §18.2 (PDF p. 524) state and prove the source coding theorem and the fidelity criteria. The manifest row for the Verga copy above is history and is no longer used as evidence.
