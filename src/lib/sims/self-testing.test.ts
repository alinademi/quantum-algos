import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { mathLab, guess, DEVICES, prob, correlator, chshValue, table, maxDifference, aliceAnticommutator, bobAnticommutator, bellResidual, overlapWithPhiPlus, type Bit } from './self-testing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const RAD = Math.PI / 180;
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const num = (s: string) => Number(s.replace('−', '-'));
const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const bits = [0, 1] as const;
const dev = (id: string) => DEVICES.find(d => d.id === id)!;

// Independent amplitude calculation. Dial t: answer 0 is the ket cos t|0> + sin t|1>, answer 1 is -sin t|0> + cos t|1>.
// A device's "dial angle" for Bob may be flipped (answers swapped) by passing flip = true.
const ket = (t: number, a: Bit): [number, number] => (a === 0 ? [Math.cos(t * RAD), Math.sin(t * RAD)] : [-Math.sin(t * RAD), Math.cos(t * RAD)]);
function amp(psi: number[], t1: number, a: Bit, t2: number, b: Bit, flipB: boolean): number {
  const e = ket(t1, a), f = ket(t2, flipB ? ((1 - b) as Bit) : b);
  let z = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) z += e[i] * f[j] * psi[2 * i + j];
  return z * z;
}
const S2 = Math.SQRT1_2;
const XI = Math.atan(Math.sin(60 * RAD)) / RAD;

const cases: { id: string; psi: number[]; alice: number[]; bob: number[]; flip: boolean; S: number }[] = [
  { id: 'textbook', psi: [S2, 0, 0, S2], alice: [0, 45], bob: [22.5, -22.5], flip: false, S: 2 * Math.SQRT2 },
  { id: 'singlet', psi: [0, S2, -S2, 0], alice: [0, 45], bob: [22.5, -22.5], flip: true, S: 2 * Math.SQRT2 },
  { id: 'partial', psi: [Math.cos(30 * RAD), 0, 0, Math.sin(30 * RAD)], alice: [0, 45], bob: [XI / 2, -XI / 2], flip: false, S: 2 * Math.sqrt(1 + Math.sin(60 * RAD) ** 2) },
  { id: 'product', psi: [1, 0, 0, 0], alice: [0, 0], bob: [0, 0], flip: false, S: 2 },
];

test('all 16 probabilities from explicit amplitudes |<e_a f_b|psi>|^2 (independent of the matrix sim)', () => {
  for (const k of cases) {
    const d = dev(k.id);
    for (const x of bits) for (const y of bits) for (const a of bits) for (const b of bits)
      close(prob(d, a, b, x, y), amp(k.psi, k.alice[x], a, k.bob[y], b, k.flip), 1e-12);
  }
});

test('junk device: same 16 probabilities as the textbook device, for several junk states', () => {
  const j = dev('junk'), t = dev('textbook');
  assert.equal(j.junk!.length, 4);
  close(maxDifference(j, t), 0, 1e-12);
  // other normalized junk states on the two extra qubits (product, entangled, complex), against the explicit formula
  const h = 0.5, r3 = 1 / Math.sqrt(3), r2 = Math.SQRT1_2;
  const junks: q.State[] = [
    [q.c(1), q.c(0), q.c(0), q.c(0)],
    [q.c(r2), q.c(0), q.c(0), q.c(r2)],
    [q.c(h), q.c(0, h), q.c(-h), q.c(0, -h)],
    [q.c(r3), q.c(r3), q.c(0, r3), q.c(0)],
  ];
  for (const junk of junks) {
    close(q.norm2(junk), 1, 1e-12);
    const d = { ...j, junk };
    for (const x of bits) for (const y of bits) for (const a of bits) for (const b of bits)
      close(prob(d, a, b, x, y), amp([S2, 0, 0, S2], [0, 45][x], a, [22.5, -22.5][y], b, false), 1e-12);
  }
});

test('singlet device has the same 16 probabilities as the textbook device but a state vector orthogonal to Phi+', () => {
  const s = dev('singlet'), t = dev('textbook');
  close(maxDifference(s, t), 0, 1e-12);
  close(overlapWithPhiPlus(s), 0, 1e-15);
  close(overlapWithPhiPlus(t), 1, 1e-15);
  close(overlapWithPhiPlus(dev('partial')), (1 + Math.sin(60 * RAD)) / 2, 1e-12); // (cos30 + sin30)^2 / 2
  close(overlapWithPhiPlus(dev('product')), 0.5, 1e-15);
});

