import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './extended-church-turing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('all register sizes and precisions',()=>{for(const v of all()){let count=1;for(let i=0;i<+v.n;i++)count*=2;const r=out(v);assert.equal(+r['Complex amplitudes'],count);assert.equal(+r['Storage bytes'],count*+v.bytes);assert.equal(+r['Qubits'],+v.n);assert.equal(r['Growth on adding one qubit'],'Twice as many entries');assert.match(r.Meaning,/not a classical lower bound/);}assert.equal(guess.choices[guess.answer],'1024');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
