# Industry and business: cross-lesson seams (#327)

Pinned main: `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9` (2026-12-04).
Bare IDs refer to `src/content/stops/<id>.mdx` at this revision.
Curriculum:574 assigns one built stop, advantage, with one required Needs
edge (cross-region). Other industry stops are planned; no audit claim for
them. Owner is the dependent region. Observer pre-work challenge: distinguish
end-to-end resource comparisons from query advantages and measured versus
estimated benchmark results.

| Curriculum and edge | Prerequisite/result → dependent use |
|---|---|
| 574 advantage ← nisq (cross-region) | nisq:24–28,34–44 defines NISQ as a descriptive noisy, not fully fault-tolerant regime; width and reliable depth are different, and independent fault-occurrence probabilities are not fidelity or correct-output probabilities. advantage:3–6,18,24–28,34–36,44–48 distinguishes ideal query reductions, task-specific experimental estimates and useful verified end-to-end improvement; explicitly includes real noise/error handling and separates utility from full fault tolerance. No substitution of physical qubit count or zero-fault probability for speedup, output quality or universal reliability. Consistent. |

## Shared definitions and assumptions

| Convention | Check |
|---|---|
| Resource comparisons | Same input/task/output, access model, bounded-error target and resource; classical-to-quantum cost ratio C_classical/C_quantum (advantage:36). Query savings are not elapsed time. Grover:23–31 and advantage:26,38–44 use a single mark, coherent phase oracle, uniform start, squared success probability sin²((2j+1)θ) and separate verification. Θ denotes asymptotic order, not a time estimate. |
| Basis, signs, units | Computational labels x, column kets, rightmost operator acts first, phase (-1)^f(x) for oracle, diffusion reflection (grover:23–31; advantage:38–41). θ is radians; no wire order or tensor-label conflict. N is candidate count, j query rounds, k classical checks, c cost units per round (not seconds). Noise p and success probabilities are dimensionless; logs for bits base 2, exp natural (nisq:36–42). No new entropy formula. |
| State fidelity vs sample score | distance-measures:38–44 defines squared fidelity; xeb:23–33 defines linear XEB score Dp(z)−1 averaged over samples, not generally state fidelity. advantage:46 defines XEB as correlation with ideal probabilities and explicitly says equal score does not imply closeness of entire distributions; :48 quotes Willow's XEB fidelity terminology. rcs:31–35 uses the same XEB benchmark and distinguishes inferred cost and squared state overlap. No squared-fidelity substitution or unconditional speedup follows. |
| Types of evidence | nisq:42–44, advantage:28,46–48 distinguish fault model / noisy hardware, measured quantum times / estimated classical time under a model, useful physical-observable estimates / advantage claim. Classical benchmark improvements can invalidate a comparison; a preprint is labelled as such. No independent re-certification of historic measurements or the primary papers in this seam audit. |

## Independent checks

1. For m independent Bernoulli gate-fault opportunities of probability p,
   P(no faults)=(1−p)^m. For m=1000,p=.001, this is approximately .367695,
   not a success probability in every circuit. A pair of X faults on the
   same otherwise idle qubit restores its state despite faults. Thus more
   gates/qubits do not determine task accuracy; the advantage lesson
   properly calls for matched output quality rather than using the NISQ toy.
2. For one uniform mark among N=64, k distinct checks verify success with
   probability k/64. k=42 fails the 2/3 target; k=43 passes. Ideal Grover
   rotation θ=arcsin(1/8) gives j=3 success ≈.59138 and j=4 ≈.816377;
   earlier j are below target. At c=20, 4c+1=81 illustrative units, versus
   at most 43 classical units. This is a counterexample to identical
   relative savings of queries and cost, under that model; it is not
   a device timing result.
3. XEB counterexample, D=4, ideal p=(1/2,1/2,0,0). If q=(1,0,0,0)
   then mean XEB=1, just as for q=p, but total variation is 1/2.
   The score cannot certify output closeness. For depolarized pure state
   ρ=f∣ψ⟩⟨ψ∣+(1−f)I/D, squared fidelity is f+(1−f)/D while
   population XEB is f(DΣ p²−1) (derive by expanding the weighted mean).
   Consistent with xeb:31 and advantage:46. The advisory wording in
   #321 is noted: advantage:48 uses "XEB fidelity of 0.1%" to identify
   the device metric, not the state's squared fidelity. Explicit local
   definition and limitation on :46 avoid a conflicting formula; no
   additional repair issue justified by this terminology alone.

## Disposition

1/1 required edge consistent; no new scientific seam defect. The earlier
#321 XEB advisory is resolved as a terminology distinction, not re-opening
a per-stop audit. Focused command:
`node --test src/lib/sims/{crypto-basics,teleportation,superdense,quantum-one-time-pad,blind-qc,grover-symmetric,advantage,nisq}.test.ts`
passed 28/28 (shared with #325). This is a report-only audit; no implementation
changes or fresh build/browser/live-source checks are claimed. Full claim,
source, lab and release validation remain separate obligations.

Independent observer (2026-12-04): independently matched the single required
edge, recalculated Grover and XEB examples, checked cited line ranges and
the XEB distinction, and reran 28/28 focused tests. Approved the report,
not a general scientific or release certification.