test('CHSH values: 2 sqrt2 for textbook, singlet, junk; 2 sqrt(1 + sin^2 2 theta) = sqrt7 for 30 degrees; 2 for the product state', () => {
  for (const k of cases) close(chshValue(dev(k.id)), k.S, 1e-9);
  close(chshValue(dev('junk')), 2 * Math.SQRT2, 1e-9);
  close(2 * Math.sqrt(1 + Math.sin(60 * RAD) ** 2), Math.sqrt(7), 1e-12);
  // correlators of the ideal devices: E = cos 2(a - b) (+ for the textbook): +1/sqrt2, +1/sqrt2, +1/sqrt2, -1/sqrt2
  const t = dev('textbook');
  close(correlator(t, 0, 0), S2); close(correlator(t, 0, 1), S2); close(correlator(t, 1, 0), S2); close(correlator(t, 1, 1), -S2);
  // unbiased marginals, so p(ab|xy) = (1 + (-1)^(a xor b) E)/4
  for (const x of bits) for (const y of bits) for (const a of bits) for (const b of bits)
    close(prob(t, a, b, x, y), (1 + (a === b ? 1 : -1) * correlator(t, x, y)) / 4, 1e-12);
});

test('probabilities are non-negative and sum to 1 for each question pair', () => {
  for (const d of DEVICES) for (const x of bits) for (const y of bits) {
    let s = 0; for (const a of bits) for (const b of bits) { const p = prob(d, a, b, x, y); assert.ok(p > -1e-12); s += p; }
    close(s, 1, 1e-12);
  }
  assert.equal(table(dev('textbook')).length, 16);
});

test('no device beats 2 sqrt2, and the partially entangled pair stays below it for any dials (random search)', () => {
  const R = q.rng(9);
  const pair = dev('partial').pair;
  const A = (t: number): q.Matrix => [[q.c(Math.cos(2 * t * RAD)), q.c(Math.sin(2 * t * RAD))], [q.c(Math.sin(2 * t * RAD)), q.c(-Math.cos(2 * t * RAD))]];
  const e = (a: number, b: number) => q.inner(pair, q.matVec(q.kron(A(a), A(b)), pair)).re;
  let best = 0;
  for (let i = 0; i < 40000; i++) {
    const [a0, a1, b0, b1] = [0, 0, 0, 0].map(() => R() * 180);
    best = Math.max(best, Math.abs(e(a0, b0) + e(a0, b1) + e(a1, b0) - e(a1, b1)));
  }
  assert.ok(best <= Math.sqrt(7) + 1e-9);
  assert.ok(best > 2.5); // the search finds violations, close to the maximum sqrt7 = 2.6458
  // other Schmidt angles: closed form 2 sqrt(1 + sin^2 2 theta) < 2 sqrt2 unless theta = 45 degrees
  for (const th of [10, 20, 30, 40, 44]) assert.ok(2 * Math.sqrt(1 + Math.sin(2 * th * RAD) ** 2) < 2 * Math.SQRT2 - 1e-4);
  close(2 * Math.sqrt(1 + Math.sin(90 * RAD) ** 2), 2 * Math.SQRT2, 1e-12);
});

test('at the bound the state is an eigenvector of the CHSH operator and Alice and Bob measurements anticommute on it', () => {
  for (const id of ['textbook', 'singlet', 'junk']) {
    const d = dev(id);
    close(bellResidual(d), 0, 1e-12);
    close(aliceAnticommutator(d), 0, 1e-12);
    close(bobAnticommutator(d), 0, 1e-12);
  }
  // away from the bound at least one of these is not zero
  for (const id of ['partial', 'product']) {
    const d = dev(id);
    assert.ok(bellResidual(d) > 1e-3);
    assert.ok(aliceAnticommutator(d) + bobAnticommutator(d) > 1e-3);
  }
  // by hand: ZX + XZ = 0 but Z Z + Z Z = 2I, so Alice's commutation pair Z, Z has norm 2
  close(aliceAnticommutator(dev('product')), 2, 1e-12);
  close(bobAnticommutator(dev('product')), 2, 1e-12);
  // Bob's partial dials are not orthogonal: B0 B1 + B1 B0 = 2 cos(2 xi) I with xi = atan(sin 60)
  close(bobAnticommutator(dev('partial')), Math.abs(2 * Math.cos(2 * XI * RAD)), 1e-9);
});

test('the lab rows agree with the sim for every device', () => {
  for (const d of DEVICES) {
    const r = out({ device: d.id });
    close(num(r['CHSH value S']), chshValue(d), 1e-9);
    assert.equal(r['Qubits in the device'], d.junk ? '4' : '2');
    const same = r['Same 16 probabilities as the textbook device?'].startsWith('yes');
    assert.equal(same, ['textbook', 'singlet', 'junk'].includes(d.id));
  }
  const textbook = out({ device: 'textbook' });
  assert.ok(textbook['What the CHSH value says'].startsWith('S = 2√2'));
  assert.ok(out({ device: 'product' })['What the CHSH value says'].startsWith('S is at most 2'));
  assert.ok(out({ device: 'partial' })['What the CHSH value says'].startsWith('S is above 2 but below'));
});

