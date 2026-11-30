import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './supremacy-arguments.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('integer tenths and probability-mass differences',()=>{for(const v of all()){const r=out(v),f=v.q==='uniform'?0:.2,t=v.q==='ideal'?0:.2;close(+r['Linear XEB'],f);if(v.q==='uniform')assert.equal(r['Linear XEB'],'0.000000000');close(+r['Total variation distance'],t);}assert.equal(guess.choices[guess.answer],'0.2');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
