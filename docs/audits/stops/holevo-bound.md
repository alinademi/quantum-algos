# Batch 16 stop audit: holevo-bound (#50)

December 4, 2026. Pinned main 67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c. Parent #412.

**Verdict: No science defect; HOLD on shared release/access gates.** No independent final review yet; no release PASS.

## Scope and inputs

Curriculum row 306:

| holevo-bound | Holevo bound | von-neumann-entropy, povm | - | Advanced | - | Without pre-shared entanglement, n qubits carry at most n classical bits, even though a state needs many numbers to describe. Superdense coding gets 2 bits per qubit only by using entanglement shared in advance. | Holevo, Probl. Peredachi Inf. 9, 3 (1973); N&C 12.1 |

Needs: von-neumann-entropy, povm. Verified built or bridged by source lesson links. Inspected all three reading levels, frontmatter, myth, Lab/Guess, shared MathLab and its validation contract, corresponding tests, simulator and cited earlier evidence. Actual pinned source: [lesson](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/content/stops/holevo-bound.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/holevo-bound.ts), [tests](https://github.com/alinademi/quantum-algos/blob/67b0a3f13c0e7229a53f6f99efc31f13d6ac6d8c/src/lib/sims/holevo-bound.test.ts).

## Claim ledger

Locations L refer to the pinned MDX; S to simulator. Equivalent statements grouped only where same hypothesis. Independent argument [P1](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16-proofs.md), also [shared record](https://github.com/alinademi/quantum-algos/blob/issue-412-batch-16-audit/docs/audits/batch-16.md).

| Claim | Pinned lines and exact claim/excerpt | Hypotheses | Evidence status | Proof, defect or next step |
|---|---|---|---|---|
| 1 | 2–3,5–6,16,22,28–34 “limits accessible classical information ... at most log₂d bits” | cq ensemble, finite d, measurement DPI | PROVEN | P1 cq entropy + DPI; independent resources only |
| 2 | 3,6,16,22,34 “Without preshared entanglement ... n qubits to n bits”; “2n is also the maximum” | dimension bound, prior entanglement independent of X | PROVEN | P1 conditional entropy ±log d upper; dense coding lower |
| 3 | 22,34 “about 0.6009 bits ... 0.8536 ... 0.3991 bits” | equal-prior pair | PROVEN | P1 spectrum and symmetric Helstrom conditional channel |
| 4 | 28–34 “Accessible information is the maximum ... at most χ, not necessarily equal” | POVM optimum | PROVEN | P1; strict for noncommuting positive-weight ensembles |
| 5 | 34 “If the ρₓ commute ... equality holds only when they commute” | all p_x>0, finite dim | PROVEN | P1 recovery/no-broadcasting with prior proof |
| 6 | 34,38–41 “not a generic POVM optimization” | one state pair, specified Helstrom | PROVEN | 5 settings and endpoints; no shots |

## Sources and tests

Holevo 1973, original Russian body PDF pp1–9, theorem section 3; [reader page](https://www.mathnet.ru/eng/ppi/v9/i3/p3) web opened through primary publisher Full-text PDF; command-line GET 403, public web route supplied actual Russian body. Watrous TQI Theorem 5.49, PDF p307; Ruskai 2002 arXiv:quant-ph/0205064v2 §7.2 p18; Wilde arXiv:1106.1445v8 §6.3. Prior no-broadcast/equality proof in batch15 audit. Checked 2026-12-04; source body locations, not merely metadata, except explicit access limits.

Independent finite-menu oracle: 5 settings, 30 row validations, computed Guess key matched; invalid, missing and extra settings rejected. Baseline full npm test 3269/3269, 345-page build, 0 type errors/warnings. Actual 4-width × light/dark × 3-depth Chromium checks on all 10 pages; combined candidate 80 visits, 240 level renders, 103 option combinations, no console or automated axe violations, no overflow. Original distillation has four narrow failures; fix #484 separately checked. Browser uses keyboard Guess and Calculate/Reset and checks MathML. See parent for exact logs. Audio/native screen-reader not available (#487); canonical full registry command timed out (#7); source link access and exact parts remain tracked #9. No coverage fingerprint promotion.

Observer: independent pre-work challenge from GPT sub-agent, no edits. GPT personally derived, ran or checked proofs, counterexamples and simulator evidence; independent final reviewer must evaluate same candidate and checks. All corrections kept separately as issue branches, no merges or closures.

## Follow-up, 2026-12-11 (Claude, #50)

Base: `main` at `06fc972fcc2d1b7694715bf1afff72a72cc03e4c`, merged into this branch. The original ledger above stays as written. Its proof links point at the moving branch `issue-412-batch-16-audit`; read them at its head [`30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a`](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16-proofs.md) (P1) and [batch report](https://github.com/alinademi/quantum-algos/blob/30bdd111bcc0c3c1c6c06ae5ea8a2d48a4cdba3a/docs/audits/batch-16.md).

**Inputs unchanged.** `git log 67b0a3f..06fc972f` shows no commit to `holevo-bound.mdx`, `holevo-bound.ts` or `holevo-bound.test.ts`. So the ledger rows and the 5-setting finite-menu check above still describe the lesson and the lab.

**FAIL finding (Review on `d0b21c7`): Holevo 1973 exact location and lawful copy not shown; reader link not shown to open logged out. Fixed.**

- The lesson's reader link `https://www.mathnet.ru/eng/ppi/v9/i3/p3` returns HTTP 403 to a plain logged-out client today (it may open in some browsers, but a reader must not depend on that). The registry row `holevo-1973-bound` already points at the publisher's free full text at the theorem page, which returns HTTP 200 (application/pdf). `holevo-bound.mdx:34` now uses that same URL: `https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=903&what=fullt#page=7`. Visible text is unchanged.
- Location: §3, "Теорема" on PDF p. 7 (printed p. 9). For states ρ₀,…,ρₙ and positive weights π summing to 1, J(π) = sup over generalized measurements x of the information J(π; x) satisfies J(π) ≤ H(Σ π_α ρ_α) − Σ π_α H(ρ_α), with equality if and only if the ρ_α pairwise commute. This is the lesson's statement at `mdx:34` (accessible information ≤ χ; with all pₓ > 0, equality only when the ρₓ commute). The lesson keeps its accessible English sources for the proof (Watrous Theorem 5.49) and the equality case (Ruskai §7.2). Ledger proof P1 is unchanged.

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -L`, default client, no cookies. Bodies kept outside Git (redistribution not established); re-fetch from the URL. Text read with macOS PDFKit; the Russian scan was read as a rendered page image.

| Key | URL opened | Version | HTTP | SHA-256 of body | Identity | Locations checked |
|---|---|---|---|---|---|---|
| holevo-1973-bound | https://m.mathnet.ru/php/getFT.phtml?jrnid=ppi&option_lang=eng&paperid=903&what=fullt | publisher scan, Probl. Peredachi Inf. 9(3), 3–11, 9 pages | 200, 808633 bytes | `67c63512e3401f70ad491f6975ca1c94a67f65c1e4bec7d6e229abc14050f43c` | Math-Net.Ru full text for paper 903; running head "Некоторые оценки информации", page numbers continuous | PDF p. 7 (printed p. 9): §3 Theorem and proof start, Eqs. (10)–(12) |
| (old lesson link) | https://www.mathnet.ru/eng/ppi/v9/i3/p3 | abstract page | 403 | - | - | Replaced in the lesson |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=307 | author PDF, Last-Modified 2020-10-22 | 200, 2459123 bytes | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | Book PDF from the author's site | PDF p. 307: Theorem 5.49 (Holevo's theorem) |
| ruskai-2002-equality | https://arxiv.org/pdf/quant-ph/0205064v2#page=18 | arXiv v2, 28 pages | 200, 282988 bytes | `34fffae1ad055f5799b92728ab8f3cb0621faabb855fd4680a41191b6b53ac9c` | arXiv id and version | PDF p. 18: §7.2 Equality conditions |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=218 | arXiv v8 | 200, 8835985 bytes | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | arXiv id and version | PDF p. 218: §6.3, optimality of super-dense coding (Eqs. 6.44–6.45) |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0 (holevo-bound stays queued). `node --test src/lib/sims/holevo-bound.test.ts`: 3/3 pass. `npx astro build`: 345 pages, exit 0; `dist/learn/holevo-bound/index.html` carries the new link and not the old one.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9. This is the only open gate for this stop.
- Browser at 320/390/768/1280 px: not rerun. Only a link target changed; visible text, layout, lab and sim are the same as in the 12-04 batch run.
- Native screen reader: not run; tracked in batch issue #487 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, holevo-bound)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `holevo-bound` (batch 16): None.
