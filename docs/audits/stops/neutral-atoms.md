# neutral-atoms — independent scientific audit (#84)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #84](https://github.com/alinademi/quantum-algos/issues/84); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L458](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L458): optical tweezers, thousands of atoms, Rydberg interactions. Needs: qubit. Read pinned [src/content/stops/neutral-atoms.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/neutral-atoms.mdx), [src/lib/sims/neutral-atoms.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/neutral-atoms.ts), [src/lib/sims/neutral-atoms.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/neutral-atoms.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: conditional detuning vs true gate fidelity; vdW regime and array count.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| neutral-atoms-01 | Neutral atoms no net charge; optical tweezers, long-lived internal encoding, drive (2–3,16–18,24–26,34) | Physical platform and suitable basis | **SOURCE-VERIFIED** | Henriet §§2.1–2.2; Saffman I; P1 light shift model |  |
| neutral-atoms-02 | Caltech >6100 Cs atoms, 11998 sites, physical coherent control not universal circuit (5–6,16,24,34) | Historical 2025 Nature data | **SOURCE-VERIFIED** | Manetsch v4 Fig.1, loading body |  |
| neutral-atoms-03 | Rydberg high n, van der Waals V=C6/r⁶, blockade suppresses double excitation (18,26,36) | Appropriate states, nonresonant dipole-dipole perturbation, fixed geometry | **PROVEN** | P1 second order inverse-sixth scaling, regime limits |  |
| neutral-atoms-04 | Conditional target H=ΩX/2+Δ\|r⟩⟨r\|, P(t), max, rb, half-distance 64 and 1/4097 (28,38–45; sim) | Constant drive, first atom fixed, ℏ=1, Ω>0, C6≠0 | **PROVEN** | P2 Pauli exponent and exact rational all 10 |  |
| neutral-atoms-05 | Blockade-based entangling gates use conditional excitation/deexcitation, not perfect or modeled gate fidelity (18,26,28,36,45; lab) | Ideal pulse sequence; real loss/motion/levels omitted | **PROVEN** | P3 ideal conditional phase; empirical source mechanism |  |

## Independent argument and falsification

**P1.** Off-resonant dipole coupling produces a second-order light shift proportional to intensity divided by detuning (energy denominator); for red-detuned lower-level trap the shift is negative at focus. Bound state/beam details and long-lived hyperfine encoding from source. For two Rydberg atoms separated by r, dipole-dipole operator ∝r^−3; away from pair degeneracy, its second-order energy shift is Σ |V_ab|²/(E_a−E_b) ∝r^−6 with angular/state-dependent C6; if pair resonance/first-order dipoles dominate, this exponent does not hold. Displacement and errors are excluded by the toy.

**P2.** In |g⟩,|r⟩ basis, H=ΔI/2+(ΩX−ΔZ)/2. Remove global phase. Square of ΩX−ΔZ is (Ω²+Δ²)I. Matrix exponential gives excited amplitude −i(Ω/R)sin(Rt/2), R=√(Ω²+Δ²). Max attained t=π/R. With Δ=0 max1; rb=(|C6|/Ω)^(1/6) so |Δ|/Ω=(rb/r)^6. At half rb ratio64, Pmax=1/(1+4096)=1/4097. For r/rb=a/b exact numerator a¹² denominator a¹²+b¹² (excited control); for ground always1. Independent rational cross multiplication covers every menu value and complements, far/near endpoints.

**P3.** One ideal blockade phase gate: π pulse control from |1⟩ to |r⟩, 2π target on |1⟩↔|r⟩ resonant if control not excited, blocked otherwise, then inverse return control. Unblocked 2π gives phase −1 to |01⟩ only (in ideal perfect-blockade limit, choose inverse control pulse). This diagonal conditional sign is entangling, local X relabel control converts to CZ. Real finite shift leads leakage/phase corrections, so conditional max probability alone is not gate infidelity. No measurement, device noise or many-atom computation claimed.

## Primary source body locations (checked 2026-12-04)

- Henriet et al., *Quantum computing with neutral atoms*, Quantum 4, 327 (2020), 2006.12326v2, §§2.1–2.2.2, Box 2.
- Saffman, Walker, Mølmer, *Quantum information with Rydberg atoms*, RMP 82 (2010), 0909.4777v3, I and blockade gate discussion.
- Manetsch et al., *A tweezer array with 6100 highly coherent atomic qubits*, Nature (2025), 2403.12021v4, first body paragraph and Fig.1, “Loading and imaging single atoms”; 11,998 traps and over 6,100 Cs atoms, not 6100 logical qubits.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **10** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared fixed-control and target-ground labels, separation rb, exact-fraction probability and no-gate-fidelity disclaimer.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed defect; ideal conditional target result is not called an entangling gate error. Pending independent review; no self-approval or unconditional release PASS.
