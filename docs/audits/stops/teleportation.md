# teleportation — independent scientific audit (#75)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #75](https://github.com/alinademi/quantum-algos/issues/75); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L335](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L335): transfer an unknown state using one Bell pair and two cbits, no faster-than-light transmission. Required Needs: bell-states, measurement. Read the pinned [src/content/stops/teleportation.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/teleportation.mdx), [src/lib/sims/teleportation.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/teleportation.ts), [src/lib/sims/teleportation.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/teleportation.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: derive all four Bell outcomes, signs, global phase, random bits, no-signalling and reference preservation. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| teleportation-01 | One unknown qubit, one shared Φ+, two classical bits; consumes ebit, no copying/FTL (2–6,16–20,24–34,60) | Ideal local circuit/communication | **PROVEN** | P1–P2; identity on input only after correction |  |
| teleportation-02 | CNOT q0→q1 then H q0, measure a,b; Bob applies Z then X (26–30,40–48) | Wire order q0,q1,q2, unit arbitrary input | **PROVEN** | P1 explicit expansion |  |
| teleportation-03 | Each outcome 1/4 and branch X^b Z^a ψ; inverse Z^a X^b or same order up to phase (26–34,43–52) | Born rule, normalized ket | **PROVEN** | P1 all branches and anticommutation |  |
| teleportation-04 | For input 0, bits 11: −\|0⟩ recovered; biased complex input 11 gives (−4i,3)/5 then −ψ, fidelity 1 (32,52) | Global phase immaterial | **PROVEN** | P1 exact signs |  |
| teleportation-05 | Correction acts as identity channel even on entangled input (52) | All four Kraus operators proportional to identity | **PROVEN** | P2 extension by tensor identity |  |
| teleportation-06 | Bob state I/2 prior to bits, all measurements input-independent; Alice bits reveal no amplitudes (6,20,34,54–60) | Marginal, secret branch labels; no signaling | **PROVEN** | P2 Pauli twirl; no-copy states measured |  |
| teleportation-07 | 1993 original singlet protocol; 1997 photonic experiment conditioned on Bell outcome (62) | Historical, not deterministic real device | **SOURCE-VERIFIED** | Bennett eq.(5); Bouwmeester pp.575–579 Fig.2 |  |
| teleportation-08 | Enumerated ideal conditional branches, no sampled shots; lab q0 q1 q2 and Guess equally likely (66; simulator) | 6 input states × 4 bits | **PROVEN** | P1 and independent numerical ket/density check |  |

## Independent derivation and falsification
**P1.** Initial state = (α|000⟩+α|011⟩+β|100⟩+β|111⟩)/√2. CNOT changes last two terms to |110⟩ and |101⟩, and H on first qubit gives grouped unnormalized Bob slices: 00:(α,β)/2, 01:(β,α)/2, 10:(α,−β)/2, 11:(−β,α)/2. Every slice norm²=1/4. Conditional state is X^bZ^a ψ. Inverse Z^aX^b undoes exactly; lab's X^bZ^a twice equals (−1)^ab I as ZX=−XZ. For input 0, branch 11 is |1⟩ and Z then X gives −|0⟩. For α=3/5,β=4i/5 branch 11=(−4i/5,3/5) and correction (−3/5,−4i/5); inner product magnitude squared 1. All six inputs against all four branch outcomes independently compared complex amplitudes, shared and pre-read kets, displayed approximation, density entries, outcomes, correction and fidelity. The 6-decimal rendering has rounding error≤.5×10⁻⁶ per scalar; raw checks use 10⁻¹⁰. Checked basis and relative complex phases, not only classical probabilities.

