import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { mathLab, guess, prBox, prValue, prCorrelator, prAliceMarginal, chsh } from './tsirelson.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const RAD = Math.PI / 180;
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const num = (s: string) => Number(s.replace('−', '-'));
const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const bits = [0, 1] as const;
function all(): Record<string, string>[] {
  let cases: Record<string, string>[] = [{}];
  for (const c of mathLab.controls) cases = cases.flatMap(v => c.options!.map(o => ({ ...v, [c.key]: o.value })));
  return cases;
}
const vOf = (s: string) => (s === 'invsqrt2' ? Math.SQRT1_2 : Number(s));
// Independent closed form: <Phi+| A(a) (x) A(b) |Phi+> = cos 2(a - b) (Bell test lesson), white noise scales it by v.
const E = (a: number, b: number, v: number) => v * Math.cos(2 * (a - b) * RAD);

test('CHSH value from the closed form E = v cos 2(a - b), with Bob dials delta/2 and delta/2 - 45', () => {
  for (const v of all()) {
    const d = +v.delta, w = vOf(v.v), r = out(v);
    const b0 = d / 2, b1 = d / 2 - 45;
    const S = E(0, b0, w) + E(0, b1, w) + E(d, b0, w) - E(d, b1, w);
    close(num(r['CHSH value S for this pair (spin axes)']), S);
    close(num(r['Chance to win the CHSH game, 1/2 + S/8']), 0.5 + S / 8);
    // closed form for the best state: 2 sqrt(1 + sin 2 delta), reached by the ideal pair
    close(num(r['Largest S any state can give with these four dials (largest eigenvalue of the CHSH operator)']), 2 * Math.sqrt(1 + Math.sin(2 * d * RAD)));
    close(S, w * 2 * Math.sqrt(1 + Math.sin(2 * d * RAD)));
    assert.equal(r['Above the local bound 2?'], S > 2 + 1e-9 ? 'yes' : 'no');
  }
});

test('commutator sizes: 2 |sin| of the Bloch angle between the two axes; the 4 + product identity gives the best S', () => {
  for (const v of all()) {
    const d = +v.delta, r = out(v);
    close(num(r["Size of Alice's commutator ‖[A0, A1]‖"]), 2 * Math.abs(Math.sin(2 * d * RAD)));
    close(num(r["Size of Bob's commutator ‖[B0, B1]‖"]), 2); // Bob's axes are 90 degrees apart on the Bloch sphere
    close(num(r['Square root of 4 + ‖[A0, A1]‖ × ‖[B0, B1]‖']), num(r['Largest S any state can give with these four dials (largest eigenvalue of the CHSH operator)']));
  }
});

test('Tsirelson: no state and no dials beat 2 sqrt2 (random pure states, random complex observables)', () => {
  const R = q.rng(7);
  const pauli = (n: number[]): q.Matrix => {
    const len = Math.hypot(...n), [x, y, z] = n.map(t => t / len);
    return [[q.c(z), q.c(x, -y)], [q.c(x, y), q.c(-z)]];
  };
  const rv = () => [R() - 0.5, R() - 0.5, R() - 0.5];
  let top = 0;
  for (let i = 0; i < 3000; i++) {
    const psi = q.normalize(Array.from({ length: 4 }, () => q.c(R() - 0.5, R() - 0.5)));
    const [a0, a1, b0, b1] = [rv(), rv(), rv(), rv()].map(pauli);
    const op = (A: q.Matrix, B: q.Matrix) => q.kron(A, B);
    const e = (A: q.Matrix, B: q.Matrix) => q.inner(psi, q.matVec(op(A, B), psi)).re;
    const S = e(a0, b0) + e(a0, b1) + e(a1, b0) - e(a1, b1);
    top = Math.max(top, Math.abs(S));
    assert.ok(Math.abs(S) <= 2 * Math.SQRT2 + 1e-9);
  }
  assert.ok(top > 2); // random settings do reach beyond the local bound
});

test('operator identity: (A0 (x) (B0 + B1) + A1 (x) (B0 - B1))^2 = 4 I - [A0, A1] (x) [B0, B1]', () => {
  const R = q.rng(3);
  const pauli = (n: number[]): q.Matrix => {
    const len = Math.hypot(...n), [x, y, z] = n.map(t => t / len);
    return [[q.c(z), q.c(x, -y)], [q.c(x, y), q.c(-z)]];
  };
  for (let i = 0; i < 50; i++) {
    const [a0, a1, b0, b1] = Array.from({ length: 4 }, () => pauli([R() - 0.5, R() - 0.5, R() - 0.5]));
    const plus = (A: q.Matrix, B: q.Matrix, s: number) => A.map((r, i) => r.map((x, j) => q.add(x, q.scale(B[i][j], s))));
    const B = plus(q.kron(a0, plus(b0, b1, 1)), q.kron(a1, plus(b0, b1, -1)), 1);
    const sq = q.matMul(B, B);
    const comm = (P: q.Matrix, Q: q.Matrix) => plus(q.matMul(P, Q), q.matMul(Q, P), -1);
    const rhs = q.kron(comm(a0, a1), comm(b0, b1));
    for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
      const want = q.sub(q.c(r === s ? 4 : 0), rhs[r][s]);
      close(sq[r][s].re, want.re, 1e-12); close(sq[r][s].im, want.im, 1e-12);
    }
  }
});

