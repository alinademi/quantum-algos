import test from 'node:test';
import assert from 'node:assert/strict';
import { adjoint, g, multiply, type GMatrix } from './conjugate-transpose.ts';
import { guess, unitaryStudy, mathLab } from './unitary-matrices.ts';
import { runMathLab, defaults } from './math-lab.ts';
import * as quantum from '../quantum.ts';

const r = (rows: number[][]): GMatrix => rows.map(row => row.map(x => g(BigInt(x))));
const scale = (m: GMatrix, d: bigint): GMatrix => m.map(row => row.map(z => g(z.re * d, z.im * d)));
const numeric = (m: GMatrix): quantum.Matrix => m.map(row=>row.map(z=>quantum.c(Number(z.re),Number(z.im))));
const integers = (m: quantum.Matrix): GMatrix => m.map(row=>row.map(z=>g(BigInt(z.re),BigInt(z.im))));

test('Text worked example: complex phase gate preserves the lengths and inner product, and the dagger undoes it', () => {
  const u = [[g(1n), g(0n)], [g(0n), g(0n, 1n)]];
  const x = r([[3], [4]]), y = r([[1], [0]]);
  const s = unitaryStudy(u, 1n, x, y);
  assert.equal(s.unitary, true);
  assert.deepEqual(s.gram, r([[1, 0], [0, 1]]));
  assert.deepEqual(s.ax, [[g(3n)], [g(0n, 4n)]]);
  assert.deepEqual(s.restored, x);
  assert.equal(s.initialNorm2, 25n); assert.equal(s.outputNorm2Num, 25n);
  assert.deepEqual(s.initialInner, g(3n)); assert.deepEqual(s.outputInnerNum, g(3n));
});

test('Counterexamples: unit columns are not enough, and a rectangular isometry lacks a two-sided inverse', () => {
  const a = r([[1, 1], [0, 0]]), x = r([[1], [0]]), y = r([[0], [1]]);
  const s = unitaryStudy(a, 1n, x, y);
  assert.equal(s.unitary, false);
  assert.deepEqual(s.ax, s.ay);
  assert.equal(s.initialNorm2, 1n); assert.equal(s.outputNorm2Num, 1n);
  assert.deepEqual(s.initialInner, g(0n)); assert.deepEqual(s.outputInnerNum, g(1n));
  assert.deepEqual(s.gram, r([[1, 1], [1, 1]]));

  const b = r([[1], [0]]);
  assert.deepEqual(multiply(adjoint(b), b), r([[1]]));
  assert.deepEqual(multiply(b, adjoint(b)), r([[1, 0], [0, 0]]));
  assert.throws(() => unitaryStudy(b, 1n, x, y), RangeError);
});

test('Exact rational rotations and complex unitary permutations preserve arbitrary inner products and invert', () => {
  const random = quantum.rng(834);
  const sample = (): GMatrix => Array.from({ length: 2 }, () => [
    g(BigInt(Math.floor(random() * 21) - 10), BigInt(Math.floor(random() * 21) - 10)),
  ]);
  for (let i = 0; i < 200; i++) {
    const phases = [g(1n), g(-1n), g(0n, 1n), g(0n, -1n)];
    const p = phases[i % phases.length], q = phases[Math.floor(i / 4) % phases.length];
    const diag = [[p, g(0n)], [g(0n), q]];
    const a = integers(quantum.matMul(numeric(r([[3, -4], [4, 3]])), numeric(diag)));
    const x = sample(), y = sample(), s = unitaryStudy(a, 5n, x, y);
    const A = numeric(a), X = numeric(x), Y = numeric(y), AH = quantum.dagger(A);
    const AX = quantum.matMul(A, X), AY = quantum.matMul(A, Y);
    // All intermediate integers are small enough to be represented exactly as numbers.
    assert.deepEqual(s.gram, integers(quantum.matMul(AH, A)));
    assert.deepEqual(s.ax, integers(AX)); assert.deepEqual(s.ay, integers(AY));
    assert.deepEqual(s.restored, integers(quantum.matMul(AH, AX)));
    assert.deepEqual(s.outputInnerNum, integers(quantum.matMul(quantum.dagger(AX), AY))[0][0]);
    assert.equal(s.unitary, true);
    assert.deepEqual(s.gram, r([[25, 0], [0, 25]]));
    assert.deepEqual(multiply(a, adjoint(a)), s.gram);
    assert.deepEqual(s.restored, scale(x, 25n));
    assert.equal(s.outputNorm2Num, 25n * s.initialNorm2);
    assert.deepEqual(s.outputInnerNum, g(25n * s.initialInner.re, 25n * s.initialInner.im));
  }
});

test('independent exact complex rational unitary and nonunitary literal outputs', () => {
  const a = [[g(3n), g(0n,4n)], [g(0n,4n), g(3n)]];
  const x = [[g(1n)], [g(0n,1n)]], y = r([[1],[0]]);
  const s = unitaryStudy(a, 5n, x, y);
  assert.equal(s.unitary,true);
  assert.deepEqual(s.gram,r([[25,0],[0,25]]));
  assert.deepEqual(s.ax,[[g(-1n)],[g(0n,7n)]]);
  assert.deepEqual(s.restored,[[g(25n)],[g(0n,25n)]]);
  assert.equal(s.outputNorm2Num,50n); assert.deepEqual(s.outputInnerNum,g(25n));
  const stretch=unitaryStudy(r([[2,0],[0,1]]),1n,y,y);
  assert.equal(stretch.unitary,false); assert.equal(stretch.outputNorm2Num,4n);
  assert.deepEqual(stretch.restored,r([[4],[0]]));
});

test('Controls accept varied sizes and zero vectors, reject bad denominators and shapes', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 10);
  assert.match(rows[2].value, /^Yes/);
  assert.match(runMathLab(mathLab, { a: '0', d: '1', x: '0', y: '1' })[2].value, /^No/);
  assert.match(runMathLab(mathLab, { a: '1 0 0;0 1 0;0 0 1', d: '1', x: '0;0;0', y: '1;2;3' })[2].value, /^Yes/);
  for (const d of ['', '0', '-1', '1.5', '1001'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), d }), RangeError);
  for (const a of ['1 1', '1 2; 3', 'a'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), a }));
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), x: '1 2' }), RangeError);
});

test('unitary lab reduces common integer factors in matrices and vectors', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.find(r => r.label==='U†U')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r => r.label==='U†Ux')?.value,'[3] [4]');
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "25");
});
