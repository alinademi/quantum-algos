import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, g, adjoint, multiply, parseGaussianMatrix, formatMatrix, mathLab } from './conjugate-transpose.ts';
import type { GMatrix } from './conjugate-transpose.ts';
import { defaults, runMathLab } from './math-lab.ts';

const num = (m: GMatrix): q.Matrix => m.map(row => row.map(z => q.c(Number(z.re), Number(z.im))));
const exact = (m: q.Matrix): GMatrix => m.map(row => row.map(z => g(BigInt(z.re), BigInt(z.im))));

test('worked example: transpose plus conjugation, 5i becomes -5i', () => {
  const A = [[g(0n,1n),g(2n)]], B = [[g(3n)],[g(0n,1n)]];
  assert.deepEqual(adjoint(A), [[g(0n,-1n)],[g(2n)]]);
  assert.deepEqual(adjoint(B), [[g(3n),g(0n,-1n)]]);
  assert.deepEqual(multiply(A,B), [[g(0n,5n)]]);
  assert.deepEqual(adjoint(multiply(A,B)), [[g(0n,-5n)]]);
  assert.deepEqual(multiply(adjoint(B),adjoint(A)), [[g(0n,-5n)]]);
  assert.deepEqual(multiply(adjoint(A),adjoint(B)).map(row=>row.length), [2,2]);
  assert.deepEqual(adjoint([[g(2n)]]), [[g(2n)]]);
  const two = [[g(2n)]];
  assert.deepEqual(multiply(adjoint(two), two), [[g(4n)]]); // adjoint is not inverse

  assert.throws(()=>multiply(A,A), /columns/);
  assert.equal(formatMatrix(multiply(A,B)), '[5i]');
});

test('all rectangular shapes: independent matrix construction, double dagger, product rule, inner product rule', () => {
  const rand = q.rng(207);
  const int = () => BigInt(Math.floor(rand()*11)-5);
  const matrix = (m:number,n:number):GMatrix => Array.from({length:m},()=>Array.from({length:n},()=>g(int(),int())));
  for (let m=1;m<=3;m++) for(let n=1;n<=3;n++) for(let p=1;p<=3;p++) {
    const A=matrix(m,n),B=matrix(n,p),ad=adjoint(A),bd=adjoint(B);
    assert.deepEqual(ad,exact(q.dagger(num(A))));
    assert.deepEqual(adjoint(ad),A);
    assert.deepEqual(multiply(A,B),exact(q.matMul(num(A),num(B))));
    assert.deepEqual(adjoint(multiply(A,B)),multiply(bd,ad));
    const u=num(matrix(1,m))[0],v=num(matrix(1,n))[0];
    const left=q.inner(u,q.matVec(num(A),v));
    const right=q.inner(q.matVec(num(ad),u),v);
    assert.equal(left.re,right.re); assert.equal(left.im,right.im);
  }
});

test('lab parses valid integers and rejects nonrectangular, oversized and incompatible matrices', () => {
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows.find(r=>r.label==='AB')?.value,'[5i]');
  assert.equal(rows.find(r=>r.label==='(AB)†')?.value,'[-5i]');
  assert.equal(rows.find(r=>r.label==='B†A†')?.value,'[-5i]');
  assert.deepEqual(parseGaussianMatrix('-1000,1000 +2; 0 1,-2'),[[g(-1000n,1000n),g(2n)],[g(0n),g(1n,-2n)]]);
  assert.deepEqual(parseGaussianMatrix('i 2-i; -i 1'),[[g(0n,1n),g(2n,-1n)],[g(0n,-1n),g(1n)]]);
  assert.throws(()=>runMathLab(mathLab,{a:'1',b:'bad'}),/Matrix B, row 1, column 1/);
  for(const input of ['','1 2; 3','1.5','1001','1,1001','1 2 3 4','1;1;1;1']) assert.throws(()=>parseGaussianMatrix(input));
  assert.throws(()=>runMathLab(mathLab,{a:'1 2',b:'1 2'}),/columns/);
  assert.throws(()=>adjoint([]),/matrix/);
});

test('lab readout equals hand-built nonunitary conjugate transpose',()=>{
  const r=runMathLab(mathLab,{a:'2+i 3; -i 4-2i',b:'1 0; 0 1'});
  const expected='[2-i, i] [3, 4+2i]';
  assert.equal(r.find(x=>x.label==='A†')?.value,expected);
  assert.equal(r.find(x=>x.label==='(AB)†')?.value,expected);
  assert.equal(r.find(x=>x.label==='B†A†')?.value,expected);
});
test('rational complex readouts reduce common factors without rounding', async()=>{
  const {formatGOver}=await import('./conjugate-transpose.ts');
  assert.equal(formatGOver(g(50n),4n),'25/2');
  assert.equal(formatGOver(g(45n),81n),'5/9');
  assert.equal(formatGOver(g(6n,-3n),9n),'(2-i)/3');
  assert.equal(formatGOver(g(0n,-4n),2n),'-2i');
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[-5i]");
});
