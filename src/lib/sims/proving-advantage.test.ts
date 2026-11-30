import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './proving-advantage.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('confidence bound satisfies the independent tail equation',()=>{for(const v of all()){const m=+v.m,a=+v.mean,r=out(v),h=+r['Confidence radius'];close(2*Math.exp(-2*m*(h/20)**2),.05,1e-8);close(+r['Lower confidence bound'],Math.max(-10,a-h),1e-8);close(+r['Upper confidence bound'],Math.min(10,a+h),1e-8);assert.equal(r['Evidence of positive mean'],a>h?'Yes':'Not established');}assert.equal(guess.choices[guess.answer],'Not established');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