test('Bob best dials: a grid search over all Bob dials never beats the sim', () => {
  const psi = q.cnot(q.apply1(q.basis(2, 0), q.H, 0, 2), 0, 1, 2);
  // brute force, with E = cos 2(a - b) checked against the matrices first
  const A = (t: number): q.Matrix => [[q.c(Math.cos(2 * t * RAD)), q.c(Math.sin(2 * t * RAD))], [q.c(Math.sin(2 * t * RAD)), q.c(-Math.cos(2 * t * RAD))]];
  const e = (a: number, b: number) => q.inner(psi, q.matVec(q.kron(A(a), A(b)), psi)).re;
  close(e(10, 55), Math.cos(2 * 45 * RAD), 1e-12);
  for (const d of [0, 15, 30, 45, 60, 75, 90]) {
    let best = -Infinity;
    for (let b0 = -90; b0 < 90; b0 += 0.5) for (let b1 = -90; b1 < 90; b1 += 0.5)
      best = Math.max(best, e(0, b0) + e(0, b1) + e(d, b0) - e(d, b1));
    const sim = chsh({ delta: d, v: 1 }).S;
    assert.ok(sim >= best - 1e-9, d + ': ' + sim + ' < ' + best);
    close(sim, best, 1e-9); // and the sim is the best, since the grid contains its dials
  }
});

test('local bound: all 16 deterministic plans give |S| <= 2', () => {
  let top = 0;
  for (let m = 0; m < 16; m++) {
    const [a0, a1, b0, b1] = [0, 1, 2, 3].map(i => (m >> i & 1 ? -1 : 1));
    top = Math.max(top, Math.abs(a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1));
  }
  assert.equal(top, 2);
});

test('PR box: normalized, no signaling, CHSH value 4 (the largest any four correlators in [-1, 1] can give)', () => {
  for (const x of bits) for (const y of bits) {
    const total = bits.reduce<number>((t, a) => t + bits.reduce<number>((u, b) => u + prBox(a, b, x, y), 0), 0);
    assert.equal(total, 1);
    // each side's answer is a fair coin, whatever the other side is asked
    for (const a of bits) assert.equal(bits.reduce<number>((t, b) => t + prBox(a, b, x, y), 0), 0.5);
    for (const b of bits) assert.equal(bits.reduce<number>((t, a) => t + prBox(a, b, x, y), 0), 0.5);
    assert.equal(prAliceMarginal(x, y), 0.5);
    // it wins every CHSH round: a XOR b = x AND y whenever its probability is positive
    for (const a of bits) for (const b of bits) if (prBox(a, b, x, y) > 0) assert.equal(a ^ b, x & y);
  }
  assert.deepEqual([prCorrelator(0, 0), prCorrelator(0, 1), prCorrelator(1, 0), prCorrelator(1, 1)], [1, 1, 1, -1]);
  assert.equal(prValue(), 4);
  assert.ok(prValue() > 2 * Math.SQRT2);
  const r = out(defaults(mathLab));
  assert.equal(num(r['PR box (not a quantum state): CHSH value S']), 4);
  assert.equal(r['PR box: chance Alice answers 0, for each question pair (x, y) = 00, 01, 10, 11'], '0.5, 0.5, 0.5, 0.5');
});

test('Tsirelson bound row and key values', () => {
  const r = out({ delta: '45', v: '1' });
  close(num(r['CHSH value S for this pair (spin axes)']), 2 * Math.SQRT2);
  close(num(r['Chance to win the CHSH game, 1/2 + S/8']), (2 + Math.SQRT2) / 4);
  close(num(r['Tsirelson bound 2√2']), 2.828427125);
  // noise: S = 2 sqrt2 v is above 2 exactly when v > 1/sqrt2
  assert.equal(out({ delta: '45', v: 'invsqrt2' })['Above the local bound 2?'], 'no');
  assert.equal(out({ delta: '45', v: '0.8' })['Above the local bound 2?'], 'yes');
  assert.equal(out({ delta: '45', v: '0.5' })['Above the local bound 2?'], 'no');
});

test('guess: the second dial that gives the largest S is 45 degrees', () => {
  assert.equal(guess.choices[guess.answer], '45°');
  // independent: scan the closed form 2 sqrt(1 + sin 2 delta) over the three offered angles
  const best = [0, 45, 90].map(d => 2 * Math.sqrt(1 + Math.sin(2 * d * RAD)));
  assert.equal(best.indexOf(Math.max(...best)), guess.answer);
});

test('rejects settings outside the listed options', () => {
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'invalid' }), InputError);
});
