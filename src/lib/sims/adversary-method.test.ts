import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './adversary-method.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('star eigenvector check',()=>{for(const v of all()){const n=+v.n,w=Array.from({length:n},(_,i)=>v.w==='uniform'?1:i+1),r=out(v),s=+r['Star norm'];close(w.reduce((a,x)=>a+x*(x/s),0),s,1e-7);assert.equal(+r['Largest masked norm'],Math.max(...w));close(+r.Ratio,s/Math.max(...w),1e-8);}assert.equal(guess.choices[guess.answer],'2');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
