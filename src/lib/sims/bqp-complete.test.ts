import test from 'node:test';
import assert from 'node:assert/strict';
import { RY, ket0, matVec, abs2 } from '../quantum.ts';
import { mathLab, guess } from './bqp-complete.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('rotation probability via a gate acting on the zero state',()=>{for(const v of all()){const p=abs2(matVec(RY(+v.theta*Math.PI/180),ket0())[1]),r=out(v);close(+r['Acceptance probability'],p);assert.equal(r.Promise,p>=2/3?'Yes':p<=1/3?'No':'Outside promise');}assert.equal(guess.choices[guess.answer],'Yes');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