test('exact self-testing verdict distinguishes theorem assumptions from finite-data estimation in all five devices', () => {
  for (const d of DEVICES) {
    const verdict = out({ device: d.id })['What the CHSH value says'];
    if (['textbook', 'singlet', 'junk'].includes(d.id)) {
      assert.match(verdict, /exact CHSH self-test applies to these true probabilities/);
      assert.match(verdict, /quantum tensor-product realization, separate devices that cannot communicate, and free inputs/);
      assert.match(verdict, /No i\.i\.d\. rounds are required for the exact theorem; they can help estimate a fixed distribution from finite data/);
      assert.match(verdict, /anticommuting measurement actions on the state/);
    } else {
      assert.doesNotMatch(verdict, /exact CHSH self-test applies|i\.i\.d\./);
      assert.match(verdict, d.id === 'partial' ? /self-test does not apply/ : /score alone cannot certify entanglement/);
    }
  }
});

test('partial-pair verdict says the score alone does not identify the state, without claiming other devices match its table', () => {
  // Given the cos 30°|00⟩ + sin 30°|11⟩ device, whose full table self-tests that state (tilted CHSH, #499 ledger §4–§5)
  // When the lab runs, Then the verdict limits only what the CHSH value alone shows.
  const verdict = out({ device: 'partial' })['What the CHSH value says'];
  assert.equal(verdict, 'S is above 2 but below 2√2: the exact maximal-score self-test does not apply. The CHSH value alone does not identify the state; the full table of probabilities can carry more information.');
  assert.doesNotMatch(verdict, /other devices might give them/);
});

test('guess: the answer is "up to local isometries"', () => {
  assert.equal(guess.choices[guess.answer], 'One maximally entangled qubit pair, but only up to local isometries (relabelled answers, rotations, unused extras)');
});

test('rejects settings outside the listed options', () => {
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'invalid' }), InputError);
});

test('SOS identity 2 sqrt2 I - B = (P0^2 + P1^2)/sqrt2 for random commuting qubit observables; P0, P1 kill the state at the bound', () => {
  const R = q.rng(13);
  const pauli = (): q.Matrix => {
    const n = [R() - 0.5, R() - 0.5, R() - 0.5], len = Math.hypot(...n), [x, y, z] = n.map(t => t / len);
    return [[q.c(z), q.c(x, -y)], [q.c(x, y), q.c(-z)]];
  };
  const comb = (p: number, A: q.Matrix, r: number, B: q.Matrix): q.Matrix => A.map((row, i) => row.map((v, j) => q.add(q.scale(v, p), q.scale(B[i][j], r))));
  const I2: q.Matrix = [[q.c(1), q.c(0)], [q.c(0), q.c(1)]];
  for (let t = 0; t < 30; t++) {
    const [a0, a1, b0, b1] = [pauli(), pauli(), pauli(), pauli()];
    const B = comb(1, q.kron(a0, comb(1, b0, 1, b1)), 1, q.kron(a1, comb(1, b0, -1, b1)));
    const P0 = comb(1, q.kron(a0, I2), -Math.SQRT1_2, q.kron(I2, comb(1, b0, 1, b1)));
    const P1 = comb(1, q.kron(a1, I2), -Math.SQRT1_2, q.kron(I2, comb(1, b0, -1, b1)));
    const rhs = comb(1 / Math.SQRT2, q.matMul(P0, P0), 1 / Math.SQRT2, q.matMul(P1, P1));
    const lhs = comb(2 * Math.SQRT2, q.kron(I2, I2), -1, B);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { close(lhs[i][j].re, rhs[i][j].re, 1e-12); close(lhs[i][j].im, rhs[i][j].im, 1e-12); }
  }
  // textbook device: P0 psi = P1 psi = 0
  const d = dev('textbook'), [a0, a1] = d.alice, [b0, b1] = d.bob;
  const psi = d.pair;
  const P0 = comb(1, q.kron(a0, I2), -Math.SQRT1_2, q.kron(I2, comb(1, b0, 1, b1)));
  const P1 = comb(1, q.kron(a1, I2), -Math.SQRT1_2, q.kron(I2, comb(1, b0, -1, b1)));
  close(Math.sqrt(q.norm2(q.matVec(P0, psi))), 0, 1e-12);
  close(Math.sqrt(q.norm2(q.matVec(P1, psi))), 0, 1e-12);
});
