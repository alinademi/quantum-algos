import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './bbbv.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { abs2, apply1, basis, c, H, minus, normalize, plus, sub, tensor, type State, X } from '../quantum.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('all settings: explicit full Grover vector and null-oracle vector',()=>{for(const v of all()){const N=+v.N,T=+v.t,r=out(v),s=Array(N).fill(1/Math.sqrt(N));let a=[...s];for(let k=0;k<T;k++){a[0]*=-1;const avg=a.reduce((u,x)=>u+x,0)/N;a=a.map(x=>2*avg-x);}const dist=Math.sqrt(a.reduce((u,x,i)=>u+(x-s[i])**2,0));close(+r['Euclidean state distance per mark'],dist,1e-8);close(+r['Sum of squared distances'],N*dist**2,1e-8);assert.ok(N*dist**2<=4*T*T+1e-8);}assert.equal(guess.choices[guess.answer],'0.500000000');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

// A bit oracle acts on address, target and workspace, not just the address phase.
// Independent basis permutation, with workspace as the fastest-changing bit.
const bitOracle=(state:State,mark:number|null):State=>state.map((_,j)=>
  state[Math.floor(j/4)===mark ? j^2 : j]);
const distance=(a:State,b:State)=>Math.sqrt(a.reduce((sum,x,j)=>sum+abs2(sub(x,b[j])),0));
const addressMass=(state:State,i:number)=>state.slice(4*i,4*i+4).reduce((sum,x)=>sum+abs2(x),0);
test('Given bit access, a fresh target verifies every candidate; bare phase complements cannot',()=>{
  for(const N of [2,4,8])for(const mark of [null,...Array.from({length:N},(_,i)=>i)])
    for(let candidate=0;candidate<N;candidate++){
      const state=basis(Math.log2(N)+2,4*candidate);
      assert.deepEqual(bitOracle(state,mark),basis(Math.log2(N)+2,4*candidate+(candidate===mark?2:0)));
    }
  const psi=normalize([c(1,2),c(-2,1),c(3),c(-1,4)]);
  const phase=(i:number)=>psi.map((a,j)=>c(Math.floor(j/2)===i?-a.re:a.re,Math.floor(j/2)===i?-a.im:a.im));
  const a=phase(0),b=phase(1);
  close(distance(a,b),2);
  for(let j=0;j<a.length;j++)for(let k=0;k<a.length;k++){
    // Real/imaginary entries of the outer product, equal even with workspace.
    close(a[j].re*a[k].re+a[j].im*a[k].im,b[j].re*b[k].re+b[j].im*b[k].im);
    close(a[j].im*a[k].re-a[j].re*a[k].im,b[j].im*b[k].re-b[j].re*b[k].im);
  }
});
test('Given arbitrary target/workspace, the address-projector change is a bound, not equality',()=>{
  const address=normalize([c(1),c(2,1),c(3),c(0,1)]),work=plus();
  for(const [helper,factor] of [[plus(),0],[minus(),2],[basis(1,0),Math.SQRT2]] as const){
    const state=tensor(tensor(address,helper),work);
    for(let i=0;i<4;i++)close(distance(bitOracle(state,i),state),factor*Math.sqrt(addressMass(state,i)));
  }
  const entangled=normalize(Array.from({length:16},(_,j)=>c((j%5)-2,(j%7)-3)));
  for(let i=0;i<4;i++)assert.ok(distance(bitOracle(entangled,i),entangled)<=2*Math.sqrt(addressMass(entangled,i))+1e-12);
});
test('Given arbitrary input-independent inter-query gates, the bit-query hybrid bound holds',()=>{
  const start=normalize(Array.from({length:16},(_,j)=>c((j%5)-2,(j%7)-3)));
  const between=(state:State,t:number)=>apply1(apply1(apply1(state,H,t%2),X,3),H,2);
  for(const T of [0,1,2,4,8]){
    let nullState=start,marked=Array.from({length:4},()=>start);
    const weights=Array(4).fill(0) as number[];
    for(let t=0;t<T;t++){
      for(let i=0;i<4;i++)weights[i]+=Math.sqrt(addressMass(nullState,i));
      nullState=between(bitOracle(nullState,null),t);
      marked=marked.map((state,i)=>between(bitOracle(state,i),t));
    }
    const distances=marked.map(state=>distance(state,nullState));
    for(let i=0;i<4;i++)assert.ok(distances[i]<=2*weights[i]+1e-12);
    assert.ok(distances.reduce((sum,d)=>sum+d*d,0)<=4*T*T+1e-12);
  }
});