**P2.** Write arbitrary input matrix ρ=[u,c;c*,v], u+v=1. Z averaging deletes c, X averaging makes both diagonal entries (u+v)/2. Therefore the unread Bob state I/2 under every local POVM, regardless of input. Each corrected branch map has Kraus operator (−1)^ab I/2; sum KρK†=ρ, and tensoring with identity extends to entangled inputs. When branch not known the channel on the input is the completely depolarizing channel, including R. The measured q0 ends in |a⟩, q1 in |b⟩, so initial quantum information is no longer in either and the original shared Bell pair is consumed. Reliable transmission of a,b needs classical communication; no transfer of matter or faster-than-light information. No alternative protocol optimality claimed.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Bennett, Brassard, Crépeau, Jozsa, Peres, Wootters, *Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels*, PRL 70, 1895–1899 (1993), DOI 10.1103/PhysRevLett.70.1895, Eq.(5) p.1896 (paywalled; course-copy link removed 2026-12-11, see the follow-up note at the end), singlet convention; local Pauli transforms relate the Bell choices.
- Bouwmeester et al., *Experimental quantum teleportation*, Nature 390, 575–579 (1997), DOI 10.1038/37539, [authors' arXiv posting](https://arxiv.org/abs/1901.11004), pp.576–578 and figures: coincidence detection selects ψ−, not deterministic complete Bell readout.
- Watrous, [IBM Quantum Learning “Quantum teleportation”, Protocol/Analysis](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation#protocol), and de Wolf, notes §1.5, circuit conventions. IBM public body retrieved through web reader; curl 403 (source gate #9).

## Lab and release evidence
- Independently checked **24** settings/cases and Guess answer **0 and 1 equally likely** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** Ideal circuit, complex corrections, no-signalling and resources verified. No new science defect; reader-access and manual gates separate. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #75)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits) ([checker](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-check.mjs), [browser results](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-browser-results.jsonl), [link log](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-link-results.txt), [12-06 source JSON](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-sources-followup-2026-12-06.json)).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `teleportation.mdx`, `teleportation.ts` and `teleportation.test.ts` is empty; the three files are byte-identical to `main`. The review's science check (each outcome 1/4, Bob branch X^b Z^a|ψ⟩/2, inverse Z^a X^b, Pauli average I/2) found no defect, and none is found here.

**Re-verified on the candidate (current lesson lines, same as pinned).** Independent pure-Python script with explicit 8-dimensional kets (q0 leftmost, CNOT q0→q1 then H on q0, Kronecker products), not the sim: 26 inputs (|0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, (3|0⟩+4i|1⟩)/5 and 20 random complex unit kets) × 4 outcomes, max deviation 3.9e-16.

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01, 06 | `mdx:3`, `mdx:6`, `mdx:20`, `mdx:34`, `mdx:54-60`: one ebit + two classical bits, consumes the pair, no copy, Bob's state I/2 before the bits for every input | PROVEN | Unread Bob state = (1/4)Σ X^bZ^a ρ (X^bZ^a)† computed for all 26 inputs: I/2 within 4e-16. Z average removes off-diagonals; X average equalizes the diagonal. Alice's outcomes uniform and input-independent (next row). |
| 02, 03 | `mdx:28-30`, `mdx:40-50`: each outcome 1/4; branch X^bZ^a\|ψ⟩; inverse Z^aX^b; lab Z then X gives (−1)^{ab}\|ψ⟩ | PROVEN | Every branch slice equals X^bZ^a\|ψ⟩/2 (norm² exactly 1/4); Z^aX^b restores \|ψ⟩ exactly; X^bZ^a gives (−1)^{ab}\|ψ⟩, from XZ = −ZX. |
| 04 | `mdx:32`: \|0⟩, outcome 11 → \|1⟩ → −\|1⟩ → −\|0⟩; `mdx:52`: (3\|0⟩+4i\|1⟩)/5, ab = 11 → (−4i\|0⟩+3\|1⟩)/5 → −\|ψ⟩, F = 1 | PROVEN | Script: branch 11 = (−0.8i, 0.6); corrected (−0.6, −0.8i) = −ψ; F = \|⟨ψ\|φ⟩\|² = 1.0. \|0⟩ branch 11 = (0, 1) → (−1, 0). |
| 05 | `mdx:52`: correction is the identity channel, keeps correlations with another system | PROVEN | Input q0 maximally entangled with a reference R: after each outcome and Z^aX^b on q2, the R–q2 ket equals the original R–q0 ket (deviation 1.1e-16). |
| 07 | `mdx:62`: Bouwmeester 1997 conditioned on one Bell outcome; Bennett 1993 Eq. (5) singlet derivation; Watrous Protocol/Analysis for the Φ+ circuit | SOURCE-VERIFIED | Bouwmeester PDF p. 2 (printed p. 576): coincidence in f1 and f2 identifies \|ψ−⟩12, "only one of four" Bell states, 25%. Bennett PDF p. 2 (printed p. 1896): Bell operator basis, Eq. (5), each outcome probability 1/4, Bob's states Eq. (6) related by 180° rotations about z, x, y. IBM page `#protocol` section: CNOT (Q control, A target), H on Q, measure, classical X and Z corrections. de Wolf v6 §1.5 PDF pp. 22–23: same Φ+ circuit, Bob's ab = 11 state α0\|1⟩−α1\|0⟩ = XZ\|ψ⟩, entanglement preserved. |
| 08 | `mdx:66` Lab "Exact simulation", notShown; Guess "equally likely" | PROVEN | Lab enumerates ideal branches, no shots; focused tests 3/3. Branch probabilities 1/4 each (above). |

**IBM reader link now opens.** The 12-06 fetch got HTTP 403 for the IBM teleportation page. On 2026-12-11 the same URL returned HTTP 200 (1,021,309 bytes), page title "Quantum teleportation | IBM Quantum Learning", with element ids `protocol` and `analysis` present and the Protocol text above. This clears the transport item for this stop; the full registry replay is still #548/#9.

**Originals.** Both originals are readable free and logged out at the registry URLs (publisher scans on university course pages; not committed here): Bennett et al. 1993 at UMass and Bouwmeester et al. 1997 at ETH. No owner-rule gap.

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git; re-fetch from the URL. Text read with macOS PDFKit. Every PDF hash equals the 12-06 JSON.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bennett-1993-teleportation (lesson link, pick) | https://people.umass.edu/~bvs/teleportation_paper.pdf | PRL 70, 1895 (1993) scan, 5 pp. | 200, 367054 | `09906b2d1df08b89f60049f679d5e5c5929cfaac85b319e3b0a6b5c84942951b` | Title and authors on PDF p. 1 | PDF p. 2 (printed 1896): Bell basis, Eq. (5), probability 1/4, Eq. (6) |
| bouwmeester-1997-teleportation (lesson link) | https://qudev.phys.ethz.ch/static/website-2008-2015/content/courses/QSIT11/pdfs/Bouwmeester1997.pdf | Nature 390, 575 (1997) scan, 5 pp. | 200, 334326 | `f30f940c5f395b0d4d6b067fe4dd0a4c2a3af5a6b73491c239c27186a0449ebd` | Title "Experimental quantum teleportation", authors, PDF p. 1 | PDF p. 2 (printed 576): \|ψ−⟩12 coincidence, one of four Bell states, 25% |
| watrous-2025-understanding (pick) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation | Live page 2026-12-11 | 200, 1021309 | `1b4aedfb6166bfe0c5dc6acd60430678bfac4b9f6551f009e263a1a4dfa289d5` (live HTML, changes) | Title "Quantum teleportation \| IBM Quantum Learning" | ids `protocol`, `analysis`; Protocol section text |
| dewolf-notes (pick) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6, 27 Aug 2026 | 200, 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Version line PDF p. 1 | §1.5 PDF pp. 22–23 |

**Open source-provenance item.** The two originals were read from course or faculty-page scans: Bennett et al. 1993 at people.umass.edu/~bvs (no author of the paper) and Bouwmeester et al. 1997 in an ETH QSIT11 course folder. The owner decision on #504 (rule B, 2026-12-11, [repairs/504.md](https://github.com/alinademi/quantum-algos/blob/28fde4af7bed548eccb8465dd353f9dc0f5ca255/docs/audits/repairs/504.md)) does not accept a university course copy as evidence or as a reader link. The lesson and registry link both copies. The circuit math is re-proved above and does not depend on them; the Bouwmeester experimental facts (ψ− coincidence, 25% success) do. Next action, needs an owner or observer decision: find an author, publisher or repository copy (for example an IBM Research or author-hosted PDF, or a Vienna group page for Bouwmeester) and move the links, or record both as rule B gaps (legal route: APS and Nature purchase or a library) and keep the experimental claim on a free secondary source that states it. Until then this stop is not source-complete.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/teleportation.test.ts`: 3/3 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; the 12-06 functional browser run (4 widths) on the batch is in the pinned evidence above.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Follow-up note, 2026-12-11 (Claude Sonnet writer, #75): source provenance settled

The open provenance item above is closed under owner rule B (#504). Both course copies are removed from the lesson (`teleportation.mdx:62`) and the registry.

**Bouwmeester et al. 1997.** Lawful copy found: the authors' own arXiv posting, arXiv:1901.11004v1 (Innsbruck group, posted 2019-01-30, journal DOI 10.1038/37539 in the arXiv record). Lesson link: https://arxiv.org/pdf/1901.11004v1#page=3. Registry row `bouwmeester-1997-teleportation` now has the arXiv id and https://arxiv.org/abs/1901.11004.

| Registry key | URL opened | Version | Retrieved | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| bouwmeester-1997-teleportation | https://arxiv.org/pdf/1901.11004v1 | arXiv v1, 7 pages | 2026-12-11 | 200, 785,000 approx (767 KB) | `dbe915c809274a3c04a5497bedaf0340202c5cc026eab0854dd3a63402ea60ae` | Title, six authors, Innsbruck, "(Dated: December 11, 1997)", arXiv stamp on PDF p. 1 | PDF p. 3: teleportation succeeds when photons 1 and 2 are detected in the singlet state; only one of four Bell states is identified; PDF p. 4: that outcome occurs in 25% of cases, identified by f1f2 coincidence |

Body kept outside Git (not redistributed); re-fetch from the URL. The claim in `mdx:62` (conditioned on one Bell outcome, singlet, about 25%) rests on this body.

**Bennett et al. 1993.** No lawful free copy found on 2026-12-11: searched arXiv (none), OpenAlex-style listings and web search (APS paywall only; ADS record has the abstract only), the IBM Research people pages (no PDF), and Brassard and Crépeau pages (404 or 403). The UMass copy is a course/faculty scan, not an author, publisher or repository release, so it is dropped. Registry row `bennett-1993-teleportation` has URL `-` with a paid and not-read note; the teleportation pick row that linked it is removed. Reference-only gap; legal route: APS purchase or a library. `mdx:62` is narrowed to what free sources support: it now says Bennett et al. proposed the protocol (credit only), with no Eq. (5) or singlet-derivation claim. The circuit and corrections stay on Watrous Protocol/Analysis, de Wolf §1.5 and the proof above. The earlier audit-table row 07 and manifest rows for UMass and ETH are history, superseded by this note.

Checks: `check-ref.py --offline` 929 sources, 1732 lesson links, 0 problems (one pick row removed).

Candidate checks (2026-12-11, this follow-up): `npm test` 3356 pass, 0 fail; `npx astro build` 345 pages ok; `check_audit_evidence.py` exit 0; escape-byte grep clean except the out-of-scope `docs/audits/repairs/383.md`. Real browser (Chrome via Playwright, fresh build, `astro preview --ignore-lock` on a loopback port, stopped afterwards): `/learn/teleportation/` at 320, 390, 768, 1280 px, all three levels: status 200, no horizontal overflow, 0 console or page errors. Native screen-reader checks: not run, batch accessibility issue #547.

## Link replay record, 2026-12-11 (Claude Sonnet writer, teleportation)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `teleportation` (batch 18): None.
