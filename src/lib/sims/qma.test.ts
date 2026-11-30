import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './qma.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('inverse Bell gates',()=>{for(const v of all()){const s=1/Math.SQRT2,w=v.w==='bell'?[s,0,0,s]:v.w==='minus'?[s,0,0,-s]:v.w==='zero'?[1,0,0,0]:[0,1,0,0];const after=[w[0],w[1],w[3],w[2]],amp=(after[0]+after[2])/Math.SQRT2,p=v.instance==='yes'?amp**2:0,r=out(v);close(+r['Acceptance probability'],p);assert.equal(r['Passes completeness threshold'],p>=2/3?'Yes':'No');}assert.equal(guess.choices[guess.answer],'Yes');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
