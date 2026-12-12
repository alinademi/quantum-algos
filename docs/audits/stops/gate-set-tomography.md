# gate-set-tomography — independent scientific audit (#70)

**Audited revision:** `5d178f4177ded5ec3e49d8d11917341f2ebace3b` (main), 2026-12-04 (Vancouver). [Issue #70](https://github.com/alinademi/quantum-algos/issues/70); [Batch 18 #414](https://github.com/alinademi/quantum-algos/issues/414). Evidence only; no lesson, simulator, curriculum or coverage fingerprint change. Review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L326](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/docs/curriculum.md#L326): self-consistent tomography without trusted preparation/readout. Required Needs: process-tomography. Read the pinned [src/content/stops/gate-set-tomography.mdx](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/content/stops/gate-set-tomography.mdx), [src/lib/sims/gate-set-tomography.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/gate-set-tomography.ts), [src/lib/sims/gate-set-tomography.test.ts](https://github.com/alinademi/quantum-algos/blob/5d178f4177ded5ec3e49d8d11917341f2ebace3b/src/lib/sims/gate-set-tomography.test.ts), shared MathLab/Guess/kernel contracts and the relevant information, protocol or hardware seam evidence. The earlier seam/broad audits are consistency evidence, not replacements for this ledger.

**Acceptance:** independently test all actual claims and examples, exact permitted lab inputs and Guess, primary source bodies and reader access, all three reading levels and applicable verification gates. Pre-work independent observer challenged: gauge freedom, SPAM identifiability, sequence completeness and Markov assumptions. Owner/independent reviewer still must review this evidence before any merge.

## Claim ledger
All line numbers refer to the pinned lesson MDX unless specified. Definitions/postulates and model assumptions are distinguished from derived consequences. Math uses normalized states, leftmost qubit first, rightmost operation first, and entropy in bits.

| Claim ID | Claim / location | Type/domain | Evidence status | Independent evidence / counterexample | Finding or gate |
|---|---|---|---|---|---|
| gate-set-tomography-01 | Self-consistent joint fit rather than unique exact gates (2–6,16,22,28) | Definition; sufficiently informative circuits, stationary model | **SOURCE-VERIFIED** | Nielsen §§2.1.4,2.3,3–4,6.1; P1 below proves invariance | No unique physical gauge claimed |
| gate-set-tomography-02 | Process tomography presumes known probes/effects; GST jointly fits them (16,22,28) | Model/identifiability | **SOURCE-VERIFIED** | Greenbaum §3.3 and Nielsen §2.2–2.3; SPAM product ambiguity | Depends on fixed gate-set model |
| gate-set-tomography-03 | Liouville dimension d² and E Gm…G1 ρ; simultaneous B similarity leaves probabilities invariant (28) | Linear algebra; B invertible | **PROVEN** | P1 cancellation; dimensions in complex operator vector space or real Hermitian basis |  |
| gate-set-tomography-04 | Gauge need not preserve positivity; target-dependent errors may change (5–6,28) | Similarity not physical channel | **PROVEN** | P1 counterexamples; sequence probabilities invariant |  |
| gate-set-tomography-05 | Preparation .8, measurement .6, g=.9; after 2 gates .6944; swap s,m gives same probabilities (22,28,32) | Two-coordinate signal toy | **PROVEN** | P2; all 15 menu combinations |  |
| gate-set-tomography-06 | Long repetitions amplify small errors, likelihood/least-squares, gauge optimization and stationary Markov model (28) | Method not universal convergence theorem | **SOURCE-VERIFIED** | Nielsen §§3–6; repetition G^n eigenphase derivative proportional n until wrapping/noise |  |
| gate-set-tomography-07 | 2017 trapped-ion gate errors below threshold 6.7×10⁻⁴, >95% confidence (28) | Historical measured result, threshold on channel error norm not norm of the gate | **SOURCE-VERIFIED** | Blume-Kohout et al. Fig.2, pp.4–6, eq.3; measured gates and CI below | No universal FT device claim |
| gate-set-tomography-08 | No fitted device or finite-shot statistics; choose n,k, compare equivalent probabilities, Guess No (32; sim rows 8–20) | Model disclosure | **PROVEN** | P2 + checker; only three valid gauges and five lengths |  |

## Independent derivation and falsification
**P1.** Any Hermitian d×d operator has d² real coordinates. With state column, effect row, and gate matrices, substitute E B⁻¹ (B Gm B⁻¹)…(B G1 B⁻¹) Bρ and cancel adjacent B⁻¹B. No norm preservation is implied: scaling a Bloch coordinate by 2 takes z=0.8 to 1.6 (not a state); taking B=diag(1,k) changes Euclidean distance of a fixed target preparation. Likewise on x,z take an invertible unequal scaling; conjugating a rotation by it changes its entries and its distance from the original target rotation, although the coherent transformed sequence probabilities match. Gauge optimization is therefore a convention, not measured individual gate identity. Informational completeness and the physical model determine what else can be inferred; no proof that an arbitrary experiment admits an identifiable GST fit is asserted.

**P2.** The affine signal is p=(1+s m g^n)/2. Substitution s'=ks, m'=m/k preserves sm=.48 exactly. n=2 gives (1+.3888)/2=.6944. For k=.75,1,1.25, s'=.6,.8,1 and m'=.8,.6,.48, all in [0,1]; g=.9 is a valid attenuation. For n=0 p=.74; differences exactly zero ignoring floating rounding. n=10 tends toward 1/2 but is not zero signal. Independent repeated multiplication and 9-decimal checks of both descriptions, including n=0, support the result.

The experimental assertion concerns diamond **distance to the ideal gate**: norm of G−Gideal, Eq. (3), not norm of a CPTP map (which is 1). The source's threshold refers to a particular general-noise FT construction and stationary model, not a universal device-level guarantee. Fig. 2 and text p.5: GI (1.58±.15), GX (1.39±.22), GY (1.62±.27) ×10⁻⁴ (95% intervals). Upper endpoints 1.73,1.61,1.89×10⁻⁴ <6.7×10⁻⁴; source reports all three below even 1.94×10⁻⁴. No two-qubit/whole-system FT certification.

## Source bodies checked
Checked 2026-12-04. Versions/locations below are actual body evidence, not abstract checks. Full numerical experiment reproduction is not claimed.
- Nielsen et al., *Gate Set Tomography*, Quantum 5, 557 (2021), DOI 10.22331/q-2021-10-05-557, [arXiv:2009.07301v2](https://arxiv.org/pdf/2009.07301v2), §§2.1.4,2.2–2.3, Eq.15, §§5.1.1,6.1,6.3.4 (representation, gauge, goodness of fit).
- Greenbaum, *Introduction to Quantum Gate Set Tomography*, [arXiv:1509.02921v1](https://arxiv.org/pdf/1509.02921v1#page=19), §3.3 pp.18ff (joint model).
- Blume-Kohout et al., *Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography*, Nat. Commun. 8, 14485 (2017), DOI 10.1038/ncomms14485, [arXiv:1605.07674v2](https://arxiv.org/pdf/1605.07674v2), Fig.2, pp.4–6 and Eq.(3): Yb+ single-qubit gate-set experiment; statistical/model caveats. Actual source numbers checked, raw shot reanalysis not performed.

## Lab and release evidence
- Independently checked **15** settings/cases and Guess answer **No** with the [batch checker](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-check.mjs) (Node v24.22.3, `node docs/audits/batch-18-check.mjs`); reject missing, unknown and out-of-menu fields via runMathLab. Mathematical proof above is separate from finite regression evidence. Shared lab renders labels, calculated rows and reset; no physical shots or device measurements unless explicitly stated in the model (none here).
- Pinned baseline: `npm test` 3,269 passed, zero failed/skipped; `npm run typecheck` 0 errors/warnings, 181 hints; `npm run build` 345 pages. Coverage inventory check completed, 240 historical/100 queued stale warnings, 0 reviewed entries. These checks ran on the unchanged pinned runtime, not a future repair.
- Real Chromium 158.0.8127.0, Playwright, axe-core 4.14.1: 8 visits for this stop (320/390/768/1280px, light/dark, reduced motion); 24 level scans, keyboard level/Guess, wrong and right answer, control recalculation, reset, target sizes, overflow, MathML and console checks. No automated violations or runtime errors. Axe incomplete color-contrast; native AT not available. [Batch browser script](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser.mjs) and [results](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-browser-results.jsonl); native/manual gate [#502](https://github.com/alinademi/quantum-algos/issues/502). No deployment or independent CI run claimed.
- Scoped reader links: [batch link log](https://github.com/alinademi/quantum-algos/blob/issue-414-audit-batch-18/docs/audits/batch-18-link-results.txt); 38/42 GET 200, four IBM course URLs returned 403 via curl but their body was accessible via public web retrieval; global reader-access [#9](https://github.com/alinademi/quantum-algos/issues/9) and canonical registry replay [#7](https://github.com/alinademi/quantum-algos/issues/7) remain separate. No uninterrupted full reference command completion observed at report time. Neither status nor body access is a scientific proof.

**Disposition:** The scoped identities and example hold; methodological and reported experimental claims body-verified. No new scientific defect; do not infer full reconstruction from the toy. Audit evidence ready for independent review; no unconditional lesson PASS, no self-approval. The native/manual gate and global registry checks remain open.

## Follow-up, 2026-12-11 (Claude, #70)

Base: `main` at `28fde4af7bed548eccb8465dd353f9dc0f5ca255`, merged into this branch. The original ledger above stays as written against pinned `5d178f41`. Its batch checker, browser and link-log links point at the moving `issue-414-audit-batch-18` branch; read them at its head [`0c98c00a049756a4c2ae3dffe1998db48ff5931d`](https://github.com/alinademi/quantum-algos/tree/0c98c00a049756a4c2ae3dffe1998db48ff5931d/docs/audits).

**Repairs merged: none touching this stop.** `git log 5d178f41..28fde4af` on `gate-set-tomography.mdx`, `.ts` and `.test.ts` is empty, and the files are byte-identical to the pin. The curriculum row (`docs/curriculum.md:326`) and the registry rows for this stop are unchanged.

**Review finding: the experimental threshold claim needs an actual error-distance comparison and a retained source body.** Done here. Blume-Kohout et al. 1605.07674v2 (hash below, same bytes as the 12-06 fetch):

- PDF p. 5, Eq. (3): the threshold quantity is the diamond-norm distance ‖G − G₀‖⋄ between the real and the ideal gate, not a norm of the channel itself.
- PDF p. 5, text: "diamond norm error rates (with 95% confidence intervals)" of (1.58 ± 0.15)×10⁻⁴, (1.39 ± 0.22)×10⁻⁴ and (1.62 ± 0.27)×10⁻⁴ for G_I, G_X and G_Y (30 March 2015). Upper ends 1.73, 1.61 and 1.89 ×10⁻⁴, all below 6.7×10⁻⁴ and below the older 1.94×10⁻⁴ threshold, as the paper says. Same page: 6.7×10⁻⁴ is "the highest (currently) proven threshold against general noise", following 2.3×10⁻⁵ / ∼10⁻⁵ and 1.94×10⁻⁴; only Clifford operations were shown.
- PDF p. 3, Fig. 2 caption: panel (b) "Diamond norm distance from estimated gates to targets"; March 2015 surpasses 6.7×10⁻⁴ with 95% confidence. Panel (c): non-Markovianity tracked in standard deviations.
- PDF p. 1: abstract (">95%" confidence, "diamond norm ≤6.7 ×10−4"; single trapped Yb⁺ ion qubit) and "This is not a demonstration of FTQEC" (needs two-qubit gates, repeatable measurement and more qubits).
- PDF p. 3: gauge transformation Eqs. (1)–(2), G_k → M G_k M⁻¹, matching `mdx:28`.

`mdx:28` says GST showed "trapped-ion qubit operations below the fault-tolerance threshold diamond norm ≤ 6.7×10⁻⁴ (with over 95% confidence)". The numbers and confidence level match the body. **P3 wording, fixed in this follow-up:** "the" threshold and "qubit operations" do not say that it is one proven threshold for one construction, that only three single-qubit gates were tested, or that the quantity is the distance to the ideal gate. Fix applied at `mdx:28`: "used GST to show, with over 95% confidence, that three single-qubit trapped-ion gates had diamond-norm error (distance to the ideal gate) below a proven fault-tolerance threshold of 6.7×10⁻⁴. This covers single-qubit gates only, so it is one step toward fault tolerance, not a demonstration of it." Each part is in the body: "satisfy a rigorous threshold for FTQEC (diamond norm ≤6.7 ×10⁻⁴)" with ">95% confidence" (abstract, PDF p. 1); "surpass a proven threshold for FTQEC" and "pushing single-qubit gate errors below the threshold is only one step toward achieving FTQEC" (PDF p. 1); the three gates G_I, G_X, G_Y and the diamond norm of G − G_ideal (Eq. (3) and intervals, PDF p. 5). Kid and student levels, answer, description and myth do not mention this result; no other line changed.

**Re-verified on the candidate (current lesson lines, same as the pin).** Independent pure-Python script (2×2 Liouville subspace matrices, explicit B and B⁻¹, not the sim).

| Ledger row | Current text and lines | Status | Check |
|---|---|---|---|
| 01, 02 | `mdx:3`, `mdx:16`, `mdx:22`, `mdx:28` joint fit, process tomography assumes known SPAM | SOURCE-VERIFIED | Nielsen et al. QJ PDF p. 8 (§2.1.4, "M is any invertible superoperator", "gauge freedom"), p. 11 (§2.3 calibration); Greenbaum PDF p. 19 (§3.3). |
| 03, 04 | `mdx:6`, `mdx:28` simultaneous similarity leaves probabilities invariant; not every gauge keeps positivity | PROVEN | Adjacent B⁻¹B cancel; max |Δp| over all 15 settings 1.1×10⁻¹⁶ (rounding). B = diag(1, 2) maps z = 0.8 to 1.6, outside the Bloch ball. |
| 05 | `mdx:22` 0.8, 0.6, 0.9, two gates → 0.6944; swap gives same odds | PROVEN | p = (1 + s m gⁿ)/2: n = 0, 1, 2, 5, 10 → 0.740000000, 0.716000000, 0.694400000, 0.641717600, 0.583682826 for every k ∈ {0.75, 1, 1.25}; gauged s′ = 0.6, 0.8, 1 and m′ = 0.8, 0.6, 0.48 stay in [0, 1]. |
| 06 | `mdx:28` long repetitions, likelihood fit, Markov model, gauge optimization | SOURCE-VERIFIED | Nielsen QJ §4 pp. 16–20, §6.1 p. 25, §6.2.1 p. 27. |
| 07 | `mdx:28` 2017 trapped-ion result | SOURCE-VERIFIED; P3 wording fixed | See above. |
| 08 | `mdx:32` lab badge Math calculation, notShown; Guess "No" | PROVEN | Gauge difference is exactly 0 up to rounding, so Guess answer is choice 0. Focused tests 2/2. |

**Source manifest (scoped).** Fetched logged out on 2026-12-11 with `curl -sSL`, default client, no cookies. Bodies kept outside Git (arXiv non-exclusive licence; Quantum is CC BY 4.0 but not committed); re-fetch from the URL. Text read with macOS PDFKit. Every PDF hash equals the 12-06 JSON on the batch evidence branch except Nielsen arXiv v2, which the 12-06 JSON did not fetch.

| Key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| nielsen-2021-gst (lesson link, pick) | https://quantum-journal.org/papers/q-2021-10-05-557/pdf/ | Quantum 5, 557, published PDF (arXiv 2009.07301v2 stamp, CC BY 4.0) | 200, 2292038 | `2be2de673b3e5c5006d6b6435a829eb80d247960b4390e9d696eda2b353d9bb2` | Title "Gate Set Tomography", p. 1 | §2.1.4 p. 8; §2.3 p. 11; §4 pp. 16–20; §6.1 p. 25; §6.2.1 p. 27 |
| nielsen-2021-gst (registry URL) | https://quantum-journal.org/papers/q-2021-10-05-557/ | landing page | 200, 302989 | `d572475fbc3bc1bd7bf5301ba397cf40183200a56d3168739f34e915de1fbdf9` | Article page | Metadata only |
| nielsen-2021-gst (report source) | https://arxiv.org/pdf/2009.07301v2 | arXiv v2 | 200, 2287579 | `d49400a6635eb6fb6d1aa19f5df25e72cfadeeb60254edc039833e0d71943648` | arXiv id, title | Same text as the QJ PDF; QJ PDF used for pages |
| greenbaum-2015-gst (lesson link, pick) | https://arxiv.org/pdf/1509.02921v1#page=19 | arXiv v1 | 200, 546207 | `b2083e0b241dff4df7ccf8ec0b4c0db8489315a6923c53d927ddda72c682cabd` | arXiv id, "Introduction to Quantum Gate Set Tomography" | PDF p. 19, §3.2 and §3.3 start; p. 20 §3.4 |
| blume-kohout-2017-gst (lesson link, pick) | https://arxiv.org/abs/1605.07674 | abstract page, latest v2 | 200, 43566 | `794a5ca766d1029b4ee96afb5fec2e8386c9d8ab17a681c66303c73c1776d809` | Title matches registry | Metadata only |
| blume-kohout-2017-gst (body) | https://arxiv.org/pdf/1605.07674v2 | arXiv v2 | 200, 6254776 | `cedd5a8460e4433b1ce8f930f231f4a39dd9f4f55e5f414294e92626aa110f28` | arXiv id, title | PDF p. 1 abstract and FTQEC caveat; p. 3 Eqs. (1)–(2), Fig. 2; p. 5 Eq. (3), intervals, threshold history |

No paywalled original is needed: every claim rests on the free bodies above. The DOI 10.1038/ncomms14485 version (open access in Nat. Commun.) was not separately fetched.

**Checks on this candidate.** `python3 scripts/check-ref.py docs/references.md --offline`: 929 sources, 1733 lesson links, 0 problems. `python3 -B scripts/check_audit_evidence.py`: exit 0. `node --test src/lib/sims/gate-set-tomography.test.ts`: 2/2 pass. This candidate changes one sentence of `gate-set-tomography.mdx:28` (prose only; sim and tests byte-identical to `main`). `npm test`: 3356/3356 pass. `npx astro build`: 345 pages. Real Chrome (Playwright, fresh build, `astro preview --ignore-lock` on loopback port 4941, stopped after the run): page served the new sentence; at 320, 390, 768 and 1280 px all three reading levels, the Guess (right answer "No"), every lab option with Calculate, and Reset work; no page overflow and no console errors. Axe was not rerun: the change is text inside an existing paragraph with no new element, link or control.

**Not run or still open.**

- The `mdx:28` fix needs independent review with this candidate.
- Full registry `--links` replay: blocked on #548 (on `main` it stalls, exit 124), then #9.
- Native screen reader and manual contrast: not run; batch issue #502 (AGENTS.md, Done means, #547).
- Shared site shell contrast: #350, outside this stop.
- Branch CI on this exact candidate must be green before merge.
- coverage.json stays `queued` until an independent PASS.

## Link replay record, 2026-12-11 (Claude Sonnet writer, gate-set-tomography)

Supersedes the earlier line in this report that the full registry `--links` replay is blocked on #548 or is the only open gate for this stop. #548 is closed and the replay ran.

Command: `perl -e 'alarm 2700; exec @ARGV' python3 -u scripts/check-ref.py docs/references.md --links --json <file> </dev/null`, logged out, on 2026-12-11, on the batch 20 candidate `a3f4c1dbb9d29d276df7ffe3ecff0684bcabec7e` (it contains batches 16 to 20; its `docs/references.md` and `src/` equal this batch's final candidate, only audit reports differ). Result: exit 1 (problems found), 929 sources, 1728 lesson links, 31 problems, 466 s, inside the 45-minute limit. 29 of the 31 are the same failures as in the #548 replay on main. The other two are `tsapps.nist.gov` (`madsen-2022-borealis`, `gbs.mdx:32`): a 503 in the first run and a timeout in the second, so transient and outside this stop. None of the 31 is used by this stop.

In-scope result for `gate-set-tomography` (batch 18): None.
