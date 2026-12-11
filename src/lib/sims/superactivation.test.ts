import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, krausNH, krausErasure, krausJoint, completeness, through, coherentInfo, mixed, inputAC, privateInfo, choiPartialTranspose, choiPartialTransposeMin, joint, Q_PARAM } from './superactivation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { eigenvalues } from './separability.ts';
import { c, kron, add, mul, conj, rng, type Matrix } from '../quantum.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const h2 = (x: number) => -x * Math.log2(x) - (1 - x) * Math.log2(1 - x);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map((r) => [r.label, r.value]));
const R2 = Math.SQRT2;

function randomState(rand: () => number, d: number, rank: number): Matrix {
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  let rho: Matrix = Array.from({ length: d }, () => Array.from({ length: d }, () => c(0)));
  for (let k = 0; k < rank; k++) {
    const v = Array.from({ length: d }, () => c(gauss(), gauss()));
    rho = rho.map((r, i) => r.map((z, j) => add(z, mul(v[i], conj(v[j])))));
  }
  const tr = rho.reduce((t, r, i) => t + r[i].re, 0);
  return rho.map((r) => r.map((z) => c(z.re / tr, z.im / tr)));
}

test('q = √2/(1+√2) equals 2 − √2, and both channels are trace preserving', () => {
  close(Q_PARAM, 2 - R2);
  for (const ks of [krausNH(), krausNH(true), krausErasure()]) {
    completeness(ks).forEach((r, i) => r.forEach((x, j) => { close(x.re, i === j ? 1 : 0); close(x.im, 0); }));
  }
  assert.equal(krausNH().length, 6);
  assert.equal(krausJoint().length, 30);
  const joint30 = completeness(krausJoint());
  joint30.forEach((r, i) => r.forEach((x, j) => { close(x.re, i === j ? 1 : 0, 1e-9); close(x.im, 0, 1e-9); }));
});

test('Choi state of N_H is PPT: partial transpose spectrum is 0 (x10), (2−√2)/4 (x4), (√2−1)/2 (x2), found separately with numpy', () => {
  const spec = eigenvalues(choiPartialTranspose());
  const want = [...Array(10).fill(0), ...Array(4).fill((2 - R2) / 4), ...Array(2).fill((R2 - 1) / 2)];
  spec.forEach((x, i) => close(x, want[i], 1e-9));
  assert.ok(choiPartialTransposeMin() >= -1e-12);
  close(spec.reduce((a, b) => a + b, 0), 1);
});

test('the printed sign of M1 is not PPT: smallest eigenvalue −(2−√2)/8, and the environment learns the key bit', () => {
  close(choiPartialTransposeMin(krausNH(true)), -(2 - R2) / 8);
  assert.ok(privateInfo(krausNH(true)).ixe > 0.1);
});

test('key-bit ensemble: I(X;B) = 1 − h2(q) = 0.02134, I(X;E) = 0, so the difference is above 0.02', () => {
  const { ixb, ixe } = privateInfo();
  close(ixb, 1 - h2(2 - R2));
  close(ixb, 0.0213399, 1e-6);
  close(ixe, 0, 1e-9);
  assert.ok(ixb - ixe > 0.02);
});

test('joint coherent information equals half the private information (Smith and Yard Eq. 4) and is above 0.01', () => {
  const j = joint('both');
  const { ixb, ixe } = privateInfo();
  close(j.ic, (ixb - ixe) / 2, 1e-9);
  close(j.ic, (1 - h2(2 - R2)) / 2, 1e-9);
  close(j.ic, 0.0106699578, 1e-9);          // numpy cross-check of the 30-Kraus calculation
  assert.ok(j.ic > 0.01);
  assert.ok(j.sOut > 0 && j.sEnv > 0);
});

test('the special input is a state with trace 1 and rank 2, equal to the explicit tensor product of the pieces', () => {
  const rho = inputAC();
  close(rho.reduce((t, r, i) => t + r[i].re, 0), 1);
  // Build it independently in the order A1 C1 A2 C2, then reorder to A1 A2 C1 C2.
  const k = (x: number[]) => x.map((v) => c(v));
  const phi = k([Math.SQRT1_2, 0, 0, Math.SQRT1_2]);
  const phiProj: Matrix = phi.map((a) => phi.map((b) => mul(a, conj(b))));
  // |00><00| on A1 C1 as 4x4, |11><11| likewise
  const pc = (x: number): Matrix => Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => c(i === 3 * x && j === 3 * x ? 1 : 0)));
  const half = [0, 1].map((x) => kron(pc(x), phiProj));            // axes: A1 C1 A2 C2
  const sum = half[0].map((r, i) => r.map((z, j) => c(0.5 * (z.re + half[1][i][j].re), 0)));
  const perm = (i: number) => { const a1 = (i >> 3) & 1, c1 = (i >> 2) & 1, a2 = (i >> 1) & 1, c2 = i & 1; return (a1 << 3) | (a2 << 2) | (c1 << 1) | c2; };  // to A1 A2 C1 C2
  const inv = Array.from({ length: 16 }, (_, i) => perm(i));
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) close(rho[inv[i]][inv[j]].re, sum[i][j].re);
});

