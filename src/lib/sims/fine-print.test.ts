import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './fine-print.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('independent integer cost totals',()=>{for(const v of all()){const N=1<<+v.n,c=N+1,q=+v.setup+Math.sqrt(N)*+v.q+1,r=out(v);assert.equal(+r['Classical cost'],c);assert.equal(+r['Quantum cost'],q);assert.equal(r['Lower cost'],c<q?'Classical':c>q?'Quantum':'Equal');}assert.equal(guess.choices[guess.answer],'Classical');assert.equal(out({n:'16',setup:'0',q:'500000'})['Lower cost'],'Classical');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
