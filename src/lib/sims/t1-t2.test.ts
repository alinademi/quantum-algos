import test from 'node:test';
import assert from 'node:assert/strict';
import { c, add, scale, H, X, Z, RZ, matMul, dagger, type Matrix } from '../quantum.ts';
import { decayModel, mathLab, guess } from './t1-t2.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' != ' + b);
const sum = (a: Matrix, b: Matrix) => a.map((row, i) => row.map((v, j) => add(v, b[i][j])));
const weighted = (rho: Matrix, weight: number) => rho.map(row => row.map(v => scale(v, weight)));
const act = (k: Matrix, rho: Matrix) => matMul(matMul(k, rho), dagger(k));
const zero = [[c(1),c(0)],[c(0),c(0)]];
const one = [[c(0),c(0)],[c(0),c(1)]];

// Independently construct pulse sequences using Kraus operators and phase
// rotations on density matrices, rather than the lab's envelope formula.
function wait(rho: Matrix, t: number, rate: number, delta: number): Matrix {
  const k0 = [[c(1),c(0)],[c(0),c(Math.exp(-t / 2))]];
  const k1 = [[c(0),c(Math.sqrt(-Math.expm1(-t)))],[c(0),c(0)]];
  const dephase = -Math.expm1(-rate * t) / 2;
  const damped = sum(act(k0, rho), act(k1, rho));
  const mixed = sum(weighted(damped, 1 - dephase), weighted(act(Z, damped), dephase));
  return act(RZ(delta * t), mixed);
}

function readZero(t: number, rate: number, delta: number, echo: boolean) {
  let rho = act(H, zero);
  rho = echo ? wait(act(X, wait(rho, t / 2, rate, delta)), t / 2, rate, delta)
    : wait(rho, t, rate, delta);
  const result = act(H, rho);
  near(result[0][0].re + result[1][1].re, 1);
  return result[0][0].re;
}

// Composite Simpson integration over +/- 8 standard deviations, retaining
// the static offset within the two halves of an echo. No closed-form Gaussian
// characteristic function or fitted lifetime expression from production.
function averageZero(t: number, rate: number, sigma: number, echo: boolean) {
  if (sigma === 0) return readZero(t, rate, 0, echo);
  const steps = 256, h = 16 / steps;
  let sum = 0, mass = 0;
  for (let i = 0; i <= steps; i++) {
    const z = -8 + i * h;
    const weight = (i === 0 || i === steps ? 1 : i % 2 === 0 ? 2 : 4)
      * Math.exp(-z * z / 2) * h / (3 * Math.sqrt(2 * Math.PI));
    sum += weight * readZero(t, rate, sigma * z, echo);
    mass += weight;
  }
  near(mass, 1);
  return sum / mass;
}

test('all 72 decay, Ramsey and echo settings checked by independent density-matrix simulation', () => {
  for (const rate of [0, 0.5, 1]) for (const sigma of [0, 0.5, 1, 2]) {
    const timeSettings = [0, 0.25, 0.5, 1, 2, 4];
    for (const t of timeSettings) {
      const r = decayModel(t, rate, sigma);
      const p1 = wait(one, t, rate, 0)[1][1].re;
      const pR = averageZero(t, rate, sigma, false), pE = averageZero(t, rate, sigma, true);
      near(r.excited, p1);
      near(r.ramseyZero, pR); near(r.echoZero, pE);
      near(r.ramseyContrast, 2 * pR - 1); near(r.echoContrast, 2 * pE - 1);
      assert.ok(r.excited >= 0 && r.excited <= 1);
      assert.ok(r.ramseyZero >= 0 && r.ramseyZero <= 1);
      assert.ok(r.echoZero >= 0 && r.echoZero <= 1);
      assert.ok(r.t2star <= r.t2 && r.t2 <= 2);

      const rows = Object.fromEntries(runMathLab(mathLab, {time: String(t), rate: String(rate), sigma: String(sigma)}).map(x => [x.label, x.value]));
      const displayed = (label: string) => {
        assert.match(rows[label], /^≈ /);
        return Number(rows[label].slice(2));
      };
      near(displayed('Ideal chance of 1 after decay'), p1, 1e-9);
      near(displayed('Ramsey contrast'), 2 * pR - 1, 1e-9);
      near(displayed('Echo contrast'), 2 * pE - 1, 1e-9);
      near(displayed('Ideal chance of 0 after Ramsey analysis pulse'), pR, 1e-9);
      near(displayed('Ideal chance of 0 after echo analysis pulse'), pE, 1e-9);
      // Evaluate the independent pulse sequence at the displayed 1/e time.
      near(2 * averageZero(displayed('Ramsey 1/e time (T2*) in units of T1'), rate, sigma, false) - 1, Math.exp(-1), 1e-9);
      near(2 * averageZero(displayed('Echo 1/e time (T2) in units of T1'), rate, sigma, true) - 1, Math.exp(-1), 1e-9);
    }
  }
});

test('zero pure dephasing saturates T2 = 2 T1, static offsets alone shorten Ramsey', () => {
  for (const sigma of [0, 0.5, 1, 2]) {
    const r = decayModel(1, 0, sigma);
    near(r.t2, 2); near(r.echoContrast, Math.exp(-0.5));
    if (sigma === 0) near(r.t2star, r.t2);
    else assert.ok(r.t2star < r.t2);
  }
});

test('guess and malformed reader inputs', () => {
  assert.equal(guess.choices[guess.answer], 'Echo');
  const start = defaults(mathLab);
  const invalidValues: Record<string, string>[] = [{...start, time:'-1'}, {...start, rate:'NaN'}, {...start, sigma:'Infinity'}, {...start, extra:'0'}, {time:'1', rate:'0'}];
  for (const bad of invalidValues)
    assert.throws(() => runMathLab(mathLab, bad), InputError);
  assert.throws(() => mathLab.run({...start, sigma:'-1'}), InputError);
  assert.throws(() => decayModel(-1,0,0), InputError);
  assert.throws(() => decayModel(1,NaN,0), InputError);
  assert.throws(() => decayModel(1,0,Infinity), InputError);
});
