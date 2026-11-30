import test from 'node:test';
import assert from 'node:assert/strict';
import { readout, upperTail, mathLab, guess } from './readout.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, a + ' vs ' + b + ' (tol ' + tol + ')');
const rel = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), a + ' vs ' + b);

// Independent normal CDF: Simpson integral of the density from -14 to x.
function phi(x: number) {
  const lo = -14, n = 200000, h = (x - lo) / n;
  const d = (t: number) => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI);
  let s = d(lo) + d(x);
  for (let i = 1; i < n; i++) s += d(lo + i * h) * (i % 2 ? 4 : 2);
  return s * h / 3;
}

// Seeded generator (mulberry32) and Box-Muller normal draws.
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

test('normal tail matches literature values and a separate numerical integral', () => {
  // Published: Q(1.96) = 0.0249978951..., Q(3) = 0.001349898031..., Q(5) = 2.866515719e-7 (standard tables).
  rel(upperTail(1.96), 0.024997895148, 1e-9);
  rel(upperTail(3), 0.0013498980316301, 1e-10);
  rel(upperTail(5), 2.866515718791939e-7, 1e-9);
  assert.equal(upperTail(0), 0.5);
  for (const x of [-3, -1.5, -0.2, 0.7, 2.2, 2.9, 3.1, 4.5]) near(upperTail(x), 1 - phi(x), 1e-10);
});

// Independent route 1: sample the decay time through its inverse CDF and integrate over the
// probability v instead of over time (different variable, different rule: midpoint).
function p0given1ByProbability(a: number, gap: number) {
  const pDecay = 1 - Math.exp(-a), n = 400000;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = (i + 0.5) / n * pDecay;      // cumulative probability of the decay time
    const u = -Math.log(1 - v) / a;        // decay time over the readout time, in (0, 1)
    sum += upperTail(-gap * (0.5 - u)); // P(N < D (1/2 - u)) = Q(-D (1/2 - u))
  }
  return sum / n * pDecay + (1 - pDecay) * upperTail(gap / 2);
}

test('all 21 settings: error against the probability-space integral', () => {
  for (const d1 of [30, 60, 120]) for (const a of [0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.3]) {
    const r = readout(a, d1);
    near(r.gap, d1 * Math.sqrt(a), 1e-12);
    near(r.p1given0, 1 - phi(r.gap / 2), 1e-10);
    near(r.p0given1, p0given1ByProbability(a, r.gap), 2e-6);
    near(r.fidelity, 1 - r.p1given0 - r.p0given1, 1e-15);
    near(r.averageAssignment, (1 + r.fidelity) / 2, 1e-15);
    near(r.decayError + r.overlapError, 1 - r.fidelity, 1e-12);
    assert.ok(r.decayError >= 0 && r.fidelity <= 1 && r.fidelity > 0);
  }
});

test('seeded simulation of decaying qubits and noisy averages agrees within 4 standard errors', () => {
  const rand = rng(12345), N = 300000;
  for (const [a, d1] of [[0.01, 60], [0.05, 60], [0.02, 30]] as const) {
    const gap = d1 * Math.sqrt(a), r = readout(a, d1);
    let wrong1 = 0, wrong0 = 0;
    for (let i = 0; i < N; i++) {
      const noise = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
      // prepared 0: mean 0, threshold gap/2 (signal in noise widths)
      if (noise() > gap / 2) wrong1++;
      // prepared 1: decays at an exponential time; the average is gap times the fraction of time spent in 1
      const t = -Math.log(1 - rand()) / a;
      const mean = gap * Math.min(t, 1);
      if (mean + noise() < gap / 2) wrong0++;
    }
    const p1 = wrong1 / N, p0 = wrong0 / N;
    near(p1, r.p1given0, 4 * Math.sqrt(r.p1given0 * (1 - r.p1given0) / N) + 1e-6);
    near(p0, r.p0given1, 4 * Math.sqrt(r.p0given1 * (1 - r.p0given1) / N) + 1e-6);
  }
});

