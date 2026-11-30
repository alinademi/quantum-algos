import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './noise-limits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('iterate the four probabilities layer by layer',()=>{for(const v of all()){let q=[1,0,0,0];for(let i=0;i<+v.L;i++)q=q.map(x=>(1-+v.p)*x+ +v.p/4);const r=out(v);close(+r['Marked outcome probability'],q[0]);close(+r['Other outcome probability'],q[1]);close(+r['TV from uniform'],q.reduce((s,x)=>s+Math.abs(x-.25),0)/2);close(+r['Remaining ideal weight'],q[0]-q[1]);}assert.equal(guess.choices[guess.answer],'No');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
