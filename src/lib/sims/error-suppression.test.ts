import test from 'node:test';
import assert from 'node:assert/strict';
import { X, RZ, plus, apply1, probs, inner, rng, type State } from '../quantum.ts';
import { mathLab, guess, overlaps, coherence, noises, pulseCounts, strengths, toneCycles } from './error-suppression.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const shape = (noise: string) => (u: number): number[] =>
  noise === 'static' ? [1] : noise === 'drift' ? [u] : [Math.cos(2 * Math.PI * toneCycles * u), Math.sin(2 * Math.PI * toneCycles * u)];

// Time-domain simulation with quantum.ts gates: the qubit phase kicks RZ and real X pi pulses.
// N is divisible by 2n for every listed n, so pulse times fall on step edges.
const N = 4800;
function simulate(noise: string, n: number, amps: number[]): State {
  let s = plus();
  const g = shape(noise);
  const pulseSteps = new Set<number>();
  for (let j = 1; j <= n; j++) pulseSteps.add(Math.round(N * (j - 0.5) / n));
  for (let k = 0; k < N; k++) {
    if (pulseSteps.has(k)) s = apply1(s, X, 0);
    const u = (k + 0.5) / N;
    const delta = g(u).reduce((t, gi, i) => t + gi * amps[i], 0); // detuning in rad per window
    s = apply1(s, RZ(delta / N), 0);                                // phase accumulated in this step
  }
  return s;
}
const expX = (s: State) => 2 * (s[0].re * s[1].re + s[0].im * s[1].im);
const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

test('time-domain evolution with real X pulses matches the overlap integrals draw by draw', () => {
  const r = rng(7);
  for (const noise of noises) for (const n of pulseCounts) {
    const ov = overlaps(noise, n);
    for (let trial = 0; trial < 2; trial++) {
      const amps = ov.map(() => 1.3 * normal(r));
      const s = simulate(noise, n, amps);
      const phi = ov.reduce((t, o, i) => t + o * amps[i], 0);
      near(expX(s), Math.cos(phi), 2e-5);
      near(probs(s)[0] + probs(s)[1], 1, 1e-9);
    }
  }
});

test('independent fine-grid integration of s(u) g(u) agrees with the exact overlaps', () => {
  const M = 200000;
  for (const noise of noises) for (const n of pulseCounts) {
    const ov = overlaps(noise, n), g = shape(noise);
    const num = g(0).map(() => 0);
    for (let k = 0; k < M; k++) {
      const u = (k + 0.5) / M;
      let flips = 0;
      for (let j = 1; j <= n; j++) if (u > (j - 0.5) / n) flips++;
      const sgn = flips % 2 === 0 ? 1 : -1;
      g(u).forEach((gi, i) => { num[i] += sgn * gi / M; });
    }
    num.forEach((x, i) => near(x, ov[i], 1e-4)); // switching steps make midpoint error O(1/M)
  }
});

test('Gaussian average of cos(phase) equals exp(-Var/2), by numerical quadrature', () => {
  for (const noise of noises) for (const n of pulseCounts) for (const st of strengths) {
    const { sigma, coherence: w } = coherence(noise, n, Number(st));
    // Simpson on z in [-9, 9] with the standard normal density
    const K = 4000, h = 18 / K;
    let sum = 0;
    for (let k = 0; k <= K; k++) {
      const z = -9 + k * h, wgt = k === 0 || k === K ? 1 : k % 2 ? 4 : 2;
      sum += wgt * Math.cos(sigma * z) * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
    }
    near(sum * h / 3, w, 1e-9);
  }
});

test('closed forms from hand integration', () => {
  // static: free overlap 1, one echo cancels it, so does every later n
  near(overlaps('static', 0)[0], 1); for (const n of [1, 2, 3, 4, 8, 16]) near(overlaps('static', n)[0], 0);
  // drift: free 1/2, one echo -1/4, two echoes 0 (hand integration)
  near(overlaps('drift', 0)[0], 1 / 2); near(overlaps('drift', 1)[0], -1 / 4); near(overlaps('drift', 2)[0], 0);
  // tone at 4 cycles: free evolution averages it to zero; 8 pulses give the resonant value 2/pi
  overlaps('tone', 0).forEach(x => near(x, 0));
  near(Math.abs(overlaps('tone', 8)[0]), 2 / Math.PI, 1e-12);
  near(overlaps('tone', 8)[1], 0, 1e-12);
  near(coherence('tone', 8, 2).coherence, Math.exp(-2 * (2 / Math.PI) ** 2), 1e-12);
  near(coherence('static', 0, 2).coherence, Math.exp(-2), 1e-12);
});

test('lab rows and guess: more pulses can hurt, and the answer comes from the lab', () => {
  const r = out({ noise: 'tone', pulses: '8', strength: '2' });
  assert.equal(r['Effect of the pulses'], 'Worse');
  assert.equal(r['Coherence |⟨X⟩|, no pulses'], '1.0000');
  assert.equal(r['Coherence |⟨X⟩|, 8 pulses'], Math.exp(-2 * 4 / Math.PI ** 2).toFixed(4));
  assert.equal(guess.choices[guess.answer], 'Goes down');
  assert.equal(out({ noise: 'static', pulses: '1', strength: '2' })['Effect of the pulses'], 'Better');
  assert.equal(out({ noise: 'tone', pulses: '4', strength: '2' })['Effect of the pulses'], 'No change');
  assert.equal(out({ noise: 'static', pulses: '0', strength: '1' })['Effect of the pulses'], 'No change');
  // tone at 4 cycles with 3 pulses is also worse than free evolution (hand-checked: small but nonzero)
  assert.equal(out({ noise: 'tone', pulses: '3', strength: '2' })['Effect of the pulses'], 'Worse');
});

test('every setting runs, coherence is in (0,1], and any echo train removes static detuning', () => {
  for (const noise of noises) for (const n of pulseCounts) for (const st of strengths) {
    const r = out({ noise, pulses: String(n), strength: st });
    const w = Number(r['Coherence |⟨X⟩|, ' + n + ' pulses']);
    assert.ok(w > 0 && w <= 1);
  }
  // a pi pulse sequence removes static detuning exactly: unit coherence for any n >= 1
  for (const n of pulseCounts.filter(p => p > 0)) near(coherence('static', n, 2).coherence, 1);
});

test('rejects settings outside the listed options', () => {
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'invalid' }), InputError);
});

test('Hahn echo can suppress fast narrowband noise: direct integration at off-resonant tones', () => {
  // A different tone from the lab. Numerical integration is independent of the page's closed forms.
  for (const k of [1, 2, 8, 32]) {
    const omega = 4 * k * Math.PI + 0.2, M = 200000;
    const free = [0, 0], echo = [0, 0];
    for (let j = 0; j < M; j++) {
      const u = (j + 0.5) / M, s = u < 0.5 ? 1 : -1;
      const g = [Math.cos(omega * u), Math.sin(omega * u)];
      g.forEach((v, i) => { free[i] += v / M; echo[i] += s * v / M; });
    }
    const ratio = Math.hypot(...echo) / Math.hypot(...free);
    near(ratio, Math.abs(Math.tan(omega / 4)), 1e-8);
    near(ratio ** 2, 0.0025, 5e-6);
  }
});
