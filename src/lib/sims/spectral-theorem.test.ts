import assert from 'node:assert/strict';
import test from 'node:test';
import { c, add, matMul, matVec, dagger, I, X, H, type Matrix } from '../quantum.ts';
import { g, multiply, adjoint, type GMatrix } from './conjugate-transpose.ts';
import { guess, isNormal, spectralDecomposition, parseSpectralMatrix, fromSpectrum, toNumeric, matrixGap, spectralTolerance, checkErrorText, mathLab } from './spectral-theorem.ts';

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
const get=(s:string)=>parseSpectralMatrix(s);
const zero=scaleMatrix(c(0),I);
test('worked spectral example: X has eigenvalues +1 and -1, Hadamard eigenvectors and weighted projectors',()=>{
  const s=spectralDecomposition(get('0 1;1 0'))!;
  assert.equal(s.pieces.length,2);
  close(s.d,[[c(1),c(0)],[c(0),c(-1)]]);
  close(s.u,H);
  close(s.pieces[0].projector,[[c(.5),c(.5)],[c(.5),c(.5)]]);
  close(s.pieces[1].projector,[[c(.5),c(-.5)],[c(-.5),c(.5)]]);
  close(fromSpectrum(s),X);
});
test('complex matrix distance and high-magnitude normal spectral fixtures',()=>{
  assert.equal(matrixGap([[c(0,1)]],[[c(0)]]),1);
  assert.equal(matrixGap([[c(3,4)]],[[c(0)]]),5);
  const s=spectralDecomposition(get('60+70i 30+20i;30+20i 60+70i'))!;
  assert.equal(s.pieces.length,2);
  // A=(60+70i)I+(30+20i)X; the + and - eigenvectors are (1,±1)/sqrt(2).
  const plus=s.pieces.find(p=>Math.hypot(p.value.re-90,p.value.im-90)<spectralTolerance)!;
  const minus=s.pieces.find(p=>Math.hypot(p.value.re-30,p.value.im-50)<spectralTolerance)!;
  assert.ok(plus&&minus);
  close(plus.projector,[[c(.5),c(.5)],[c(.5),c(.5)]]);
  close(minus.projector,[[c(.5),c(-.5)],[c(-.5),c(.5)]]);
});

test('counterexamples: diagonalizable nonsymmetric matrix is nonnormal; nilpotent matrix is defective',()=>{
  const a=get('1 1;0 2'), j=get('0 1;0 0');
  assert.equal(isNormal(a),false);
  assert.notDeepEqual(multiply(a,adjoint(a)),multiply(adjoint(a),a));
  assert.equal(spectralDecomposition(a),null);
  const A=toNumeric(a);
  assert.deepEqual(matVec(A,[c(1),c(0)]),[c(1),c(0)]);
  assert.deepEqual(matVec(A,[c(1),c(1)]),[c(2),c(2)]);
  // Distinct eigenvalues and independent eigenvectors establish ordinary diagonalizability.
  assert.equal(isNormal(j),false);
  const J=toNumeric(j);
  close(matMul(J,J),zero);
  assert.deepEqual(matVec(J,[c(1),c(0)]),[c(0),c(0)]);
  assert.deepEqual(matVec(J,[c(0),c(1)]),[c(1),c(0)]);
  assert.equal(spectralDecomposition(j),null);
  assert.match(mathLab.run({a:'0 1;0 0'}).at(-1)!.value,/impossible/);
});

test('repeated eigenvalues use one projector onto the whole eigenspace',()=>{
  for(const a of [get('4 0;0 4'),get('2,3 0;0 2,3'),get('0 0;0 0')]){
    const s=spectralDecomposition(a)!;
    assert.equal(s.pieces.length,1);
    close(s.pieces[0].projector,I);
    close(s.u,I);
    close(s.d,toNumeric(a));
    close(fromSpectrum(s),toNumeric(a));
  }
});

test('normal spectral reconstruction, unitary diagonalization and orthogonal completeness over random complex matrices',()=>{
  let seed=913;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%19-9);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r();
    const hermitian:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    // Both H and iH+(2+3i)I are normal; the latter need not be Hermitian.
    const normal=hermitian.map((row,i)=>row.map((z,j)=>g(-z.im+(i===j?2n:0n),z.re+(i===j?3n:0n))));
    const other=hermitian.map((row,i)=>row.map((z,j)=>g(2n*z.re-3n*z.im+(i===j?2n:0n),3n*z.re+2n*z.im-(i===j?3n:0n))));
    for(const m of [hermitian,normal,other]){
      const s=spectralDecomposition(m)!;
      assert.ok(s);
      const M=toNumeric(m);
      close(matMul(dagger(s.u),s.u),I);
      close(matMul(s.u,dagger(s.u)),I);
      close(matMul(dagger(s.u),matMul(M,s.u)),s.d);
      close(matMul(M,s.u),matMul(s.u,s.d));
      close(fromSpectrum(s),M);
      close(s.pieces.reduce((sum,p)=>matrixSum(sum,p.projector),zero),I);
      for(const p of s.pieces){
        close(dagger(p.projector),p.projector);
        close(matMul(p.projector,p.projector),p.projector);
        close(matMul(M,p.projector),scaleMatrix(p.value,p.projector));
      }
      if(s.pieces.length===2)close(matMul(s.pieces[0].projector,s.pieces[1].projector),zero);
    }
  }
});

test('normalization near bounds, invalid shape and entries',()=>{
  for(const m of [get('100 1;1 100'),get('100 0,1;0,-1 99'),get('100,100 0;0 99,100')]){
    const s=spectralDecomposition(m)!;
    close(fromSpectrum(s),toNumeric(m));
    close(matMul(dagger(s.u),matMul(toNumeric(m),s.u)),s.d);
  }
  assert.equal(isNormal(get('100 1;0 100')),false);
  for(const s of ['', '1 2 3', '101 0;0 1', '1.5 0;0 1'])assert.throws(()=>parseSpectralMatrix(s));
  assert.ok(mathLab.run({a:'0 1;1 0'}).some(r=>r.label==='Normal?'&&r.value.startsWith('Yes')));
});

test('lab reports both computed numerical reconstruction checks',()=>{
  const rows=mathLab.run({a:'2 i; -i 3'});
  for (const label of ['max |rebuilt − A|','max |U†AU − D|']) {
    const r=rows.find(r=>r.label===label);
    assert.ok(r);
    assert.match(r.value,/Yes\)$/);
    assert.match(r.value,/^(?:0|(?:≈ )?[0-9.]+ × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) \(≤ 10⁻⁸: Yes\)$/);
  }
});

test('numerical check reads zero exactly and uses compact scientific notation', () => {
  assert.equal(checkErrorText(0),'0 (≤ 10⁻⁸: Yes)');
  assert.equal(checkErrorText(4.441e-16),'≈ 4.44 × 10⁻¹⁶ (≤ 10⁻⁸: Yes)');
  assert.match(checkErrorText(1e-7),/No\)$/);
  assert.equal(checkErrorText(1.04e-8),'1.04 × 10⁻⁸ (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(3),'3 (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(1e-8),'1 × 10⁻⁸ (≤ 10⁻⁸: Yes)');
  assert.equal(checkErrorText(1.000001e-8),'1.000001 × 10⁻⁸ (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(0.999999e-8),'≈ 1 × 10⁻⁸ (≤ 10⁻⁸: Yes)');
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[1, 0] [0, -1]");
});
