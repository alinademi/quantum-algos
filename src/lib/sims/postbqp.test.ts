import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './postbqp.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('integer rare-event table',()=>{for(const v of all()){const N=2**+v.n,r=out(v),accept=+v.r*4;close(+r['Joint acceptance'],accept/(4*N));close(+r['Conditional acceptance'],accept/4);assert.equal(+r['Mean runs for flag'],N);close(+r['Flag probability'],1/N);}assert.equal(guess.choices[guess.answer],'256');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
