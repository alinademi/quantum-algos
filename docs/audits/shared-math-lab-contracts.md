# Shared math lab, Guess and readout contract audit (#318)

Audited main: `007e4149c41b8faaad4e959e719446dab032d542`, 2026-12-04. Scope is shared calculator/configuration/renderer behavior, not a new individual lesson audit. AGENTS.md, PRODUCT.md, curriculum, audit standard, earlier batch-01/02 math-lab findings and batch-12 Guess status-region correction were consulted. Prior mathematical PASS and prior native AT evidence are not assumed to cover new shared configurations. Independent observer pre-work challenge: actually execute legal/malformed input fixtures against shared APIs and caller models, verify browser output/reset/recovery and distinguish configuration defects from shipped legal settings.

## Claim/function ledger

File paths below relative to the repository. PASS denotes the stated bounded/shared contract only (not all per-stop math). FALSE denotes independently reproduced malformed author configuration; no current legal reader input is asserted broken.

| API or wiring (pinned location) | Contract, callers and scope | Evidence/disposition |
|---|---|---|
| `src/lib/sims/math-lab.ts:3–8`, InputError, numericInput | Public input failures distinguished from internal RangeError; trim outer whitespace and accept U+2212 minus. Direct helper consumers: vectors, modular-arithmetic, trigonometry, numerical-optimization; further callers through parsers below. | PASS: ' −1 '→'-1'; '1 0' remains invalid, not silently concatenated. |
| math-lab.ts:10–22, parseBoundedDecimal | Exact signed decimal grammar, bounded length, integer low/high, compare scaled integers before binary64 conversion. Actual callers matrix-functions (−10..10, 24 chars), calculus-odes (−100..100, 30 chars). Does not promise exact floating result. | PASS: 10.000000000000000001 and −10.000000000000000001 rejected; 0 stays zero; 0.0000000000000000000001 returns positive 1e−22. Hypothetical length 400 can permit decimal underflow; no current caller permits that domain. |
| math-lab.ts:24–32, parseDecimal | At most four integer digits, six fractional digits; bounds; actual callers spherical-coordinates and su2 with integer bounds up to ±720, radius/axis bounds ≤100. | PASS: −0.000001, .5, 720. accepted; 721, −721, 1e−6, 0.0000001, NaN, 1_0 rejected. Adjacent distinct allowed decimal values differ ≥10⁻⁶, far above binary64 spacing within actual bounds. |
| math-lab.ts:34–50, parseComplexParts | Parses Gaussian-integer coordinates into bigint pair, optional legacy comma pair only when allowPair, bounding digits and magnitude. Actual callers vectors (9 digits, no pair), complex-numbers (12 digits, pair, optional bound), conjugate-transpose (200 digits input, pair, abs≤1000). | PASS: i→(0,1), −i→(0,−1), 3 − 2i→(3,−2), -3,+2→(−3,2), 0→(0,0); 1.5i, i2, 3+-2i, 101 with bound100, 1 2, 1e2 rejected; comma rejected without pair option. Exact bigint, not approximate complex floating parse. |
| math-lab.ts:53–65, MathValues/MathRow/MathControl/MathLab | String control inputs and formatted string rows; calculator owns mathematical domain/formatting, not shared UI. | PASS actual defaults/rows in all 147 callers. Shared shell does not cast numeric values, round, normalize, sample, or infer mathematical units. |
| math-lab.ts:67–82, defaults | Unique alphanumeric/underscore/hyphen keys, nonempty label, string initial, distinct option values with initial in list. Browser obtains same defaults as server. | PASS current configurations. FALSE M1: accepts select option with blank label, creating unlabeled choice. #389. |
| math-lab.ts:84–100, runMathLab | Reject unknown/missing/nonstring input, unlisted values; call lesson; require array of ≥1 labeled string rows. | PASS 327 invalid input substitutions rejected via InputError; 996 listed single-control substitutions succeed, 3 domain-invalid combinations rejected (equal routing endpoints twice, default 90 entered as radians). FALSE M2: sparse row array passes .some despite absent row, then DOM render dereferences undefined. #389. |
| math-lab.ts:102–107, calculationError | Expose author-written InputError with message only; hide internal exception details. | PASS public message returned, Error/RangeError with internal text return generic error. Successful retry independent of prior error. |
| `src/lib/guess.ts:3–14`, makeGuess | Validates question/reason, 2–4 nonempty distinct choices, integer answer within choice index; author must compute answer from sim. Called by every Guess render and sim exports. | PASS 343 actual instances across 340 stops validate; representative computed choices independently checked below. FALSE M3: sparse choices with answer hole accepted, and visually equal trimmed choices accepted. #389. Validator cannot prove a semantic answer is correct. |
| `src/lib/lab-model.ts:1–16`, labModels, validLabModels | Seven named descriptions (exact simulation, ideal probabilities, sampled from ideal model, math calculation, classical demo, resource model, real data); no unsupported or duplicate tags. | PASS 344 actual Lab tags valid, no real-data tag present. FALSE M4 sparse Array(1) passes .every and Set length check so no meaningful badge. #389. |
| `src/components/stop/Lab.astro:3–20` | Validates model, Real data needs HTTPS source, displays label, definition in title and optional limitations/source. | PASS actual tags inspected. HTTPS-prefix check alone is not proof of URL validity, source-body accuracy, or badge honesty; no current Real data caller. The semantic classification of representative calculators follows the actual operations below, not the string validator. |
| `src/components/tools/MathLab.astro:4–41,47–74` | Server initial rows, labeled controls, result and status, client dynamically loads same sim keyed by id; disabled until load, explicit failure status if unavailable. | PASS 147 distinct loader entries exactly match 147 MDX MathLab IDs, no extras/missing. Existing loader regression passes. Six representative real pages successfully hydrate. Missing-module branch inspected, not artificially induced. |
| MathLab.astro:76–119 | textContent assignments prevent HTML interpretation, clear stale results on input/error, calculate and reset through same runMathLab, abort associated listeners on disconnect. | PASS 24 browser visits with observed invalidation, calculation, error, recovery and exact reset on representative controls; no console errors or full-page overflow. M2 is a malformed author-result defect, not typical reader-input error. |
| `src/components/stop/Guess.astro:5–24,27–43` | Form choices and explanation use validated sim export; verdict follows selected index, one status region before timed expansion, answer remains in details without JS. | PASS for 24 scoped browser visits with independently chosen right/wrong choices; rendered explanation matches expected answer. Static form semantics plus scoped browser interaction, not native assistive technology certification. |

