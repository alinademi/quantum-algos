import assert from 'node:assert/strict';
import test from 'node:test';
import { c, add, expi, mul, matMul, dagger, I, X, Z, type Matrix } from '../quantum.ts';
import { g, type GMatrix } from './conjugate-transpose.ts';
import { parseSpectralMatrix, toNumeric, spectralTolerance } from './spectral-theorem.ts';
import { guess, matrixFunction, timeEvolution, pauliXExponential, mathLab } from './matrix-functions.ts';

const get=(a:string)=>parseSpectralMatrix(a);
// Independent coordinate oracles, not the spectral implementation's helpers.
const gap=(a:Matrix,b:Matrix)=>{
  assert.equal(a.length,b.length);
  return Math.max(...a.flatMap((row,i)=>{
    assert.equal(row.length,b[i].length);
    return row.map((z,j)=>Math.hypot(z.re-b[i][j].re,z.im-b[i][j].im));
  }));
};
const close=(a:Matrix,b:Matrix)=>assert.ok(gap(a,b)<=spectralTolerance,JSON.stringify({a,b}));
const matrixSum=(a:Matrix,b:Matrix):Matrix=>a.map((r,i)=>r.map((z,j)=>add(z,b[i][j])));
const scaleMatrix=(s:ReturnType<typeof c>,a:Matrix):Matrix=>a.map(r=>r.map(z=>c(s.re*z.re-s.im*z.im,s.re*z.im+s.im*z.re)));
const x=get('0 1;1 0');
function seriesExp(a:Matrix):Matrix{
  // Independent construction: sum 90 terms of the convergent matrix exponential series.
  let term=I,sum=I;
  for(let k=1;k<=90;k++){
    term=scaleMatrix(c(1/k),matMul(term,a));
    sum=matrixSum(sum,term);
  }
  return sum;
}

test('worked examples and myth: f(±1)=1 for squares; full exponential is not entrywise',()=>{
  close(matrixFunction(x,z=>mul(z,z)),I);
  const theta=Math.PI/2;
  const result=pauliXExponential(theta);
  close(result,scaleMatrix(c(0,1),X));
  close(matrixFunction(x,z=>expi(theta*z.re)),result);
  close(timeEvolution(x,theta),scaleMatrix(c(0,-1),X));
  const entrywise=X.map(row=>row.map(z=>expi(theta*z.re)));
  assert.ok(Math.abs(gap(result,entrywise)-1)<spectralTolerance);
  assert.ok(Math.abs(result[0][0].re)<1e-8&&Math.abs(result[1][1].re)<1e-8);
  close(timeEvolution(x,0),I);
});
test('high-magnitude complex Hermitian evolution has independent closed form',()=>{
  // H=20I-100Y; at t=pi/200, exp(-itH)=exp(-i*pi/10)iY.
  const p=c(0.9510565162951536,-0.3090169943749474);
  close(timeEvolution(get('20 100i;-100i 20'),Math.PI/200),[[c(0),p],[c(-p.re,-p.im),c(0)]]);
});

test('random normal matrix polynomials agree with direct multiplication',()=>{
  let seed=1174;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%13-6);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r();
    const h:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const normal=h.map(row=>row.map(z=>g(2n*z.re-3n*z.im,3n*z.re+2n*z.im)));
    for(const A of [h,normal]){
      const m=toNumeric(A),square=matMul(m,m);
      close(matrixFunction(A,z=>mul(z,z)),square);
    }
  }
});

test('time evolution agrees with independent power series, composes and is unitary',()=>{
  let seed=214;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%7-3);};
  for(let k=0;k<50;k++){
    const a=r(),d=r(),b=r(),im=r(),H:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const t=Number(r())/2, s=Number(r())/2, u=timeEvolution(H,t);
    close(u,seriesExp(scaleMatrix(c(0,-t),toNumeric(H))));
    close(matMul(dagger(u),u),I);
    close(matMul(timeEvolution(H,s),u),timeEvolution(H,s+t));
  }
  for(const t of [-10,-Math.PI,0,Math.PI,10]){
    close(pauliXExponential(t),matrixFunction(x,z=>expi(t*z.re)));
    close(timeEvolution(x,t),pauliXExponential(-t));
  }
  // Repeated eigenvalue at a scalar Hamiltonian and large permitted inputs.
  for(const t of [-10,0,10]){
    close(timeEvolution(get('100 0;0 100'),t),scaleMatrix(expi(-100*t),I));
    const H=get('100 100,-100;100,100 -100'), u=timeEvolution(H,t);
    close(matMul(dagger(u),u),I);
  }
});

