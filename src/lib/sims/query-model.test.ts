import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './query-model.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('all settings: independently known bit mask',()=>{for(const v of all()){const r=out(v),s=(+v.s).toString(2).padStart(+v.n,'0');assert.equal(r['Coordinate query answers'],s);assert.equal(r['Quantum output'],s);assert.equal(+r['Classical exact query count'],+v.n);assert.equal(+r['Coherent query count'],1);close(+r['Ideal probability'],1);}assert.equal(guess.choices[guess.answer],'1');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
