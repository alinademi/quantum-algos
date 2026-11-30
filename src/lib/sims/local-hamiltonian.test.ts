import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './local-hamiltonian.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('Bell spectrum and product expectation',()=>{for(const v of all()){const l=+v.lambda,e={'phi+':0,'phi-':l,'psi+':1,'psi-':1+l,'00':l/2}[v.s]!,r=out(v);close(+r['Mean energy'],e);assert.equal(+r['Ground energy'],0);assert.equal(+r.Gap,Math.min(1,l));}assert.equal(guess.choices[guess.answer],'0');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
