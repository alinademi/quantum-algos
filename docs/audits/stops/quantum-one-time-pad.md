# quantum-one-time-pad — independent scientific audit (#76)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #76](https://github.com/alinademi/quantum-algos/issues/76); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L339](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L339): hide arbitrary qubit with two independent private bits using random Pauli. Required Needs: pauli, mixed-states, crypto-basics. Read the pinned [src/content/stops/quantum-one-time-pad.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/quantum-one-time-pad.mdx), [src/lib/sims/quantum-one-time-pad.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/quantum-one-time-pad.ts), [src/lib/sims/quantum-one-time-pad.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/quantum-one-time-pad.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: fresh uniform key, exact depolarization including reference, optimal entropy and no authentication. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| quantum-one-time-pad-01 | Uniform independent a,b encrypt with X^a Z^b; decrypt with inverse; average I/2 (2–6,16,22,28) | All density matrices, secret independent key | **PROVEN** | P1 Pauli basis conjugation |  |
| quantum-one-time-pad-02 | Random X alone leaves \|+⟩ unchanged; examples \|0⟩,\|+⟩ (5–6,22) | One-bit random X insufficient; general lower bound below | **PROVEN** | P1 eigenvector and average |  |
| quantum-one-time-pad-03 | Joint reference decoupling I_Q/2⊗ρ_R (28) | Arbitrary R, encrypt Q only | **PROVEN** | P1 operator block argument |  |
| quantum-one-time-pad-04 | 2n bits of shared key entropy necessary/sufficient for perfect n-qubit private channel (6,28) | Exact recovery, fresh shared classical key, no shared quantum resources | **PROVEN** | P2 entropy exchange and Pauli products |  |
| quantum-one-time-pad-05 | Pad not authentication; key fresh uniform secret (22,28) | Adversary sees ciphertext, no key | **PROVEN** | P1 ciphertext modification counterexample |  |
| quantum-one-time-pad-06 | Bloch sign map, axis-menu outputs, averaging and Guess 0,0,0 (28,35; simulator) | Three +axis states ×4 keys, not arbitrary input menu | **PROVEN** | P1 exact integer signs and all settings |  |

## Independent derivation and falsification
**P1.** Any single-qubit density matrix=(I+xX+yY+zZ)/2, norm of Bloch vector ≤1 by eigenvalues (1±|r|)/2. XZX=−Z, XYX=−Y, ZYZ=−Y, ZXZ=−X. Conjugating by X^a Z^b gives signs ((−1)^b,(−1)^(a+b),(−1)^a); applying inverse Z^b X^a restores exactly. Independent uniform keys cancel all nonidentity components. On Q⊗R expand ρ_QR=(1/2)∑_{P∈{I,X,Y,Z}}P⊗tr_Q[(P⊗I)ρ_QR]. The nonidentity components vanish under the same averaging, leaving I_Q/2⊗ρ_R. Hence secrecy includes entangled reference under independent key; no inherent integrity: applying X to ciphertext gives XρX after decryption, because key Paulis commute up to phases. Random X alone leaves |+⟩ density unchanged and |−⟩ distinct. For |0⟩, X bit toggles basis, Z only phase; for |+⟩, Z toggles sign, X only overall phase. Reuse is not jointly secret: for identical key on two qubits, conjugation preserves e.g. Z⊗Z, leaking correlation. The lab's 12 settings independently verify all integer signs and averages.