test('hypotheses matter: defective matrix, non-Hermitian H, and a varying H',()=>{
  const j=get('0 1;0 0'), J=toNumeric(j);
  close(matMul(J,J),scaleMatrix(c(0),I));
  close(seriesExp(J),matrixSum(I,J)); // Replacing the sole eigenvalue 0 by 1 is not enough.
  assert.throws(()=>matrixFunction(j,z=>z),/normal matrix/);
  const nonHermitian=get('0,1 0;0 0,1');
  assert.throws(()=>timeEvolution(nonHermitian,1),/conjugate transpose/);
  close(seriesExp(scaleMatrix(c(0,-1),toNumeric(nonHermitian))),scaleMatrix(c(Math.E),I));
  assert.ok(gap(seriesExp(scaleMatrix(c(0,-1),toNumeric(nonHermitian))),I)>1);
  // H=X first, then H=Z. Both intervals last π/2, so the later operator multiplies on the left.
  const z=get('1 0;0 -1'), duration=Math.PI/2;
  const actual=matMul(timeEvolution(z,duration),timeEvolution(x,duration));
  close(actual,scaleMatrix(c(-1),matMul(Z,X)));
  close(timeEvolution(z,Math.PI),scaleMatrix(c(-1),I));
  assert.ok(gap(actual,timeEvolution(z,Math.PI))>spectralTolerance);
});

test('singular inverses and branch choices: two square roots and two logarithms of -1',()=>{
  const a=get('-1 0;0 -1');
  const u=matrixFunction(a,()=>c(0,1)),v=matrixFunction(a,()=>c(0,-1));
  close(matMul(u,u),toNumeric(a)); close(matMul(v,v),toNumeric(a));
  assert.ok(gap(u,v)>spectralTolerance);
  for(const angle of [Math.PI,-Math.PI])close(seriesExp(scaleMatrix(c(0,angle),I)),toNumeric(a));
  const zero=get('0 0;0 0');
  assert.throws(()=>matrixFunction(zero,z=>{
    if(z.re===0&&z.im===0)throw new Error('Reciprocal undefined at zero.');
    return c(1/z.re);
  }),/undefined/);
});

test('lab uses independent power and exponential paths; rejects invalid inputs',()=>{
  const rows=mathLab.run({h:'0 1;1 0',t:'0'});
  assert.equal(rows.find(r=>r.label==='H² via matrix multiplication (exact)')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r=>r.label==='e^(−iHt) via eigenvalues (approx.)')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r=>r.label==='e^(itX) via eigenvalues (approx.)')?.value,'[1, 0] [0, 1]');
  for (const r of rows.filter(r=>r.label.startsWith('max |'))) assert.match(r.value,/Yes\)$/);
  assert.equal(rows.filter(r=>r.label.startsWith('max |')).length,3);
  const nontrivial=mathLab.run({h:'2 i; -i 3',t:'1.234'}).filter(r=>r.label.startsWith('max |'));
  assert.equal(nontrivial.length,3);
  for(const r of nontrivial){assert.match(r.value,/Yes\)$/);assert.match(r.value,/^(?:0|(?:≈ )?[0-9.]+ × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) \(≤ 10⁻⁸: Yes\)$/);}
  for(const t of ['','11','nan','1e100','Infinity']) assert.throws(()=>mathLab.run({h:'0 1;1 0',t}));
  for(const t of ['10.00000000000000001','-10.00000000000000001'])
    assert.throws(()=>mathLab.run({h:'0 1;1 0',t}),/between/);
  for(const t of ['10.00000000000000000','-10.00000000000000000'])
    assert.doesNotThrow(()=>mathLab.run({h:'0 1;1 0',t}));
  assert.deepEqual(mathLab.run({h:'0 1;1 0',t:'−1'}),mathLab.run({h:'0 1;1 0',t:'-1'}));
  assert.throws(()=>mathLab.run({h:'1 1;0 1',t:'0'}),/Hermitian|conjugate transpose/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[1, 0] [0, 1]");
});
