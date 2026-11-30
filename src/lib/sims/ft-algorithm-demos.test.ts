import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, discards, gateOptions, errorOptions } from './ft-algorithm-demos.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b)), a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));

// Independent construction: dynamic programming over the number of faults, gate by gate (a binomial built by hand).
function faultDistribution(G: number, p: number): number[] {
  let dist = [1];
  for (let g = 0; g < G; g++) {
    const next = new Array(dist.length + 1).fill(0);
    dist.forEach((q, f) => { next[f] += q * (1 - p); next[f + 1] += q * p; });
    dist = next;
  }
  return dist;
}

test('kept fraction equals the probability of zero faults in the gate-by-gate distribution, for every lab setting', () => {
  for (const g of gateOptions) for (const e of errorOptions) {
    const G = Number(g), p = Number(e), dist = faultDistribution(G, p), r = discards(g, e);
    near(r.kept, dist[0], 1e-9);
    near(r.shotsPerKept, 1 / dist[0], 1e-9);
    near(dist.reduce((t, x) => t + x, 0), 1, 1e-9);
    near(dist.reduce((t, x, f) => t + f * x, 0), G * p, 1e-9);
    near(r.expectedFaults, G * p);
  }
});

test('largest number of gates keeping at least 1 run in 10: that G keeps, the next G does not', () => {
  for (const e of errorOptions) {
    const p = Number(e), r = discards('100', e);
    assert.ok(faultDistribution(r.maxGates10, p)[0] >= 0.1 - 1e-12);
    assert.ok(faultDistribution(r.maxGates10 + 1, p)[0] < 0.1);
  }
});

test('printed values, defaults and the guess', () => {
  const o = out(defaults(mathLab));
  assert.equal(o['Expected faults in one run, G × p'], '2.132');
  assert.equal(o['Fraction of runs kept, (1 − p)^G'], '0.1185');
  assert.equal(o['Runs needed for each kept run, (1 − p)^(−G)'], '8.441');
  // by hand: 0.999^2132 = exp(2132 ln 0.999)
  near(Math.exp(2132 * Math.log(0.999)), 0.118473, 1e-5);
  assert.equal(guess.answer, 2);
  assert.throws(() => discards('7', '0.001'), InputError);
  assert.throws(() => discards('100', '0.5'), InputError);
  for (const g of gateOptions) for (const e of errorOptions) assert.ok(!Object.values(out({ gates: g, error: e })).some(v => v.includes('NaN') || v.includes('Infinity')));
});
