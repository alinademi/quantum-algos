import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, MESSAGES, oddsFor, bitsPerQubit, holevoBob, holevoSent, noPairGuessBound, aliceEncode, sharedPair, bellName } from './superdense.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { c, kron, matVec, matMul, I, X, Z, H, rng, type Matrix, type State, abs2, mul, add, scale } from '../quantum.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map((r) => [r.label, r.value]));
const h = (p: number[]) => p.reduce((t, x) => (x > 0 ? t - x * Math.log2(x) : t), 0);
const R = Math.SQRT1_2;

// Independent construction: explicit 4x4 matrices, written out by hand.
const CNOT01: Matrix = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]].map((r) => r.map((x) => c(x)));
const decoder = matMul(kron(H, I), CNOT01);          // CNOT first, then H on qubit 0
const bell = (a: number[]): State => a.map((x) => c(x));
const PHI_PLUS = bell([R, 0, 0, R]);
// Alice's gates as matrices on qubit 0: 00 -> I, 01 -> X, 10 -> Z, 11 -> Z X
const gate: Record<string, Matrix> = { '00': I, '01': X, '10': Z, '11': matMul(Z, X) };
const WANT: Record<string, number[]> = { '00': [R, 0, 0, R], '01': [0, R, R, 0], '10': [R, 0, 0, -R], '11': [0, R, -R, 0] };

test('Alice\'s gate gives the four Bell states, matching explicit matrices', () => {
  for (const m of MESSAGES) {
    const viaMatrix = matVec(kron(gate[m], I), PHI_PLUS);
    const viaSim = aliceEncode(sharedPair(), m);
    WANT[m].forEach((x, i) => { close(viaMatrix[i].re, x); close(viaMatrix[i].im, 0); close(viaSim[i].re, x); close(viaSim[i].im, 0); });
  }
});

test('Bob\'s decoder returns the sent bits with probability 1 on a perfect pair', () => {
  for (const m of MESSAGES) {
    const s = matVec(decoder, matVec(kron(gate[m], I), PHI_PLUS));
    const p = s.map(abs2), idx = parseInt(m, 2);
    p.forEach((x, i) => close(x, i === idx ? 1 : 0));
    oddsFor(m, 1).forEach((x, i) => close(x, i === idx ? 1 : 0));
  }
});

test('noisy pair: success (1+3w)/4, others (1-w)/4, and rate equals the Holevo quantity 2 - H', () => {
  for (const w of [1, 0.9, 0.75, 0.5, 0.25, 0, 1 / 3]) {
    const s = (1 + 3 * w) / 4, o = (1 - w) / 4;
    for (const m of MESSAGES) {
      const p = oddsFor(m, w), idx = parseInt(m, 2);
      p.forEach((x, i) => close(x, i === idx ? s : o));
      close(p.reduce((a, b) => a + b, 0), 1);
    }
    const closed = 2 - h([s, o, o, o]);
    close(bitsPerQubit(w), closed);
    close(holevoBob(w), closed);
    assert.ok(holevoBob(w) <= 2 + 1e-9);
  }
  close(bitsPerQubit(1), 2);
  close(bitsPerQubit(0), 0);
  close(bitsPerQubit(1 / 3), 2 - h([0.5, 1 / 6, 1 / 6, 1 / 6]));   // worked value: about 0.2075 bits
  close(bitsPerQubit(1 / 3), 0.2075, 5e-5);
});

test('the qubit in transit alone carries nothing: reduced state I/2 for every message', () => {
  for (const m of MESSAGES) {
    const s = matVec(kron(gate[m], I), PHI_PLUS);
    // rho_A[a][b] = sum_k s[2a+k] conj(s[2b+k]), computed here directly
    const r = (a: number, b: number) => [0, 1].reduce((t, k) => add(t, mul(s[2 * a + k], { re: s[2 * b + k].re, im: -s[2 * b + k].im })), c(0));
    close(r(0, 0).re, 0.5); close(r(1, 1).re, 0.5); close(r(0, 1).re, 0); close(r(0, 1).im, 0);
  }
  for (const w of [1, 0.5, 0]) close(holevoSent(w), 0);
});

test('names the Bell state', () => {
  const names = MESSAGES.map((m) => bellName(aliceEncode(sharedPair(), m)).slice(0, 2));
  assert.deepEqual(names, ['Φ+', 'Ψ+', 'Φ−', 'Ψ−']);
});