test('N_H alone: coherent information is at most 0 for many inputs (Q^(1) = 0), and −0.5644 at I/4', () => {
  const rand = rng(5);
  for (let t = 0; t < 150; t++) {
    const r = coherentInfo(krausNH(), randomState(rand, 4, 1 + (t % 4)));
    assert.ok(r.ic <= 1e-9, 'I_c ' + r.ic);
  }
  close(joint('nh').ic, -0.5644465219770645, 1e-9);     // numpy
  close(joint('nh').sOut, 2);
});

test('A_e alone: output and environment have equal entropy for every input, so coherent information is 0', () => {
  const rand = rng(9);
  for (let t = 0; t < 40; t++) {
    const r = coherentInfo(krausErasure(), randomState(rand, 4, 1 + (t % 4)));
    close(r.sOut, r.sEnv, 1e-9);
  }
  close(joint('ae').ic, 0);
});

test('through(): output has trace 1 and the environment state has trace 1', () => {
  const rand = rng(2);
  for (const ks of [krausNH(), krausErasure()]) {
    const { out, env } = through(ks, randomState(rand, 4, 2));
    close(out.reduce((t, r, i) => t + r[i].re, 0), 1);
    close(env.reduce((t, r, i) => t + r[i].re, 0), 1);
  }
});

test('lab: three settings; only the joint channel is above 0; the identity row matches; guess is the small positive rate', () => {
  const nh = out({ use: 'nh' }), ae = out({ use: 'ae' }), both = out({ use: 'both' });
  const key = 'Coherent information S(output) − S(environment), one use (bits)';
  close(+nh[key], -0.564446522, 1e-9);
  close(+ae[key], 0);
  close(+both[key], 0.010669958, 1e-9);
  for (const r of [nh, ae, both]) {
    close(+r['Half of that, the joint coherent information by the theorem of Smith and Yard (bits)'], +both[key], 1e-8);
    close(+r['N_H Choi state: smallest eigenvalue of the partial transpose'], 0);
    close(+r['N_H key-bit ensemble: I(X;E) (bits)'], 0);
  }
  assert.match(both['Reading'], /Above 0/);
  assert.doesNotMatch(nh['Reading'], /Above 0/);
  assert.equal(guess.choices[guess.answer], 'A small positive rate');
  assert.equal(guess.choices[0], 'Nothing: zero plus zero is zero, as for independent classical stochastic channels');
});

test('rejects settings outside the listed options', () => {
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'invalid' }), InputError);
});

// Given equiprobable orthogonal A states and a 50% erasure helper,
// When the purification label on C is shared rather than orthogonal,
// Then the coherent information is 1 rather than the cq expression 1/2.
// Separate labels restore the identity.
test('erasure identity needs orthogonal purification supports, even for the identity channel', () => {
  const id = [[c(1), c(0)], [c(0), c(1)]];
  const s = Math.SQRT1_2;
  // Independent 2-level erasure map to |0>, |1>, |erased>.
  const erasure = [
    [[s, 0], [0, s], [0, 0]],
    [[0, 0], [0, 0], [s, 0]],
    [[0, 0], [0, 0], [0, s]],
  ].map(k => k.map(r => r.map(v => c(v))));
  const ops = erasure.map(e => kron(id, e));
  const ensemble = (indices: number[]) => Array.from({length: 4}, (_, i) =>
    Array.from({length: 4}, (_, j) => c(i === j && indices.includes(i) ? 1 / 2 : 0)));
  // Both examples have I(X:B)=1, I(X:E)=0 for the cq ensemble.
  // Shared C=|0> gives product I/2 and pure C, hence I_c=1.
  // Orthogonal C labels give receiver and environment entropies 2 and 3/2.
  const shared = coherentInfo(ops, ensemble([0, 2]));
  const orthogonal = coherentInfo(ops, ensemble([0, 3]));
  close(shared.sOut, 2);
  close(shared.sEnv, 1);
  close(shared.ic, 1);
  close(orthogonal.sOut, 2);
  close(orthogonal.sEnv, 1.5);
  close(orthogonal.ic, 0.5);
});
