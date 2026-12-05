# readout — independent scientific audit (#83)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #83](https://github.com/alinademi/quantum-algos/issues/83); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L446](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L446): dispersive amplifiers, ion/atom fluorescence and readout error. Needs: measurement, qubit-control. Read pinned [src/content/stops/readout.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/readout.mdx), [src/lib/sims/readout.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/readout.ts), [src/lib/sims/readout.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/readout.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: conditional error definitions, photon count tails, decay and measurement backaction.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| readout-01 | Dispersive resonator shifts with state; amplifiers, threshold noisy signal (2–3,16–22,28,50–56) | Weak dispersive coupling/probe; idealized threshold | **SOURCE-VERIFIED** | Blais V.C; Krantz V, Walter Eq.3; P1 | Dispersive approximation requires low occupation |
| readout-02 | Ion/atom state fluorescence; thresholds; push-out vs loss (20,30,58,71–78) | Poisson model, neutral-atom imaging different from ion shelving | **SOURCE-VERIFIED** | Bruzewicz III.C Fig.7; Bluvstein Methods; P2 |  |
| readout-03 | Overlap, decay/pumping, probe-induced change separated; not gate error (3,6,22,32–44,69) | Readout conditional on prepared state, SPAM caveat | **PROVEN** | P2–P3 plus Sank mechanism source |  |
| readout-04 | F=1−P(e\|g)−P(g\|e), average assignment=(1+F)/2, Walter 98.42→99.2 (40) | Equal priors for average | **PROVEN** | P3; source Walter actual two definitions |  |
| readout-05 | Walter 48ns 98.25±.05%, 88ns 99.2%, T1 7.6 μs; Harty SPAM 6.8(5)e−4; Rb 99.8% (30,40,42,56,69,78) | Historical device-defined measurements | **SOURCE-VERIFIED** | Walter Figs.4–6, Harty Fig.3/budget, Bluvstein Fig.1 and Methods | Not cross-platform records |
| readout-06 | χ leading formula, ncrit, 208/1560/−340MHz gives −7.7 and 14; preferred n̄ 2.5 (50–56) | Weak JC transmon perturbation, away resonances (outside straddling) | **PROVEN** | P1 second-order eigenenergy; ncrit mixing criterion; measured χ source |  |
| readout-07 | Gaussian D∝√τ, conditional tails and decay integral, definitions, large D and numerical examples (6,38,60–67; sim) | One decay, Gaussian white equal variance, ideal prep, midpoint threshold | **PROVEN** | P3, independent Gauss-Legendre all 21 inputs |  |
| readout-08 | Gambetta boxcar 29.9 vs optimal nonlinear 18 at F=.90 (67) | Specific filter SNR metric and optimization | **SOURCE-VERIFIED** | Gambetta table I, text on fidelity/SNR; not lab D convention |  |
| readout-09 | Sank leakage at particular photon numbers; Walter 76% T1 excited-state error at 56ns as bound (69) | Experimental device interpretation | **SOURCE-VERIFIED** | Sank Fig.2/level crossings; Walter error budget, Fig.5 |  |
| readout-10 | Poisson conditional errors, example 20,1,7; Harty joint vs separated error (30,71–78) | Independent Poisson counts, ideal threshold | **PROVEN** | P2, readout assumptions; source budget corroborated |  |
| readout-11 | Lab time vs error trade-off, no physical shot sample or measurement mixing (lab, sim) | Toy boxcar ideal probability | **PROVEN** | P3; all 21 menus; Guess F decreases |  |

## Independent argument and falsification