### Caller inventory

All 340 current built MDX files have a Guess. Three have two: adiabatic (guess, avoidedGuess), uncomputation (guess, circuitGuess), universal (guess, searchGuess imported from solovay-kitaev). There are 343 Guess instances and 344 Lab tags. Actual 147 MathLab callers grouped by exact current declarations (each group is not a scientific certification of all callers):

- Math calculation (81): adversary-method, bbbv, big-o, binary, blind-qc, bound-entanglement, certification, classical-capacity, code-distance, coherence-resource, commutators, complex-numbers, conjugate-transpose, continued-fractions, css-codes, data-processing, dequantization, derivatives, dirac-notation, discord, discrete-fourier, ea-capacity, eigen, entanglement-measures, entropic-uncertainty, entropy-family, error-suppression, euler-formula, gate-set-tomography, gf2, groups, hermitian-matrices, holevo-bound, inner-product, linear-maps, local-hamiltonian, magic, matrices, matrix-functions, matrix-norms, modular-arithmetic, noise-sources, numerical-optimization, one-shot-entropies, open-systems, outer-product, polynomial-method, positive-matrices, powers-and-logs, private-capacity, probability, process-tomography, projectors, proving-advantage, quantum-capacity, quantum-one-time-pad, quantum-thermo, readout, resource-theories, roots-of-unity, schumacher, shannon-entropy, spectral-theorem, spherical-coordinates, stabilizers, statistics, steering, stochastic-matrices, strong-subadditivity, su2, subsystem-codes, supremacy-arguments, surface-code, svd-polar, tensor-product, trace, trigonometry, unitary-matrices, vector-spaces, vectors, von-neumann-entropy.
- Ideal probabilities (22): bqp-complete, bqp-vs-np, bqp, dqc1, entanglement-distillation, forrelation, hypothesis-testing, model-equivalence, neutral-atoms, nisq, no-fast-forwarding, noise-limits, oracle-separations, photonic, postbqp, qma, random-access-codes, randomized-benchmarking, speedup-needs-structure, t1-t2, threshold, verification.
- Exact simulation (17): error-correction, error-discretization, fault-tolerance, five-qubit-code, lattice-surgery, limits, mitigation-zoo, no-go-theorems, qubit-control, query-model, repetition-code, shor-code, steane-code, syndrome, teleportation, transversal-gates, twirling.
- Classical demo (5): annealing, classical-codes, complexity-basics, crypto-basics, proofs-of-quantumness.
- Resource model (7): connectivity, extended-church-turing, fine-print, ft-algorithm-demos, logical-qubits, physical-vs-logical, speedup-types.
- Ideal probabilities + Resource model (4): advantage, concatenated-codes, grover-symmetric, magic-states.
- Math calculation + Exact simulation (5): calculus-odes, color-codes, error-mitigation, superactivation, zne.
- Resource model + Math calculation (2): mitigation-limits, qldpc.
- Exact simulation + Resource model (1): pec.
- Ideal probabilities + Math calculation (2): self-testing, tsirelson.
- Exact simulation + Ideal probabilities (1): superdense.

