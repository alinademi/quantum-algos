import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './no-fast-forwarding.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('exact phase roots and X projection',()=>{for(const v of all()){const k=+v.k,phases=[[1,0],[0,1],[-1,0],[0,-1]],p=phases[k%4][0]**2,r=out(v);assert.equal(+r['X plus probability'],p);assert.equal(+r['Reduced time in units of π/2'],k%4);assert.equal(+r['Ideal rotation angle in units of π'],k%4);assert.equal(+r['Nonzero-angle RZ count'],k%4===0?0:1);}assert.equal(guess.choices[guess.answer],'0');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

test('Given a whole-period evolution, when calculating, then no nonzero-angle RZ is needed',()=>{for(const k of ['0','100']){const r=out({k});assert.equal(r['Nonzero-angle RZ count'],'0');assert.equal(r['X plus probability'],'1.000000000');}assert.equal(out({k:'2'})['Nonzero-angle RZ count'],'1');assert.equal(out({k:'101'})['X plus probability'],'0.000000000');});
