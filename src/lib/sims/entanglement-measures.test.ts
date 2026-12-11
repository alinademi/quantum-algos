import test from 'node:test';
import assert from 'node:assert/strict';
import { c, matVec, inner, abs, Y, matMul, kron, conj, norm2, type State, type Matrix } from '../quantum.ts';
import { partialTransposeB } from './separability.ts';
import { measureStudy, mathLab, guess, type Family } from './entanglement-measures.ts';
import { runMathLab, defaults } from './math-lab.ts';

const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
const ket=(xs:number[]):State=>xs.map(x=>c(x));
const bell=[ket([Math.SQRT1_2,0,0,Math.SQRT1_2]),ket([Math.SQRT1_2,0,0,-Math.SQRT1_2]),ket([0,Math.SQRT1_2,Math.SQRT1_2,0]),ket([0,Math.SQRT1_2,-Math.SQRT1_2,0])];
const outer=(s:State):Matrix=>s.map(x=>s.map(y=>c(x.re*y.re)));
const independentEntropy=(xs:number[])=>xs.reduce((sum,x)=>x>0?sum-x*Math.log(x)/Math.LN2:sum,0);
test('all settings agree with independent spin flip and partial-transpose eigenvectors',()=>{
  const yy=kron(Y,Y);
  for(const f of mathLab.controls[0].options!)for(const pc of mathLab.controls[1].options!){
    const family=f.value as Family,p=pc.value==='third'?1/3:+pc.value,s=measureStudy(family,p);
    const psi=ket([Math.sqrt(p),0,0,Math.sqrt(1-p)]);
    const rho=family==='pure'?outer(psi):outer(bell[0]).map((row,i)=>row.map((z,j)=>c(p*z.re+(i===j?(1-p)/4:0))));
    const pt=partialTransposeB(rho);
    // In these X-shaped states, |00>, |11>, and the odd Bell states diagonalize the partial transpose.
    const v=[ket([1,0,0,0]),ket([0,0,0,1]),bell[2],bell[3]];
    const ptEigen=v.map(e=>{
      const mv=matVec(pt,e),lambda=inner(e,mv).re;
      close(norm2(mv.map((x,j)=>c(x.re-lambda*e[j].re,x.im-lambda*e[j].im))),0);
      return lambda;
    });
    close(ptEigen.reduce((a,x)=>a+x,0),1);
    close(s.negativity,ptEigen.reduce((a,x)=>a+Math.max(0,-x),0));
    let concurrence:number;
    if(family==='pure')concurrence=abs(inner(psi,matVec(yy,psi.map(conj))));
    else {
      const spin=matMul(yy,matMul(rho.map(row=>row.map(conj)),yy));
      const product=matMul(rho,spin);
      const roots=bell.map(e=>Math.sqrt(Math.max(0,inner(e,matVec(product,e)).re))).sort((a,b)=>b-a);
      concurrence=Math.max(0,roots[0]-roots[1]-roots[2]-roots[3]);
    }
    close(s.concurrence,concurrence);
    // Published Wootters formula, evaluated with concurrence from spin-flip matrices.
    const q=(1+Math.sqrt(Math.max(0,1-concurrence**2)))/2;
    const formation=independentEntropy([q,1-q]);
    close(s.formation,formation);
    const local=independentEntropy([rho[0][0].re+rho[1][1].re,rho[2][2].re+rho[3][3].re]);
    close(s.localEntropy,local);
    const square=matMul(rho,rho),pure=Math.abs(square.reduce((a,row,i)=>a+row[i].re,0)-1)<1e-10;
    assert.equal(s.pure,pure);
    const separable=ptEigen.every(x=>x>=-1e-10);
    if(pure)close(s.pureEntropy!,local);else assert.equal(s.pureEntropy,null);
    for(const value of [s.distillable,s.squashed]){
      if(pure)close(value!,local);else if(separable)assert.equal(value,0);else assert.equal(value,null);
    }
    assert.ok(s.concurrence>=0&&s.concurrence<=1&&s.formation>=0&&s.formation<=1);
    assert.equal(s.entangled,ptEigen.some(x=>x< -1e-10));
    const rows=runMathLab(mathLab,{family:f.value,p:pc.value});
    const read=(label:string)=>rows.find(x=>x.label===label)?.value;
    assert.equal(read('Entangled?'),s.entangled?'Yes':'No');
    for(const [label,expected] of [['Entropy of either reduced state',local],['Concurrence',concurrence],['Negativity (not logarithmic)',ptEigen.reduce((a,x)=>a+Math.max(0,-x),0)],['Entanglement of formation',formation]] as const)
      assert.ok(Math.abs(Number(read(label)?.split(' ')[1])-expected)<=5e-7);
    for(const label of ['Distillable entanglement','Squashed entanglement'])
      if(pure||separable)assert.ok(Math.abs(Number(read(label)?.split(' ')[1])-(pure?local:0))<=5e-7);
      else assert.equal(read(label),'Positive, exact value not computed');
  }
});
test('product, Bell, partial entanglement and PPT boundary; bounds are not claimed as unknown values',()=>{
  const product=measureStudy('pure',1),pair=measureStudy('pure',.5),partial=measureStudy('pure',.25);
  assert.equal(product.concurrence,0);assert.equal(product.distillable,0);
  close(pair.concurrence,1);close(pair.negativity,.5);close(pair.pureEntropy!,1);
  close(pair.distillable!,1);close(pair.squashed!,1);
  close(partial.pureEntropy!,0.8112781244591328);close(partial.formation,partial.pureEntropy!);
  const mixed=measureStudy('white',.5);close(mixed.concurrence,.25);close(mixed.negativity,.125);
  assert.equal(mixed.distillable,null);assert.equal(mixed.squashed,null);assert.equal(mixed.pureEntropy,null);
  assert.equal(measureStudy('white',1/3).entangled,false);
  assert.equal(measureStudy('white',.25).distillable,0);assert.equal(measureStudy('white',.25).squashed,0);
  assert.equal(measureStudy('white',.25).localEntropy,1);
  assert.equal(guess.choices[guess.answer],'No');
  assert.throws(()=>measureStudy('pure',-1));assert.throws(()=>measureStudy('white',NaN));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),p:'2'}));
});

test('the mixture weight is not the target Bell fidelity',()=>{
  assert.match(mathLab.controls[1].label,/Bell mixture weight/);
  assert.doesNotMatch(guess.why,/Bell fraction/);
  // Direct overlap with the target Bell ket is 5/8, not the weight 1/2.
  const phi=bell[0],rho=outer(phi).map((row,i)=>row.map((z,j)=>c(z.re/2+(i===j?1/8:0))));
  close(inner(phi,matVec(rho,phi)).re,5/8);
  close(measureStudy('white',.5).negativity,1/8);
});
