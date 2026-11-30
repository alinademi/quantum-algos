import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { type GMatrix, g, multiply, parseGaussianMatrix as M } from './conjugate-transpose.ts';
import { guess, commutators, isEigenvector, mathLab } from './commutators.ts';
import { defaults, runMathLab } from './math-lab.ts';

const X=M('0 1;1 0'), Y=M('0 0,-1;0,1 0'), Z=M('1 0;0 -1'), I=M('1 0;0 1'), O=M('0 0;0 0');
const scale=(m:GMatrix,r:bigint,im=0n):GMatrix=>m.map(row=>row.map(z=>g(r*z.re-im*z.im,r*z.im+im*z.re)));
const asQ=(m:GMatrix)=>m.map(r=>r.map(z=>q.c(Number(z.re),Number(z.im))));
const asG=(m:q.Matrix)=>m.map(r=>r.map(z=>g(BigInt(z.re),BigInt(z.im))));

test('explicit Pauli example: XZ and ZX act with different signs, plus and minus',()=>{
  const r=commutators(X,Z), v=M('1;0');
  assert.deepEqual(r.ab,M('0 -1;1 0'));
  assert.deepEqual(r.ba,M('0 1;-1 0'));
  assert.deepEqual(multiply(r.ab,v),M('0;1'));
  assert.deepEqual(multiply(r.ba,v),M('0;-1'));
  assert.deepEqual(multiply(r.commutator,v),M('0;2'));
  assert.deepEqual(r.commutator,M('0 -2;2 0'));
  assert.deepEqual(r.anticommutator,O);
  assert.equal(r.commute,false);
  assert.equal(r.anticommute,true);
});

test('complete Pauli rules, both orders and identity',()=>{
  for(const [a,b,c] of [[X,Y,Z],[Y,Z,X],[Z,X,Y]]){
    const r=commutators(a,b),rev=commutators(b,a);
    assert.deepEqual(r.ab,scale(c,0n,1n));
    assert.deepEqual(r.ba,scale(c,0n,-1n));
    assert.deepEqual(r.commutator,scale(c,0n,2n));
    assert.deepEqual(rev.commutator,scale(c,0n,-2n));
    assert.deepEqual(r.anticommutator,O);
  }
  for(const a of [I,X,Y,Z]){
    const r=commutators(a,a);
    assert.deepEqual(r.ab,I);
    assert.deepEqual(r.commutator,O);
    assert.deepEqual(r.anticommutator,scale(I,2n));
    assert.deepEqual(commutators(a,I).commutator,O);
    assert.deepEqual(commutators(a,I).anticommutator,scale(a,2n));
  }
});

test('shared eigenvectors vs complete basis; counterexamples for both hypotheses',()=>{
  const e0=M('1;0'), e1=M('0;1'), plus=M('1;1'),minus=M('1;-1');
  assert.equal(isEigenvector(Z,e0),true);
  assert.equal(isEigenvector(Z,e1),true);
  assert.equal(isEigenvector(X,e0),false);
  assert.equal(isEigenvector(X,e1),false);
  assert.equal(commutators(I,X).commute,true);
  assert.equal(commutators(I,X).bothHermitian,true);
  for(const v of [plus,minus]) {
    assert.equal(isEigenvector(I,v),true);
    assert.equal(isEigenvector(X,v),true);
  }
  assert.equal(multiply(X,plus)[0][0].re,1n);
  assert.equal(multiply(X,minus)[0][0].re,-1n);
  // Repeated eigenvalues of I do not make every chosen eigenvector an X eigenvector.
  assert.equal(isEigenvector(I,e0),true);
  const N=M('0 1;0 0');
  assert.equal(commutators(I,N).commute,true);
  assert.equal(commutators(I,N).bothHermitian,false);
  // N^2 = 0 implies its sole eigenvalue is 0; kernel has dimension 1.
  assert.deepEqual(multiply(N,N),O);
  assert.deepEqual(multiply(N,e0),M('0;0'));
  assert.deepEqual(multiply(N,e1),e0);
  assert.equal(isEigenvector(N,e0),true);
  assert.equal(isEigenvector(N,e1),false);
  // Noncommuting Hermitian pair, but common eigenvector in dimension 3.
  const A=M('0 0 0;0 0 1;0 1 0'),B=M('0 0 0;0 1 0;0 0 -1'),v=M('1;0;0');
  const p=commutators(A,B);
  assert.equal(p.bothHermitian,true);
  assert.equal(p.commute,false);
  assert.equal(isEigenvector(A,v) && isEigenvector(B,v),true);
});

test('independent quantum.ts products on seeded mixed complex entries',()=>{
  const rand=q.rng(77);
  const random=()=>Array.from({length:3},()=>Array.from({length:3},()=>g(BigInt(Math.floor(rand()*7)-3),BigInt(Math.floor(rand()*7)-3))));
  for(let k=0;k<80;k++){
    const a=random(),b=random(),r=commutators(a,b),ab=q.matMul(asQ(a),asQ(b)),ba=q.matMul(asQ(b),asQ(a));
    assert.deepEqual(r.ab,asG(ab));
    assert.deepEqual(r.ba,asG(ba));
    assert.deepEqual(r.commutator,asG(ab.map((row,i)=>row.map((z,j)=>q.sub(z,ba[i][j])))));
    assert.deepEqual(r.anticommutator,asG(ab.map((row,i)=>row.map((z,j)=>q.add(z,ba[i][j])))));
  }
});

test('lab defaults, exact large entries, invalid shapes and zero vector',()=>{
  const r=runMathLab(mathLab,defaults(mathLab));
  assert.equal(r.find(x=>x.label.startsWith('Common eigenbasis'))?.value,'No complete common eigenbasis.');
  assert.equal(commutators(M('1000 0;0 1000'),M('1000 0;0 1000')).ab[0][0].re,1_000_000n);
  assert.throws(()=>commutators(M('1 2'),X),/square/);
  assert.throws(()=>commutators(X,M('1')),/same size/);
  assert.throws(()=>isEigenvector(X,M('0;0')),/zero vector/);
  assert.throws(()=>isEigenvector(X,M('1')),/column vector/);
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),a:'bad'}));
});

test('complex eigenvector checks use both real and imaginary coordinates',()=>{
  const y=M('0 -i;i 0');
  assert.equal(isEigenvector(y,M('1;i')),true);
  assert.equal(isEigenvector(y,M('1;-i')),true);
  assert.equal(isEigenvector(y,M('1;1')),false);
  assert.equal(isEigenvector(M('2+i 0;0 2+i'),M('1;1-i')),true);
  assert.equal(isEigenvector(M('0 0;0 1'),M('1;0')),true);
  const p=commutators(M('1 0;0 0'),M('0 0;0 1'));
  assert.deepEqual(p.commutator,M('0 0;0 0'));
  assert.deepEqual(p.anticommutator,M('0 0;0 0'));
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "No");
});