**P1.** JC coupling g√n connects |0,n⟩ to |1,n−1⟩; energy denominator −Δ, giving ground resonator pull −g²/Δ. |1,n⟩ connects to |0,n+1⟩ (denom Δ) and |2,n−1⟩ (denom −(Δ+α), matrix element √2g√n), shifting energy g²(n+1)/Δ−2g²n/(Δ+α). Difference of resonator slopes =2g²(1/Δ−1/(Δ+α))=2χ. Mixing criterion 2g√n/|Δ|≪1 gives ncrit=Δ²/(4g²), a two-level reference scale, not an absolute multilevel guarantee also near Δ+α. 208²/1560×(−340)/1220=−7.73 MHz; (1560/(416))²=14.0625. Actual measured shift −7.9 not identical to leading order. Amplification/readout/preferred drive details are observed, not derived from these two formulas.

**P2.** For count N Poisson(λ), P(N=j)=exp(−λ)λ^j/j!. Sum below k; complement for false bright. For λd=1, k=7, 1−e^−1 Σ₀⁶1/j!≈8.32e−5; λb=20 tail≈2.55e−4. These are about .0083% and .0255%. Longer illumination improves separation when rates stable but optical pumping adds transitions. Push-out and accidental loss share outcome; not distinguishable without an additional observation. Harty budget is estimated, joint SPAM directly observed.

**P3.** Average of stationary white noise variance scales 1/τ, gap D=D1√a. Threshold midpoint gives ground tail Q(D/2). An excited state survives whole a with probability e^−a; else decay time density e^−s ds and mean fraction s/a, with Gaussian left tail Φ(D(1/2−s/a)). Law of total probability gives formula. As D→∞ indicator s<a/2 except measure-zero threshold, dominated convergence yields 1−exp(−a/2), ~a/2 for a≪1. Sum conditional errors is 1−F, while equal-prior assignment error is half that sum, so average=(1+F)/2. At 98.42%, average99.21%; Q(3)=.001349898; decay-before .00995017. All 21 time/signal settings independent Gauss-Legendre 96-node quadrature, normal tail integrated using scaled integrand exp(−xt−t²/2) times φ(x), avoids cancellation. D1=60 yields F≈99.23% at .01, ≈99.0% at .02; .002≈81.95%, .3≈86.07%. Hence Guess total error rises; not all times. Gambetta's SNR has a separate normalization and optimized window; don't equate to D1.

**Falsification boundaries:** equal prior not implied by all experiments; readout may cause actual state transition and is not guaranteed QND. Weak-probe analysis cannot prove behavior above ncrit; lab explicitly omits mixing/thermal excitation and no random simulated shots are displayed. No numerical defect in permitted menus.

## Primary source body locations (checked 2026-12-04)

- Blais et al., *Circuit quantum electrodynamics*, RMP 93 (2021), 2005.12667v1, V.C; Krantz et al. 1904.06560v5 §V.
- Walter et al., *Rapid high-fidelity single-shot dispersive readout of superconducting qubits*, PRApplied 7 (2017), 1701.06933v2, Eq.3, Fig.4–6: 48/88 ns, T1, χ, amplifier efficiency and error budget.
- Bruzewicz et al. 1904.04178v1, III.C/Fig.7; Harty et al. 1403.1524v3, Fig.3 and error budget, 150,000 preparations of each state, joint SPAM 6.8(5)e−4.
- Bluvstein et al., *Logical quantum processor based on reconfigurable atom arrays*, Nature (2024; 2023 preprint), 2312.03982v1, Fig.1, Methods readout/Fig.7: 500 μs, ~50 photons, fit >99.9%, practical comparison ~99.8%; stray-light error ~10⁻³.
- Gambetta et al., *Protocols for optimal readout of qubits using a continuous quantum nondemolition measurement*, PRA 76 (2007), cond-mat/0701078v2, Table I; Sank et al., *Measurement-induced state transitions in a superconducting qubit*, PRL 117 (2016), 1606.05721v2, Figs.2–4, non-RWA transitions.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **21** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared ideal equal-prior preparation row, Gaussian gap/noise-width units, separate F/average assignment labels, percentages and 4/5-significant-digit precision; no induced flips.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed numerical/physics defect in stated model. Gambetta SNR and Walter fidelity definitions explicitly separated. Pending independent review; no self-approval or unconditional release PASS.
