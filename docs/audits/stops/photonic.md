# photonic — independent scientific audit (#87)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #87](https://github.com/alinademi/quantum-algos/issues/87); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L461](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L461): light carrier, near-room temperature links, hard interaction and loss. Needs: qubit. Read pinned [src/content/stops/photonic.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/photonic.mdx), [src/lib/sims/photonic.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/photonic.ts), [src/lib/sims/photonic.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/photonic.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: single-photon loss vs conditional outcomes; passive entangling impossibility and KLM proof.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| photonic-01 | Single photon dual rail or polarization, no half photons; balanced splitter and phase (2–3,16,24,34–42) | One-photon code, lossless unitary before loss | **PROVEN** | P1 mode amplitudes and Born rule |  |
| photonic-02 | Room-temperature propagation, fibers/free space; sources/detectors may require cryogenics, absorption and loss (5–6,16,18,24,28,50) | Device-specific technology | **SOURCE-VERIFIED** | Slussarenko/Pryde §§I–II |  |
| photonic-03 | Interferometer HP(φ)H probabilities cos² and sin²; uniform independent survival η^m, 0 sections, undefined when no survivors; example 1/8 each (18,26,36–48; sim) | Identical pure loss both rails, ideal detection | **PROVEN** | P1–P2, all 175 settings exact rational |  |
| photonic-04 | Passive linear optics alone does not give deterministic code-preserving entangling gate (3,18,28,50) | Independent dual rails, passive lossless mixing, no ancilla/detection | **PROVEN** | P3 product polynomial no-go |  |
| photonic-05 | Heralded gates plus ancilla/detection/feed-forward; success approaches one and scalable KLM computation (18,28,50) | Specific KLM architecture resources | **UNRESOLVED** | Primary KLM §§V–VIII, nondeterministic sign and teleportation argument inspected; full scaling proof incomplete | #506 |
| photonic-06 | Loss, indistinguishability, detector errors; single-photon lab no entangler (28,48,50, lab) | Model limits | **SOURCE-VERIFIED** | Slussarenko/Pryde II, KLM, actual model |  |

## Independent argument and falsification

**P1.** In Fock one-photon subspace a† and b† label orthogonal modes; normalized complex amplitudes specify a qubit (polarization similarly). H sends |0⟩ to (|0⟩+|1⟩)/√2; P gives relative e^(iφ); H again yields ((1+e^(iφ))/2,(1−e^(iφ))/2). Moduli squared give (1±cosφ)/2. A single photon is never split into two detected half photons: Born projectors on occupations have one photon total.

**P2.** Symmetric pure loss is modeled by mode plus vacuum environment beam splitter, |ψ⟩→√η|ψ⟩|vac⟩_E+√(1−η)|vac⟩|ψ⟩_E. Trace orthogonal environment branches -> η|ψ⟩⟨ψ|+(1−η)|vac⟩⟨vac|. Iterating identical independent sections gives survival η^m and same conditional state when s>0; m=0 identity even η=0. P0=s cos², P1=s sin², Pmissing=1−s, sum1. At 90°, η=1/2,m=2 gives 1/8,1/8,3/4. Conditional undefined at s=0. All phase cos² menu values are integer quarters; independent BigInt ratio checks all 175 settings including 0,100% and zero sections.

**P3.** Let one-photon input rails from A and B map under a passive unitary to creation operators u† and v†. Output for each basis product is u†v†|vac⟩. To have exactly one photon in each output block for **every** input pair, two-photon same-block polynomial u_A v_A must vanish identically; complex polynomial ring has no zero divisors, so u_A=0 or v_A=0. Similarly for B block. No photon in auxiliary vacuum output is allowed in deterministic code-preserving gate. If any A-input rail has nonzero projection into output A, all B-input rails project to zero there; B-input rails supported in B, forcing all A-input rails into A. Alternatively A maps entirely to B and B to A. Thus block-diagonal or block swap with local unitaries; neither entangles product states. Ancillary photons/measurement/postselection break the hypotheses. This does not prove KLM scalable universality.

**P4 (open).** KLM describes nondeterministic nonlinear sign, conditional sign, near-deterministic teleportation with resource states, and encoding/threshold constructions. Source proof read at the claimed locations; independent success/amplification and fault-tolerance resource-state overhead proof not completed. Explicit gate #506; no invented scalable proof or photon-gate lab.

## Primary source body locations (checked 2026-12-04)

- Slussarenko and Pryde, *Photonic quantum information processing: A concise review*, APR 6 (2019), 1907.06331v2, I.A–I.B rail and polarization, II photon sources/detectors and integrated optics.
- Knill, Laflamme, Milburn, *A scheme for efficient quantum computation with linear optics*, Nature 409 (2001), quant-ph/0006088v1 §§V–VIII, conditional sign, teleportation, scalability. Source theorem verified as reported; proof gap #506.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **175** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared one-photon input, phase degrees, section survival percent, conditional survivor label and undefined zero-survival text; no two-photon gate.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** Toy and passive no-go proven under scope; KLM scalable theorem proof unresolved #506. Pending independent review; no self-approval or unconditional release PASS.
