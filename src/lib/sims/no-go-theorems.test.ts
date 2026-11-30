import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './no-go-theorems.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('explicit CNOT truth table, target marginals, pure-state overlaps',()=>{
 for(const v of all()){
  const r=out(v),p=v.state==='zero'?1:v.state==='one'?0:.5,probs=r['Output basis probabilities'].split(', ').map(Number);
  [p,0,0,1-p].forEach((x,i)=>close(probs[i],x));close(probs.reduce((a,b)=>a+b),1);
  const expected=p===.5?.5:1;close(+r['A fidelity to input, ⟨ψ|ρ_A|ψ⟩'],expected);close(+r['B fidelity to input, ⟨ψ|ρ_B|ψ⟩'],expected);assert.equal(r['Perfect copies?'],p===.5?'No':'Yes');
 }
 assert.equal(guess.choices[guess.answer],'No');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