## Independent fixtures and observed output

MathLab returns formatting unchanged: the report separates exact arithmetic, numerical approximation and actual shots. No sample count is inferred from a fractional probability.

| Lesson (sim and corresponding MDX) | Independent model, initial Guess and readout | Variation/edge and observed behavior |
|---|---|---|
| binary | 101=5,110=6; xor=011, products=100, parity=1. Guess 011. Exact integer arithmetic, no random draws. | a=111 gives xor=001. 'bad' yields InputError, then valid value and reset restore initial. |
| complex-numbers | (3+4i)(1+i)=−1+7i, modulus 5, hence computed Guess −1+7i. | 3−2i times 1+i equals 5+i; observed "5 + i". 1.5i rejected. |
| matrix-functions | H=X, X²=I, power series yields exp(±itX)=cos(t)I±i sin(t)X; t=1 gives values near .540302306 and .841470985. Guess identity. | Decimal bounds checked before conversion; a positive 1e−22 is not parsed as zero. Approximate matrices state absolute tolerance 1e−8 per entry. |
| calculus-odes | Integrate y'=2t ⇒ y=1+t²; at t=2, y=5 and rate=4, Guess 5. Schrödinger evolution with H=X, \|0⟩ gives (cos t, −i sin t), norm 1; at t≈π/2 rounds near (0,−i). | t=−3 →10, nonnumeric text rejected; lab labels numerical state with ≈ and rounds eight decimal places, not claiming exact numerical zero. |
| photonic | HPH yields cos²(φ/2), sin²(φ/2); survival (1/2)²=1/4. At 90°, port0=port1=1/8, loss=3/4. Guess 1/8. | Phase180 gives exact port0 zero; 90°, 8 half-survival sections gives nonzero 1/512; transmission=0 gives zero arrivals, undefined conditional probability. Fractions, not measured shots. |
| spherical-coordinates | R=1, θ=φ=90° ⇒ (0,1,0). Lab says approximately; Guess "(0,1,0)" in approximate formatting. | Decimal control grammar supports finite bounded real values, not arbitrary exact transcendental evaluation. |
| qubit-control | Constant resonant X drive half flip ⇒ θ=π/2, Bloch (0,−1,0), P1=1/2; Guess 1/2. | Exact simulation of two-level model, numerical readout labels ≈ and explicitly says <1e−12 display zero; not proof of hardware accuracy or exact numerical endpoint. |
| connectivity | 3×4 grid q0→q6 Manhattan distance 3. Two forward SWAPs, two undo, three CNOT per SWAP, so 13 CNOTs. Guess 4 SWAPs. | Same start/end rejected; recovery to q6 gives 13. Resource count under bidirectional CNOT assumption, not wall-clock. |
| annealing | E=2s0s1 gives 2,−2,−2,2. Guess minima 01,10. | J=−2 gives minima 00,11; 10 invalid. Classical enumeration only, not quantum evolution or timing. |
| nisq | (1−.001)^1000≈.3676954248 <1/2, correct Guess. | p=1 exactly zero no-fault chance. With p=.1, m=50000, positive .9^50000 < binary64 representable minimum, shown "Below numerical precision" rather than exact zero. Ideal independent fault events, not output fidelity. |

## Reproduced defects and handoff