test('without a pair, one qubit names both bits with chance at most d/N = 1/2 for any states and any POVM', () => {
  assert.equal(noPairGuessBound(), 0.5);
  const rand = rng(7);
  const pure = (): State => { const t = rand() * Math.PI, p = rand() * 2 * Math.PI; return [c(Math.cos(t / 2)), c(Math.sin(t / 2) * Math.cos(p), Math.sin(t / 2) * Math.sin(p))]; };
  let best = 0;
  for (let trial = 0; trial < 2000; trial++) {
    // four random pure qubit states and a random 4-outcome POVM from random positive operators, normalised to sum to I
    const states = [pure(), pure(), pure(), pure()];
    const ops = states.map(() => { const v = pure(), w = pure(); return [v, w].map((k) => [[mul(k[0], { re: k[0].re, im: -k[0].im }), mul(k[0], { re: k[1].re, im: -k[1].im })], [mul(k[1], { re: k[0].re, im: -k[0].im }), mul(k[1], { re: k[1].re, im: -k[1].im })]]); });
    // sum of two projectors per outcome, then divide by the total so that sum = I: use S^{-1/2} only when S is scalar; use equal weights instead
    const E = ops.map((o) => o[0].map((r, i) => r.map((x, j) => add(x, o[1][i][j]))));
    const tot = E.reduce((t, e) => t.map((r, i) => r.map((x, j) => add(x, e[i][j]))), [[c(0), c(0)], [c(0), c(0)]]);
    // Normalise with S^{-1/2} computed from the 2x2 eigen-decomposition
    const a = tot[0][0].re, d = tot[1][1].re, b = tot[0][1];
    const tr = a + d, det = a * d - (b.re * b.re + b.im * b.im), disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
    const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
    if (l2 < 1e-6) continue;
    // S^{-1/2} = (S - l2 I)/(l1 - l2) * l1^{-1/2} + (l1 I - S)/(l1 - l2) * l2^{-1/2}
    const f = (e: number) => 1 / Math.sqrt(e);
    const inv = tot.map((r, i) => r.map((x, j) => add(scale(add(x, c(i === j ? -l2 : 0)), f(l1) / (l1 - l2)), scale(add(c(i === j ? l1 : 0), scale(x, -1)), f(l2) / (l1 - l2)))));
    const M = E.map((e) => matMul(matMul(inv, e), inv));
    let p = 0;
    states.forEach((s, k) => { const v = matVec(M[k], s); p += (s[0].re * v[0].re + s[0].im * v[0].im + s[1].re * v[1].re + s[1].im * v[1].im) / 4; });
    best = Math.max(best, p);
    assert.ok(p <= 0.5 + 1e-9, 'success ' + p);
  }
  assert.ok(best > 0.3);
  // The bound is reached: messages 00, 01 -> |0>, 10, 11 -> |1>; Bob measures 0/1 and names 00 or 10 (never 01 or 11).
  const k0: State = [c(1), c(0)], k1: State = [c(0), c(1)];
  const sent = [k0, k0, k1, k1];
  const proj = [[[c(1), c(0)], [c(0), c(0)]], [[c(0), c(0)], [c(0), c(0)]], [[c(0), c(0)], [c(0), c(1)]], [[c(0), c(0)], [c(0), c(0)]]];
  let p = 0;
  sent.forEach((s, k) => { const v = matVec(proj[k], s); p += (s[0].re * v[0].re + s[1].re * v[1].re) / 4; });
  close(p, 0.5);
});

test('d levels: the d^2 operators X^a Z^b on one half of a maximally entangled state give d^2 orthogonal states (d = 3)', () => {
  const d = 3;
  const phase = (k: number) => ({ re: Math.cos(2 * Math.PI * k / d), im: Math.sin(2 * Math.PI * k / d) });
  const states: State[] = [];
  for (let a = 0; a < d; a++) for (let b = 0; b < d; b++) {
    // (X^a Z^b ⊗ I)(sum_j |jj>)/sqrt(d): Z^b|j> = e^{2 pi i b j/d}|j>, X^a|j> = |j+a>
    const s: State = Array.from({ length: d * d }, () => c(0));
    for (let j = 0; j < d; j++) s[((j + a) % d) * d + j] = scale(phase(b * j), 1 / Math.sqrt(d));
    states.push(s);
  }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    const ip = states[i].reduce((t, x, k) => add(t, mul({ re: x.re, im: -x.im }, states[j][k])), c(0));
    close(ip.re, i === j ? 1 : 0); close(ip.im, 0);
  }
});

test('lab: every setting runs; a perfect pair gives 2 bits and Holevo 2; no shared pair stays at 1 bit', () => {
  for (const m of MESSAGES) for (const w of mathLab.controls[1].options!.map((o) => o.value)) {
    const r = out({ msg: m, w });
    close(+r['Bits per sent qubit, this decoder, 4 equal messages'], +r['Holevo quantity of the two qubits Bob holds (bits)']);
    close(+r['Qubit in transit alone: Bloch vector length'], 0);
    close(+r['Chance Bob reads both bits right'], (1 + 3 * +w) / 4);
    assert.equal(r['With no shared pair: bits per qubit, at most'], '1');
    assert.equal(r['With no shared pair: chance to name both bits, at most'], '0.5');
    if (w === '1') { close(+r['Bits per sent qubit, this decoder, 4 equal messages'], 2); close(+r['Chance Bob reads both bits right'], 1); }
  }
  assert.equal(guess.choices[guess.answer], '2 bits');
});

test('rejects settings outside the listed options', () => {
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'invalid' }), InputError);
});
