import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './randomized-benchmarking.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('apply repeated depolarization to a Z signal and recover average fidelity',()=>{
 for(const v of all()){
  const f=+v.f,m=+v.m,vis=+v.v,r=out(v);let z=vis;for(let i=0;i<m;i++)z*=f;
  close(+r['Survival at m'],(1+z)/2);close(+r['Survival at m+1'],(1+z*f)/2);close(+r['Recovered decay parameter f'],f);
  close(+r['Average Clifford gate infidelity'],1-(1+f)/2);
  assert.ok(+r['Survival at m']>=+r['Survival at m+1']-1e-9);
 }
 assert.equal(guess.choices[guess.answer],'1%');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
