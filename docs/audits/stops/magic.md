# magic: independent scientific audit

Audit by GPT, 2026-12-04, [#68](https://github.com/alinademi/quantum-algos/issues/68), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Efficient stabilizer computation, magic states supply missing non-Clifford resource. Required Needs: resource-theories, universal. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/magic.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/magic.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/magic.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: stabilizer free states/ops, efficient classical simulation | Efficiently specified stabilizer inputs, sampled outcomes, polynomial gates/qubits | PROVEN tableau outline A; full theorem/complexity gate [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 22,28: pure T injection and universality, consumption per successful injection | Ideal stabilizer circuit + pure resource | PROVEN injection A; full dense universality [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 22,28: single-qubit octahedron and noisy T threshold | Bloch radius r∈[0,1] | PROVEN B |
| 28: H-type vs T-type names, distillation thresholds, finite-copy limits, odd-d bound magic | BBK protocols, Wigner-positive mixed states | SOURCE-VERIFIED Bravyi–Kitaev Sec VII, Campbell–Browne and Veitch body; independent theorem gate [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 28: historical classical cost 2^(.47t), 2^(.228t), relative error/output L1 | Explicit Clifford+T on \|0^n⟩, computational output, polynomial precision factors | SOURCE-VERIFIED Bravyi–Gosset Eqs 2–4; full independent runtime proof [#497](https://github.com/alinademi/quantum-algos/issues/497) |
| 32–35/sim: not general magic monotone or hardness test | 6 finite settings | PROVEN B; 4 rejected invalids, Guess No |

## A. Stabilizer and injection

A stabilizer state is specified by n independent commuting signed Pauli generators. Clifford conjugation of each generator updates a 2n-bit symplectic vector and phase in polynomial time. Pauli measurement either commutes with all and is determined by stabilizer membership (linear solve), or anticommutes with one: probabilities half by that generator reversing sign; replace one anticommuting generator with outcome sign, multiply others by old pivot to commute. Follow feedback, sample initial efficiently specified mixtures and discard (can retain tracked ignored qubits); no need enumerate 2^n amplitudes. Aaronson–Gottesman [quant-ph/0406196](https://arxiv.org/abs/quant-ph/0406196), tableau sections. Full bit-complexity/mixture qualifications and universal generating set proof follow-up [#497](https://github.com/alinademi/quantum-algos/issues/497). Inject |T⟩ via CNOT data control ancilla target, measure ancilla Z. Input α|0⟩+β|1⟩ gives unnormalized data (α,ωβ)/√2 for 0 and (ωα,β)/√2 for 1, ω=e^(iπ/4). Second is ω T†|ψ⟩/√2 and S correction gives ωT|ψ⟩/√2; probabilities 1/2. Consumes one resource per ideal injection; not all implementations or arbitrary noisy magic.

## B. Hull proof

Pure one-qubit stabilizers ±x,±y,±z. Any convex combination satisfies |x|+|y|+|z|≤1 by triangle inequality. Conversely weights |r_i| on signed axis vertices and remaining weight on origin (average opposite vertices) realize any vector in this octahedron. |T⟩ has x=2Re(ω/2)=1/√2, y=2Im(ω/2)=1/√2,z=0; mixture with I/2 scales vector r. Thus sum √2r and outside exactly r>1/√2. .5 inside, 1 outside, boundary included. All rows matched independently using Pauli expectation and triangle inequality; fixed menu no exact threshold input.

## C. Sources and limits

Veitch et al. [1307.7171v1](https://arxiv.org/abs/1307.7171v1) stabilizer resource definitions; Bravyi–Kitaev [quant-ph/0403025](https://arxiv.org/abs/quant-ph/0403025) H/T directions and Sec VII discussion; Campbell–Browne [0908.0836](https://arxiv.org/abs/0908.0836) finite-copy distillation limits (not a proof of qubit bound magic under unlimited copies); Veitch et al. [1201.1256](https://arxiv.org/abs/1201.1256) Wigner simulation class. Bravyi–Gosset [1601.07601](https://arxiv.org/abs/1601.07601), Eqs (2)–(4) and appendix: estimating output probability multiplicatively and L1-approximate sampling are different problems, β=(log₂7)/6≈.4679 and γ≤−2log₂cos(π/8)≈.2284. Historical upper bounds not classical lower bounds. No independent full construction of decomposition, stochastic estimator, distillation and odd-dimensional bound theorem in this audit; [#497](https://github.com/alinademi/quantum-algos/issues/497). Mathematical claims on threshold not inferred from simulator.

Disposition: hull and injection verified; larger theorem proofs remain [#497](https://github.com/alinademi/quantum-algos/issues/497). No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
