import test from 'node:test';
import assert from 'node:assert/strict';
import { g, gadd, gmul, adjoint, multiply, type GMatrix } from './conjugate-transpose.ts';
import { parseSpectralMatrix, spectralDecomposition, spectralTolerance } from './spectral-theorem.ts';
import { guess, positiveStatus, quadraticForm, complement, isEffect, mathLab } from './positive-matrices.ts';

const get=(s:string)=>parseSpectralMatrix(s);
test('text examples: negative entries can be PSD; positive entries can hide a negative direction',()=>{
  const a=get('1 -1;-1 1'), b=get('1 2;2 1'), identity=get('1 0;0 1');
  assert.equal(positiveStatus(a).psd,true); assert.equal(positiveStatus(a).pd,false);
  const specA=spectralDecomposition(a)!;
  assert.equal(specA.d[0][0].re,2); assert.equal(specA.d[1][1].re,0);
  assert.equal(positiveStatus(b).psd,false);
  const specB=spectralDecomposition(b)!;
  assert.equal(specB.d[0][0].re,3); assert.equal(specB.d[1][1].re,-1);
  assert.deepEqual(quadraticForm(b,[g(1n),g(-1n)]),g(-2n));
  assert.equal(positiveStatus(identity).pd,true);
});

test('non-Hermitian counterexample and zero boundary',()=>{
  const a=get('0 1;0 0'),zero=get('0 0;0 0');
  assert.deepEqual(multiply(a,a),zero); // nonzero nilpotent: sole eigenvalue is zero.
  assert.equal(positiveStatus(a).hermitian,false);
  assert.equal(positiveStatus(a).psd,false);
  assert.deepEqual(quadraticForm(a,[g(1n),g(0n,1n)]),g(0n,1n));
  const skew=get('1 1;-1 1');
  assert.equal(positiveStatus(skew).hermitian,false);
  assert.deepEqual(quadraticForm(skew,[g(1n),g(0n,1n)]),g(2n,2n));
  for (let x=-3n;x<=3n;x++) for(let y=-3n;y<=3n;y++)
    assert.deepEqual(quadraticForm(skew,[g(x),g(y)]),g(x*x+y*y));
  assert.equal(positiveStatus(zero).psd,true);
  assert.equal(positiveStatus(zero).pd,false);
  assert.match(mathLab.run({a:'0 0;0 0',v:'1 0'}).find(x=>x.label.startsWith('Density matrix'))!.value,/nonzero/);
});

test('random Gram matrices are PSD and their quadratic forms equal squared norms independently',()=>{
  let seed=193;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%9-4);};
  const z=()=>g(r(),r());
  for(let k=0;k<100;k++){
    const b:GMatrix=[[z(),z()],[z(),z()]],v=[z(),z()],a=multiply(adjoint(b),b);
    assert.equal(positiveStatus(a).psd,true);
    const bv=multiply(b,v.map(x=>[x])).flat();
    const squared=bv.reduce((sum,x)=>sum+x.re*x.re+x.im*x.im,0n);
    assert.deepEqual(quadraticForm(a,v),g(squared));
  }
});

test('independent literal complex Gram and quadratic-form fixtures',()=>{
  const b=get('1+i 2-i;3 1-i'), gram=get('11 4-6i;4+6i 7');
  const v=[g(1n,1n),g(2n,-1n)];
  // Bv=(3-2i,4), so |Bv|²=9+4+16=29.
  assert.deepEqual(multiply(adjoint(b),b),gram);
  assert.deepEqual(quadraticForm(gram,v),g(29n));
  assert.equal(positiveStatus(gram).pd,true);
  const a=get('3 1+i;1-i 2');
  // Av=(6+4i,6-2i), so v†Av=24; determinant 6-2=4.
  assert.deepEqual(quadraticForm(a,v),g(24n));
  assert.equal(positiveStatus(a).determinant,4n);
  assert.equal(positiveStatus(a).psd,true);
});

test('exact minor test agrees with independent eigenvalue construction for random Hermitian matrices',()=>{
  let seed=913;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%13-6);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r(),h=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const s=spectralDecomposition(h)!.d;
    const smallest=Math.min(s[0][0].re,s[1][1].re);
    const status=positiveStatus(h);
    assert.equal(status.psd,smallest>=-spectralTolerance);
    assert.equal(status.pd,smallest>spectralTolerance);
  }
});

test('a real quadratic form requires Hermiticity: anti-Hermitian part identity',()=>{
  // 2K = (A-A†)/i is Hermitian, with v†(2K)v = 2 Im(v†Av).
  let seed=103;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%17-8);};
  const z=()=>g(r(),r());
  for(let k=0;k<50;k++){
    const a:GMatrix=[[z(),z()],[z(),z()]], ah=adjoint(a), v=[z(),z()];
    const twoK=a.map((row,i)=>row.map((x,j)=>gmul(g(0n,-1n),gadd(x,gmul(g(-1n),ah[i][j])))));
    assert.equal(positiveStatus(twoK).hermitian,true);
    assert.deepEqual(quadraticForm(twoK,v),g(2n*quadraticForm(a,v).im));
  }
});

test('density and measurement effects: trace one and a bound by identity are distinct requirements',()=>{
  const rho=get('1 0;0 0'), twoI=get('2 0;0 2');
  assert.equal(positiveStatus(rho).psd,true);
  assert.equal(rho[0][0].re+rho[1][1].re,1n);
  assert.equal(positiveStatus(twoI).psd,true);
  assert.equal(isEffect(twoI),false);
  const prod=multiply(rho,twoI);
  const trace=gadd(prod[0][0],prod[1][1]);
  assert.deepEqual(trace,g(2n)); // outside probability domain.
  assert.equal(isEffect(rho),true);
  assert.equal(positiveStatus(complement(rho)).psd,true);
  assert.equal(isEffect(get('0 0;0 0')),true);
  const result=mathLab.run({a:'1 -1;-1 1',v:'1 -1'});
  assert.match(result.find(r=>r.label==='max |U†AU − D|')!.value,/Yes\)$/);
  assert.equal(result.find(r=>r.label.startsWith('Density matrix'))!.value,'[1, -1] [-1, 1] / 2');
  assert.throws(()=>mathLab.run({a:'1 2 3',v:'1 0'}));
  assert.throws(()=>mathLab.run({a:'1 0;0 1',v:'1'}),/two entries/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "No");
});