test('limits: no noise gives the chance of decaying before half the readout; no decay gives the overlap', () => {
  // As the gap grows, P(0|1) tends to 1 - exp(-a/2): the qubit must survive until the midpoint of the window.
  // The gaps tested here are 12 to 66 noise widths, so compare to that limit within 2%.
  for (const a of [0.01, 0.1, 0.3]) {
    const exact = 1 - Math.exp(-a / 2);
    near(readout(a, 120).p0given1, exact, 0.02 * exact);
  }
  // The extra decay error never exceeds the chance of decaying before the midpoint, and is never negative.
  for (const d1 of [30, 60, 120]) for (const a of [0.002, 0.01, 0.1]) {
    const r = readout(a, d1);
    assert.ok(r.decayError >= 0 && r.decayError <= (1 - Math.exp(-a / 2)) + 1e-12);
  }
});

test('the error rises with time at long times and falls at short times (trade-off)', () => {
  const short = readout(0.002, 60).fidelity, mid = readout(0.01, 60).fidelity, long = readout(0.3, 60).fidelity;
  assert.ok(short < mid && mid > long);
  // For strong signal the fidelity is already limited by decay at 0.01 T1: doubling the time cannot help.
  assert.ok(readout(0.02, 120).fidelity < readout(0.01, 120).fidelity);
});

test('ion photon-counting example in the lesson: Poisson means 20 and 1, call bright at 7 or more', () => {
  // Direct sums of the Poisson probability mass function, built term by term.
  const pmf = (mean: number, k: number) => { let p = Math.exp(-mean); for (let j = 1; j <= k; j++) p *= mean / j; return p; };
  let darkBright = 0, brightDark = 0;
  for (let k = 7; k < 200; k++) darkBright += pmf(1, k);
  for (let k = 0; k <= 6; k++) brightDark += pmf(20, k);
  near(darkBright, 8.3e-5, 5e-7);   // lesson: about 0.008%
  near(brightDark, 2.55e-4, 5e-7);  // lesson: about 0.026%
  assert.ok(darkBright < 1e-4 && brightDark < 3e-4);
  // Harty et al. 2014: combined error 6.8(5)e-4 is about 0.07%, so fidelity 99.93%.
  near(1 - 6.8e-4, 0.99932, 1e-12);
  // Walter et al. 2017: F = 1 - P(e|g) - P(g|e); with F = 98.42% the average assignment fidelity is 99.21%.
  near((1 + 0.9842) / 2, 0.9921, 1e-12);
});

test('lab rows match the sim, errors on unlisted input, guess matches', () => {
  const rows = Object.fromEntries(runMathLab(mathLab, defaults(mathLab)).map(x => [x.label, x.value]));
  const r = readout(0.01, 60);
  assert.equal(rows['Fidelity F = 1 − P(1|0) − P(0|1)'], '≈ ' + Number((100 * r.fidelity).toPrecision(4)) + '%');
  assert.throws(() => readout(0.03, 60), InputError);
  assert.throws(() => runMathLab(mathLab, { time: '0.01', signal: '7' }), InputError);
  // Independent: at 0.01 T1 and 60 the fidelity is 99.23%, at 0.02 T1 it is 99.00%, so the error rises.
  assert.equal(guess.choices[guess.answer], 'It rises, because the qubit has more time to decay');
  assert.ok(readout(0.02, 60).fidelity < readout(0.01, 60).fidelity);
});

test('numbers printed on the page', () => {
  // Rounded page values, checked against the probability-space integral rather than the sim's own rule.
  const page = (a: number, d1: number) => 1 - upperTail(d1 * Math.sqrt(a) / 2) - p0given1ByProbability(a, d1 * Math.sqrt(a));
  near(page(0.01, 60), 0.9923, 5e-5);
  near(page(0.02, 60), 0.9900, 5e-5);
  near(page(0.002, 60), 0.8195, 5e-5);
  near(page(0.3, 60), 0.8607, 5e-5);
  // Student example: gap 6, threshold 3 widths away; decay before the end of 0.01 T1, and before the middle.
  near(upperTail(3), 0.00135, 5e-6);
  near(1 - Math.exp(-0.01), 0.00995, 5e-6);
  near(1 - Math.exp(-0.005), 0.005, 2e-5);
  near(readout(0.01, 60).gap, 6, 1e-12);
  // Walter et al. 2017, Eq. 3 and critical photon number with the printed device numbers (MHz, GHz).
  const g = 208, delta = 1562, alpha = -340;
  near(g * g / delta * alpha / (delta + alpha), -7.7, 0.05);
  near(delta * delta / (4 * g * g), 14.1, 0.05);
  near(2.5 / (delta * delta / (4 * g * g)), 0.177, 0.001);
});
