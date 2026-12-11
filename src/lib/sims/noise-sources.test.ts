import test from 'node:test';
import assert from 'node:assert/strict';
import { dephasing, mathLab, guess } from './noise-sources.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent construction: a midpoint-rule double integral of the filter times
// the correlation function, <phi^2> = sigma^2 * int int s(u) s(v) exp(-|u-v|/tau).
function phaseVariance(tau: number, sigma: number, echo: boolean) {
  const n = tau < 0.1 ? 6000 : 1000, h = 1 / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) * h, su = echo && u > 0.5 ? -1 : 1;
    for (let j = 0; j < n; j++) {
      const v = (j + 0.5) * h, sv = echo && v > 0.5 ? -1 : 1;
      sum += su * sv * Math.exp(-Math.abs(u - v) / tau);
    }
  }
  return sigma * sigma * sum * h * h;
}

const rel = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), a + ' vs ' + b);

test('all 20 settings match the numerical double integral', () => {
  for (const tau of [0.01, 0.1, 1, 10, 100]) for (const sigma of [0.5, 1, 2, 10]) {
    const r = dephasing(tau, sigma);
    const vr = phaseVariance(tau, sigma, false), ve = phaseVariance(tau, sigma, true);
    rel(r.ramseyVar, vr, 1e-4); rel(r.echoVar, ve, 1e-4);
    // Coherence is checked in absolute terms: for large variance a relative error of 1e-4 in the
    // variance becomes a larger relative error in exp(-variance/2), but the absolute error stays tiny.
    assert.ok(Math.abs(r.ramsey - Math.exp(-vr / 2)) < 1e-5); assert.ok(Math.abs(r.echo - Math.exp(-ve / 2)) < 1e-5);
    assert.ok(r.ramsey > 0 && r.ramsey <= 1 && r.echo > 0 && r.echo <= 1);
    assert.ok(r.ramseyVar >= 0 && r.echoVar >= 0);
    assert.ok(Math.abs(r.ramseyZero - (1 + r.ramsey) / 2) < 1e-15);
  }
});

test('limits: static noise gives sigma^2 for Ramsey and white noise makes echo equal Ramsey', () => {
  // tau = 100 T is nearly static: Ramsey variance near sigma^2 (relative 1%).
  rel(dephasing(100, 2).ramseyVar, 4, 1e-2);
  // tau = 0.01 T is nearly white: variance near 2 sigma^2 tau, same for both runs.
  rel(dephasing(0.01, 1).ramseyVar, 2 * 0.01, 2e-2);
  rel(dephasing(0.01, 1).ratio, 1, 3e-2);
  assert.ok(dephasing(100, 1).ratio < 0.01);
});

test('page numbers: worked example (tau 10, strength 1) and strong fast noise (tau 0.01, strength 10)', () => {
  // Worked example on the student level, checked against the double integral.
  const vr = phaseVariance(10, 1, false), ve = phaseVariance(10, 1, true);
  assert.equal(vr.toFixed(2), '0.97'); assert.equal(ve.toFixed(3), '0.016');
  assert.equal(Math.exp(-vr / 2).toFixed(2), '0.62'); assert.equal(Math.exp(-ve / 2).toFixed(2), '0.99');
  // Strength 10, tau 0.01: fast noise hurts both runs about equally and a lot (about 0.37 and 0.38).
  const r = dephasing(0.01, 10);
  assert.equal(Math.exp(-phaseVariance(0.01, 10, false) / 2).toFixed(3), '0.372');
  assert.equal(Math.exp(-phaseVariance(0.01, 10, true) / 2).toFixed(3), '0.379');
  assert.equal(r.ramsey.toFixed(3), '0.372'); assert.equal(r.echo.toFixed(3), '0.379');
  // expm1 form is exact for T << tau_c: echo variance at tau 100, strength 1.
  rel(dephasing(100, 1).echoVar, phaseVariance(100, 1, true), 1e-4);
  assert.ok(Math.abs(dephasing(100, 1).echoVar - 0.001660431224) < 1e-12);
});

test('static detuning is cancelled by the echo filter (independent check of the sign pattern)', () => {
  // A constant offset d gives phase d*(T/2) - d*(T/2) = 0 in the echo, d*T in Ramsey.
  const n = 1000; let ramsey = 0, echo = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; ramsey += 1 / n; echo += (u > 0.5 ? -1 : 1) / n; }
  assert.ok(Math.abs(ramsey - 1) < 1e-12 && Math.abs(echo) < 1e-12);
});

test('lab rows match, errors on unlisted input, guess matches the sim', () => {
  const rows = Object.fromEntries(runMathLab(mathLab, defaults(mathLab)).map(x => [x.label, x.value]));
  const r = dephasing(10, 1);
  assert.equal(Number(rows['Echo coherence after T'].slice(2)), Number(r.echo.toPrecision(10)));
  assert.equal(Number(rows['Ramsey coherence after T'].slice(2)), Number(r.ramsey.toPrecision(10)));
  assert.throws(() => dephasing(3, 1), InputError);
  assert.throws(() => runMathLab(mathLab, { tau: '10', sigma: '7' }), InputError);
  // Independent: Ramsey 0.6165 vs echo 0.992 at start, so "raises it a lot".
  assert.equal(guess.choices[guess.answer], 'Raises it a lot');
  assert.ok(phaseVariance(10, 1, true) < phaseVariance(10, 1, false) / 10);
});

// #508. Given the lesson's residual-photon dephasing formula (Krantz Eq. 51),
// when a reader meets it, then nbar, kappa and chi are defined first and the
// formula is stated only for nbar << 1 to first order, which is what the proof
// ledger derives (docs/audits/proofs/batch-19-noise.md); the old undefined,
// unqualified sentence must not return.
test('thermal-photon dephasing formula defines its symbols and its low-occupation scope', async () => {
  const { readFileSync } = await import('node:fs');
  const text = readFileSync(new URL('../../content/stops/noise-sources.mdx', import.meta.url), 'utf8');
  const at = text.indexOf(String.raw`\Gamma_\phi=\eta\,(4\chi^2/\kappa)\,\bar n`);
  assert.ok(at > 0, 'formula present');
  const before = text.slice(Math.max(0, at - 500), at);
  for (const s of [String.raw`$\bar n$ be their mean number`, String.raw`$\kappa$ the resonator energy decay rate`, String.raw`$\chi$ the dispersive shift`, String.raw`$2\chi$ per photon`, String.raw`$\bar n\ll1$`, 'to first order in'])
    assert.ok(before.includes(s), 'missing before formula: ' + s);
  assert.ok(!text.includes(String.raw`Residual resonator photons give $\Gamma_\phi`), 'old unqualified sentence');
});
