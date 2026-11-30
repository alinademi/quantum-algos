import test from 'node:test';
import assert from 'node:assert/strict';
import { g, multiply, type GMatrix } from './conjugate-transpose.ts';
import { guess, projectOnLine, projectorCheck, mathLab } from './projectors.ts';
import { runMathLab, defaults } from './math-lab.ts';
import * as q from '../quantum.ts';

const r = (rows: number[][]): GMatrix => rows.map(row => row.map(x => g(BigInt(x))));
const scale = (a: GMatrix, d: bigint): GMatrix => a.map(row => row.map(z => g(z.re * d, z.im * d)));
const numeric = (m:GMatrix):q.Matrix => m.map(row=>row.map(z=>q.c(Number(z.re),Number(z.im))));
const integers = (m:q.Matrix):GMatrix => m.map(row=>row.map(z=>g(BigInt(z.re),BigInt(z.im))));

test('Text example: projection onto the line through (1,1) keeps (2,2) of (3,1)', () => {
  const v = r([[1], [1]]), x = r([[3], [1]]), s = projectOnLine(v, x);
  assert.equal(s.d, 2n);
  assert.deepEqual(s.numerator, r([[1, 1], [1, 1]]));
  assert.deepEqual(s.projected, r([[4], [4]]));
  assert.deepEqual(s.residual, r([[2], [-2]]));
  assert.deepEqual(s.projectedTwice, scale(s.projected, 2n));
  assert.deepEqual(s.residualOverlap, g(0n));
  assert.deepEqual(s.check.dagger, s.numerator);
  assert.deepEqual(s.check.squareNum, scale(s.numerator, 2n));
  assert.ok(s.check.hermitian && s.check.idempotent);
});

test('Counterexamples to dropping either axiom, and the zero and identity projectors', () => {
  const oblique = r([[1, 1], [0, 0]]), o = projectorCheck(oblique, 1n);
  assert.equal(o.idempotent, true); assert.equal(o.hermitian, false);
  assert.deepEqual(multiply(oblique, r([[0], [1]])), r([[1], [0]]));
  assert.deepEqual(multiply(r([[1, 0], [0, 0]]), r([[0], [1]])), r([[0], [0]]));
  const twoI = projectorCheck(r([[2, 0], [0, 2]]), 1n);
  assert.equal(twoI.hermitian, true); assert.equal(twoI.idempotent, false);
  assert.deepEqual(twoI.squareNum, r([[4, 0], [0, 4]]));
  for (const a of [r([[0, 0], [0, 0]]), r([[1, 0], [0, 1]])]) {
    const t = projectorCheck(a, 1n);
    assert.ok(t.hermitian && t.idempotent);
  }
  assert.deepEqual(multiply(r([[0, 0], [0, 0]]), r([[3], [1]])), r([[0], [0]]));
  assert.deepEqual(multiply(r([[1, 0], [0, 1]]), r([[3], [1]])), r([[3], [1]]));
});

test('Exact projectors are Hermitian and idempotent; the removed part is orthogonal and the kept part lies along v', () => {
  const random = q.rng(983);
  const sample = (n: number): GMatrix => Array.from({length: n}, () =>
    [g(BigInt(Math.floor(random() * 21) - 10), BigInt(Math.floor(random() * 21) - 10))]);
  for (let k = 0; k < 200; k++) {
    const n = 1 + k % 3; const v = sample(n), x = sample(n);
    if (v.every(([z]) => z.re === 0n && z.im === 0n)) v[0][0] = g(1n, 1n);
    const s = projectOnLine(v, x);
    assert.ok(s.check.hermitian && s.check.idempotent);
    assert.deepEqual(s.check.squareNum, scale(s.numerator, s.d));
    assert.deepEqual(s.projectedTwice, scale(s.projected, s.d));
    assert.deepEqual(s.residualOverlap, g(0n));
    assert.deepEqual(multiply(s.numerator, s.residual), Array.from({length: n}, () => [g(0n)]));
    const V=numeric(v),X=numeric(x),H=q.dagger(V),M=q.matMul(V,H);
    const projected=q.matMul(M,X);
    const d=q.matMul(H,V)[0][0].re;
    const residual=X.map((row,j)=>[q.sub(q.scale(row[0],d),projected[j][0])]);
    assert.equal(s.d,BigInt(d));
    assert.deepEqual(s.numerator,integers(M));
    assert.deepEqual(s.projected,integers(projected));
    assert.deepEqual(s.residual,integers(residual));
    assert.deepEqual(s.projectedTwice,integers(q.matMul(M,projected)));
    assert.equal(s.projectedNorm2Num,BigInt(q.norm2(projected.map(row=>row[0]))));
    assert.equal(s.residualNorm2Num,BigInt(q.norm2(residual.map(row=>row[0]))));
    assert.equal(s.projectedNorm2Num + s.residualNorm2Num, s.inputNorm2 * s.d * s.d);
  }
});

test('literal complex projection onto (1,i): keeping and removing perpendicular halves',()=>{
  const s=projectOnLine([[g(1n)],[g(0n,1n)]],r([[1],[0]]));
  assert.equal(s.d,2n);
  assert.deepEqual(s.numerator,[[g(1n),g(0n,-1n)],[g(0n,1n),g(1n)]]);
  assert.deepEqual(s.check.squareNum,[[g(2n),g(0n,-2n)],[g(0n,2n),g(2n)]]);
  assert.deepEqual(s.projected,[[g(1n)],[g(0n,1n)]]);
  assert.deepEqual(s.residual,[[g(1n)],[g(0n,-1n)]]);
  assert.deepEqual(s.projectedTwice,[[g(2n)],[g(0n,2n)]]);
  assert.deepEqual(s.residualOverlap,g(0n));
  assert.equal(s.inputNorm2,1n); assert.equal(s.projectedNorm2Num,2n); assert.equal(s.residualNorm2Num,2n);
  assert.ok(s.check.hermitian && s.check.idempotent);
});

test('Controls validate domain and include zero input and perpendicular input cases', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 10);
  assert.equal(rows[1].value, 'Yes'); assert.equal(rows[2].value, 'Yes');
  assert.equal(runMathLab(mathLab,{v:'1;1',x:'4;1'}).find(r=>r.label==='Squared length kept')?.value,'25/2');
  for (const x of ['0; 0', '1; -1'])
    assert.equal(runMathLab(mathLab, { v: '1; 1', x })[7].value, '0');
  assert.equal(runMathLab(mathLab, { v: '1; 0,1', x: '3; 0,1' })[6].value, '0');
  for (const v of ['', '0;0', '1 2', '1;2;3', 'a'])
    assert.throws(() => runMathLab(mathLab, { v, x: '3;1' }));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[2] ; [2]");
});
