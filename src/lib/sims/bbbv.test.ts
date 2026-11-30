import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './bbbv.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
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