All five accepted malformed author inputs are reproducible on Node v24.22.3 (grouped under one shared configuration-validation repair #389). No current caller emitted these configurations.

```js
// node --input-type=module-typescript, from repo root
import { defaults, runMathLab } from './src/lib/sims/math-lab.ts';
import { makeGuess } from './src/lib/guess.ts';
import { validLabModels } from './src/lib/lab-model.ts';
console.log(validLabModels(Array(1))); // true: an empty hole, no badge
console.log(makeGuess({question:'Q?',why:'W',choices:['a',,],answer:1}));
// passes; answer index is a hole
console.log(runMathLab({controls:[],run:()=>Array(1)},{}));
// [ <1 empty item> ]; render has no real row to dereference
console.log(defaults({controls:[{key:'x',label:'X',initial:'a',
  options:[{value:'a',label:''}]}],run:()=>[]})); // {x:'a'}
console.log(makeGuess({question:'Q?',why:'W',choices:['a',' a '],answer:1}));
// passes despite same visible collapsed-whitespace text
```

JavaScript array iteration methods every/some skip holes; a Set over the sparse model array sees an undefined element, has size 1 and still passes. The row-render for-of in MathLab does visit the hole as undefined. These are configuration contract defects, not demonstrated failures of existing reader input. Repair #389 owns rejection and regression tests; this audit makes no implementation changes.

## Exact coverage and reproducibility

Executed on pinned files using Node v24.22.3, all actual MathLab defaults, 1224 emitted rows, all 327 controls with malformed 'not-a-number!?' (InputError), 999 single-control option variations against all other defaults (996 legal, 3 correctly rejected because connectivity endpoints coincide or trigonometry 90° was switched to radians). All 343 actual Guess exports tested using makeGuess, all 344 Lab declarations using validLabModels. This is not exhaustive free-text or all option combinations. Existing focused command:

```sh
node --test src/lib/sims/math-lab.test.ts src/lib/guess.test.ts src/lib/lab-model.test.ts src/lib/math-lab-loader.test.ts
```

12/12 focused tests passed. The independent grammar, small-positive/exact-zero, label/unknown/missing/type, redacted error and retry fixtures passed. To reproduce the count, from repo root:

```js
// node --input-type=module-typescript
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { defaults, runMathLab, InputError } from './src/lib/sims/math-lab.ts';
import { makeGuess } from './src/lib/guess.ts';
import { validLabModels } from './src/lib/lab-model.ts';
let counts={guess:0,models:0,math:0,rows:0,bad:0,valid:0,reject:0};
for(const file of fs.readdirSync('src/content/stops').filter(f=>f.endsWith('.mdx'))) {
  const src=fs.readFileSync('src/content/stops/'+file,'utf8'),id=file.slice(0,-4);
  const mod=await import('./src/lib/sims/'+id+'.ts');
  for(const [,name] of src.matchAll(/<Guess\s+\{\.\.\.(\w+)\}\s*\/>/g)) {
    assert.ok(makeGuess(name==='searchGuess'?(await import('./src/lib/sims/solovay-kitaev.ts')).guess:mod[name]));
    counts.guess++;
  }
  for(const [,str,arr] of src.matchAll(/<Lab\b[^>]*?\bmodel=(?:"([^"]+)"|\{(\[[^\]]+\])\})/g)){
    assert.ok(validLabModels(str??JSON.parse(arr)));counts.models++;
  }
  if(!src.includes('<MathLab ')) continue;
  let lab=mod.mathLab,values=defaults(lab);counts.math++;
  counts.rows+=runMathLab(lab,values).length;
  for(const c of lab.controls){
    assert.throws(()=>runMathLab(lab,{...values,[c.key]:'not-a-number!?'}),InputError);counts.bad++;
    for(const o of c.options??[]) {
      try{runMathLab(lab,{...values,[c.key]:o.value});counts.valid++}
      catch(e){assert.ok(e instanceof InputError);counts.reject++;console.log(id,c.key,o.value)}
    }
  }
}
console.log(counts);
```

### Browser evidence

Actual local static Astro build (not deployed site), Chromium 158.0.8127.0 via Python Playwright. System wrapper was missing its executable and playwright download was blocked; used a temporary scratch npm Chromium package, no repo dependency additions. Python HTTP server on localhost. 24 page visits: binary, complex-numbers, calculus-odes, photonic, connectivity and annealing at each of 320, 390, 768 and 1280 px. All passed.

Procedure per page: wait for Calculate enabled, inspect actual model badge and labeled controls; capture initial result rows; choose independently derived wrong/correct Guess, click verify and inspect verdict; change control, verify stale rows removed and status says Calculate; click Calculate and check exact fixture in table; for text cases enter invalid value, verify result cleared/error message, restore good input and recompute; for routing set same endpoint, verify error then choose valid endpoint; click Reset and compare every initial row. Check document width and collect JS page and console errors. Photonic zero-transmission change checked. All 24 returned expected rows/radio verdicts, no detected page overflow (>1px tolerance) or console/page errors. No claim of source-body, full lesson/level browser sweep, keyboard/focus or WCAG/native AT certification; prior native checks are not repeated by this shared scope.

### Supplemental sampled consumer and display-vs-engine distinction

The sampled lesson measurement is outside the 147 MathLab calculator renderers, but directly uses the shared Guess and Lab contracts. `measurement.mdx:54–57` labels Sampled from ideal model; `src/lib/sims/measurement.ts:12–51,59–115` separates prepared normalized state, Born odds, random draws and counts, and functions for display. `src/components/tools/MeasureAgain.astro:36–62,122–154` labels expected counts separately from actually generated draws/counters. The independent model for b=.5 is p1=.25, p0=.75. The fresh-copy match probability is .25²+.75²=.625; same-copy repeats match by projective collapse. Floating odds checked to absolute tolerance 1e−12. The executed independent RNG fixture [0.1,0.9,0.1] returned [1,0,1] for three fresh draws, with all three RNG calls consumed. Tally of [[1,0,1],[0,0,1]] has first counts 1+1, 2 matches of 4 repeats. b=.01 gives positive odds 0.0001 displayed "under 1%"; b=0 displayed "0%". Guess in state 1 correctly predicts three ones even from fresh copies. The existing measurement tests (22/22 pass) also cover seeded finite sampling and exact versus rounded text.

Independent observer executed a complementary readout check: `src/lib/draw.ts:43–50` pct(0) gives "0%", pct(1e−16) gives "<0.1%"; `src/lib/sims/gate-lab.ts:19–25` displayProbability(1e−16) rounds to zero for the meter and idealProbabilityText gives "≈0%", not an exact zero assertion; `src/lib/quantum.ts:153` sample([1e−16,1−1e−16],1,()=>0) returns [1,0], while sample([0,1],1,()=>0) returns [0,1]. This illustrates rather than recertifies the kernel: raw engine weights, display rounding and actual sampled support are different contracts.

Additional four real-browser visits to measurement at the same four widths with reduced motion: select |1⟩ and fresh copies, Run 10 times, assert 0 first zeros, 10 first ones and 20 of 20 matching repeats; select |+⟩/same-copy, assert cleared previous counters and after 10 new runs assert first counts sum 10 and matches 20 of 20; Clear resets counters. All four passed, no page or console errors/overflow. Total final scoped browser replay 28 page visits; initial 24 calculator cases also verified reveal opens and contains the independently expected answer. No claim about exhaustive sampler/engine correctness or native AT.

Baseline full tests: npm test 3267/3267 passed; Astro build 345 pages; reference checker unit tests 12/12 passed; `python3 scripts/check-ref.py docs/references.md` completed: 908 sources, 1691 lesson links, 0 problems. The optional full open-link/source-body replay (--links) was not executed and no references changed. No type-check command was run; no runtime files changed. These baseline checks do not prove scientific correctness of every calculator.

## Disposition

The shared contract audit is complete with one focused open repair #389 covering M1–M4 and both Guess examples. Actual current menu/representative tests did not establish a reader-facing regression. The report records the findings without modifying implementation; it does not certify all legal text inputs, every lab's mathematical values, sources, model semantics, or release/accessibility gates. The individual lesson audits own those claims. Final independent observer review and verified report diff required before closure.

**Independent observer (2026-12-04):** pre-work challenge and post-work review complete. Independently reran caller census and focused contract/measurement fixtures, validated all caller groups (one missing name corrected), all five malformed configurations and #389 acceptance, read and checked the actual browser scripts/logs and reference results. Supplemental exact-zero versus positive support check executed. Approved scoped audit evidence; no blocking findings in report. Not a release or whole-lesson certification.