**P2.** For n qubits, product Paulis with 2n independent fair bits cancel every nonidentity Pauli string, inducing complete depolarization/decoupling and exact inverse. For optimality let d=2^n, input half of |Φ_d⟩ on Q,R. Under perfectly private encryption, R and ciphertext C are product by linearity (even if ciphertext space enlarged). Let classical key register K be independent of initial message, entropy H(K); exact keyed recovery of Q implies I(R:CK)≥2log₂d by data processing and the restored maximally entangled state. Secrecy I(R:C)=0, hence I(R:K|C)≥2log₂ d. But for classical K, I(R:K|C)=H(K|C)−H(K|RC)≤H(K) (conditional entropy of a classical register given quantum side info is nonnegative, via Holevo; conditioning does not increase entropy). Thus H(K)≥2n without preshared entangled quantum resources. This proves the exact model stated, not approximate encryption or all key-establishment schemes. Necessity is about entropy, not merely number of labels.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Ambainis, Mosca, Tapp, de Wolf, *Private Quantum Channels*, FOCS 2000, DOI 10.1109/SFCS.2000.892142, [paper](https://homepages.cwi.nl/~rdewolf/publ/qc/AMTW00.pdf#page=1), §§4–5, Theorems 4.1 and 5.2, lower bound even on unentangled inputs, optimal Pauli key.
- Mosca, Tapp & de Wolf, [quant-ph/0003101v2](https://arxiv.org/pdf/quant-ph/0003101v2), *Private Quantum Channels and the Cost of Randomizing Quantum Information*, equivalent private-channel construction; Boykin & Roychowdhury, *Optimal encryption of quantum bits*, PRA 67, 042317 (2003), [quant-ph/0003059v2](https://arxiv.org/pdf/quant-ph/0003059v2), theorem on minimum entropy and unitary error basis; de Wolf notes Chapter 18 Exercise 5.

## Lab and release evidence
- Independently checked **12** settings/cases and Guess answer **0, 0, 0** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** Exact security model verified, including reference and necessary entropy. No new defect; no authentication, key exchange or approximate-encryption claim. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #76)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits) ([checker](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-check.mjs), [browser results](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-browser-results.jsonl), [link log](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-link-results.txt), [12-06 source JSON](https://github.com/alinademi/quantum-algos/blob/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits/batch-18-sources-followup-2026-12-06.json)).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `quantum-one-time-pad.mdx`, `quantum-one-time-pad.ts` and `quantum-one-time-pad.test.ts` is empty; the three files are byte-identical to `main`. The review's science check (four-Pauli twirl, reference block expansion gives I_Q/2⊗ρ_R, no integrity claim) found no defect, and none is found here.

**Re-verified on the candidate (current lesson lines, same as pinned).** Independent pure-Python script with explicit 2×2 and 2d×2d complex matrices, not the sim; 50 random qubit density matrices and 40 random Q⊗R states (d = 2, 3).

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01 | `mdx:3`, `mdx:22`, `mdx:28`: U = XᵃZᵇ (Z first, then X), (1/4)Σ UρU† = I/2, decrypt U† = ZᵇXᵃ (X first, then Z) | PROVEN | Average I/2 and exact decryption on 50 random ρ, max deviation 1.1e-16. Reason: each of X, Y, Z anticommutes with two of the three key Paulis, so it changes sign for exactly half of the keys. |
| 02 | `mdx:5-6`, `mdx:22`: random X alone leaves \|+⟩ unchanged; \|+⟩ gives \|+⟩ or \|−⟩ up to phase; \|0⟩ gives \|0⟩ or \|1⟩ | PROVEN | (X\|+⟩⟨+\|X + \|+⟩⟨+\|)/2 = \|+⟩⟨+\| exactly. Keys with b = 1 map \|+⟩ to \|−⟩ (X\|−⟩ = −\|−⟩); keys with a = 1 map \|0⟩ to \|1⟩. |
| 03 | `mdx:28`: joint state with R gives I_Q/2⊗ρ_R | PROVEN | 40 random Q⊗R states: averaged state equals I/2 ⊗ tr_Q ρ, max deviation 5.6e-17. Algebra: write ρ_QR = (1/2)Σ_P P⊗tr_Q[(P⊗I)ρ_QR]; the three nonidentity blocks vanish under the key average. |
| 04 | `mdx:6`, `mdx:28`: 2n bits of shared key entropy necessary and sufficient for perfect n-qubit private transmission with exact recovery (Ambainis et al. 2000) | PROVEN (report P2) / SOURCE-VERIFIED | Sufficiency: product of n independent qubit pads (row 01 per qubit). Necessity: report P2 entropy argument re-read and holds under its model (classical key, no shared entanglement). Source: Mosca–Tapp–de Wolf quant-ph/0003101v2 PDF p. 1 abstract ("2n bits of shared private key are necessary and sufficient"), PDF p. 5 Theorem 4.1 (random Pauli PQC with 2n key bits), PDF p. 6 Theorems 5.1–5.2 (H(p) ≥ 2n, reduction to classical inputs); AMTW00 FOCS PDF p. 3 Theorem 4.1 and p. 5 Theorem 5.2 at the same numbering (PDFKit drops the math glyphs in this PDF, so the statements were matched against the arXiv text). Boykin–Roychowdhury quant-ph/0003059v2 PDF p. 1 abstract: 2n random classical bits minimum. |
| 05 | `mdx:22`, `mdx:28`, Lab notShown: key secret, uniform, fresh; no tamper detection / authentication | PROVEN | Script: applying X to the ciphertext and then decrypting gives XρX for every key (deviation 0), so the change is not detected. |
| 06 | `mdx:28` Bloch map r → ((−1)ᵇrₓ, (−1)^{a+b}r_y, (−1)ᵃr_z); `mdx:35` Lab "Math calculation"; Guess 0, 0, 0 | PROVEN | Sign map matches tr(P·UρU†) for all 4 keys on 50 random ρ. Key average of the signs is 0 on every axis. Focused tests 2/2. |
| source | `mdx:28` "de Wolf Chapter 18" | SOURCE-VERIFIED | de Wolf v6 Chapter 18 exercises, Exercise 5 starts PDF p. 173 (printed 161) and continues on p. 174: random Pauli average and two-bit secret key, "quantum one-time pad". Registry link `#page=173` opens at its start. |

**Originals.** AMTW00 (FOCS 2000) is readable free from de Wolf's page; no owner-rule gap.

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence; author-hosted copies); re-fetch from the URL. Text read with macOS PDFKit. Every hash equals the 12-06 JSON.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| ambainis-2000-private (lesson link) | https://homepages.cwi.nl/~rdewolf/publ/qc/AMTW00.pdf | FOCS 2000 author copy, 7 pp. | 200, 127225 | `d9b9626de1c7f3d9396d9696ce15b5a47b9b1ee95c17ce613591d9ceb00412c9` | Title "Private Quantum Channels", four authors, PDF p. 1 | PDF p. 3 Theorem 4.1; PDF p. 5 Theorem 5.2 |
| mosca-2000-private (pick, abs) | https://arxiv.org/abs/quant-ph/0003101 | quant-ph/0003101v2 | 200, 39121 | `18d58bca6aaa2ecf48047711f6049c8f96161e7b5eaeec2a1cef697d8ff97ff0` | Abstract page (metadata only) | n/a |
| mosca-2000-private (body) | https://arxiv.org/pdf/quant-ph/0003101v2 | arXiv v2, 27 Mar 2000 | 200, 148494 | `af0b3211689e8f4a9d828fad63fcd6b7bbd388b7f21c34bc7e2a9fdfc5f14cbd` | arXiv id and title PDF p. 1 | PDF p. 1 abstract; p. 5 Theorems 4.1–4.3; p. 6 Theorems 5.1–5.2 |
| boykin-2003-encryption (pick, abs) | https://arxiv.org/abs/quant-ph/0003059v2 | quant-ph/0003059v2 | 200, 40925 | `66c34aa2a256ec62fb63f3d3174b465d57f13f989f8c99dc8d0ed2fdbd72f705` | Abstract page (metadata only) | n/a |
| boykin-2003-encryption (body) | https://arxiv.org/pdf/quant-ph/0003059v2 | arXiv v2, 21 Mar 2000 | 200, 134678 | `a09f5404f6a48f33d086c2909353ebfdb0f0106c23e1bd77c4b86766aab474b4` | Title "Optimal Encryption of Quantum Bits", PDF p. 1 | PDF p. 1 abstract (2n bits minimum) |
| dewolf-notes (pick) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6, 27 Aug 2026 | 200, 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Version line PDF p. 1 | Chapter 18 Exercise 5, PDF pp. 173–174 |

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/quantum-one-time-pad.test.ts`: 2/2 pass. Lesson, sim and tests are byte-identical to `main` `28fde4af`, so no new build or browser run here; the 12-06 functional browser run (4 widths) on the batch is in the pinned evidence above.

**Not run or still open.**

- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, quantum-one-time-pad)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `quantum-one-time-pad` (batch 18): None.
