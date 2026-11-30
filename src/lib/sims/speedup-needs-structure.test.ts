import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './speedup-needs-structure.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('miss probability matches combinations',()=>{const C=(n:number,k:number)=>{let a=1;for(let i=1;i<=k;i++)a*=Math.max(0,n-i+1)/i;return a;};for(const v of all()){const N=+v.N,k=+v.k,r=out(v);close(+r['Balanced miss probability'],2*C(N/2,k)/C(N,k));assert.equal(+r['Exact classical calls'],N/2+1);}assert.equal(guess.choices[guess.answer],'5');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
