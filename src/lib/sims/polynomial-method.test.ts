import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './polynomial-method.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('coefficients match the product expansion',()=>{for(const v of all()){const n=+v.n,r=out(v);assert.equal(+r.Degree,n);assert.equal(+r['Full coefficient'],-((-2)**n)/2);assert.equal(+r['Nonzero terms'],2**n-1);assert.equal(+r['Exact-degree bound'],Math.ceil(n/2));}assert.equal(guess.choices[guess.answer],'2');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
