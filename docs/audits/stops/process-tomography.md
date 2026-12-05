# process-tomography: independent scientific audit

Audit by GPT, 2026-12-04, [#69](https://github.com/alinademi/quantum-algos/issues/69), [Batch 17 #413](https://github.com/alinademi/quantum-algos/issues/413). Pinned main [fb0c9bf2aad916168dddaa9af3b263e9a7e467cf](https://github.com/alinademi/quantum-algos/commit/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf). Evidence for independent review; no lesson certification or closure.

Scope: Reconstruct a quantum channel from known spanning inputs and informationally complete readout. Required Needs: tomography, channels. All Needs have built lesson files.

Pinned [lesson](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/content/stops/process-tomography.mdx), [simulator](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/process-tomography.ts), [tests](https://github.com/alinademi/quantum-algos/blob/fb0c9bf2aad916168dddaa9af3b263e9a7e467cf/src/lib/sims/process-tomography.test.ts). Shared MathLab, math-lab.ts, Guess.astro and guess.ts inspected. Previous broad HOLD is not a certified pass. Scope at all three levels is checked below; no claim of proving source results merely by reading them.

## Claim ledger

| MDX | Type | Status |
|---|---|---|
| 2–6,16,22,28: spanning inputs and output tomography determine linear channel; one probe not enough | Fixed linear trace-preserving map, known probes/measurements | PROVEN A |
| 22,28: qubit probes span, affine Bloch inversion | Hermiticity preserving TP qubit map | PROVEN A |
| 3,22,28: d^4−d² real parameters, positivity constraints | d→d CPTP Choi | PROVEN B |
| 3,16,22,28: calibration bias and finite shot unphysical inversion | Fixed SPAM / finite statistics | PROVEN C |
| 28,32–35; sim 7–21: bit-flip affine map and readout scaling | Ideal model, no shot or CP fit | PROVEN C: 10 settings, 7 invalid, Guess Unchanged |

## A. Independent reconstruction

ρ_i=(I+r_i·σ)/2. Inputs +Z and −Z give their sum I and difference Z; +X,+Y then recover X,Y. Thus four inputs span real Hermitian space; complex linearity extends to all matrices. Any linear Hermitian-preserving TP map has output tr=1 with affine coordinates r'=t+Mr; measurements X,Y,Z yield its Bloch components. Solve t=(r0'+r1')/2, M_z=(r0'−r1')/2, M_x=r+'−t, M_y=r+i'−t. General d² linearly independent density matrices can be built from computational projectors and pairwise real/imaginative superposition projectors; differences recover off-diagonal Hermitian basis. A single input |0⟩ cannot distinguish I and Z; their action on |+⟩ differs. Chuang–Nielsen [quant-ph/9610001](https://arxiv.org/abs/quant-ph/9610001) Sec III Eq 3.1–3.5 and Poyatos–Cirac–Zoller [quant-ph/9611013](https://arxiv.org/abs/quant-ph/9611013) reconstruction prescription body.

## B. Dimension

J=Σ_ij |i⟩⟨j|⊗E(|i⟩⟨j|); Hermiticity preservation gives J Hermitian on d², hence real dimension d⁴. Partial trace output surjective onto Hermitian d×d (preimage H⊗I/d), so TP constraint tr_out J=I has exactly d² independent real constraints. CP iff J PSD: CP→J=(I⊗E)|Ω⟩⟨Ω|≥0; spectral decomposition of J gives Kraus maps by reshaping its eigenvectors, conversely CP. Positive-definite J of depolarizing map I⊗I/d is interior in affine TP space; positivity imposes inequalities not fewer dimensions there. Thus exact d⁴−d², qubit 12. Unit rank channels are boundary not full dimension.

## C. Model and SPAM

Pauli X conjugates X→X,Y→−Y,Z→−Z, so bit flip mixture M=diag(1,1−2p,1−2p), t=0. Visibility η scales each output readout, giving inferred diag(η,η(1−2p),η(1−2p)), probes (0,0,±η(1−2p)),(η,0,0),(0,η(1−2p),0). p=.25 gives Y,Z half, X unchanged at η=1. For p=.5 erase Y,Z; p=1 flips them. Visibility .8 biases estimates even on identity; finite-shot independent linear expectation estimates are unbiased in ideal calibration but a realization can be unphysical: a single +1 sample for all X,Y,Z on maximally mixed state gives r=(1,1,1) with norm>1. Constrained estimator can introduce statistical bias. Lesson says can bias or make unphysical, not every finite-shot linear estimate biased. The modeled uniform readout noise itself can also be an actual depolarizing channel, hence indistinguishable SPAM in this model. Greenbaum [1509.02921v1](https://arxiv.org/abs/1509.02921v1), Sec 3.2 process tomography and SPAM discussion. No claim hardware data.

Disposition: no confirmed scientific defect in scoped mathematical content, lab and examples; remaining common release/source gates and independent review. No lesson PASS.

## Shared check evidence

[Batch 17 evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-413-batch-17-evidence/docs/audits): independent numeric/menu checker, Chromium/axe runner and result logs, scoped reference GET log. All 3,269 existing tests passed; 345 pages built; typecheck 803 files, zero errors/warnings, 181 hints. Independently 181 menu combinations, 64 invalid inputs rejected and all ten Guess answers passed across the batch; tolerance 5.1e-10 absolute for nine-decimal results and relative 5.1e-10 for nonzero heat. The checker validates numeric rows and stated key outcomes, not every prose string. Real Chromium 158.0.8127.0/axe 4.14.1: eight visits per stop at 320/390/768/1280 px in light/dark, all depths, correct/incorrect Guess, keyboard controls, calculation/reset, target sizes, MathML, no console errors/overflow or automated violations. Color-contrast incomplete requires manual check; native AT not available. Scoped logged-out HTTP GET: 51/52 HTTP 200; IBM CHSH lesson anchor returned HTTP 403 (not proof of universally failed link; #9). Canonical full registry metadata command was invoked but had not completed by handoff; #7 remains. No blanket source-access PASS. Review manual/native gate {at}. Independent pre-work observer challenged scope, proof hypotheses, source bodies, exact menu outputs, attribution, and handoffs; actual reviewer remains required.
