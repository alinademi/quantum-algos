import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './data-processing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('enumerate probabilistic transitions and compare direct likelihood ratios',()=>{
 for(const v of all()){
  const e=+v.e,r=out(v),a=[.75,.25].map((p,i)=>(1-e)*p+e*[.75,.25][1-i]),b=[.25,.75].map((p,i)=>(1-e)*p+e*[.25,.75][1-i]);
  const D=(p:number[],q:number[])=>p.reduce((s,x,i)=>s+x*Math.log(x/q[i])/Math.LN2,0),t=a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0)/2;
  close(+r['Output P(0)'],a[0]);close(+r['Output Q(0)'],b[0]);close(+r['Before relative entropy'],D([.75,.25],[.25,.75]));close(+r['After relative entropy'],D(a,b));close(+r['After trace distance'],t);close(+r['Optimal success after'],(1+t)/2);
  assert.ok(+r['After relative entropy']<=+r['Before relative entropy']+1e-9);assert.ok(t<=.5+1e-9);
 }
 assert.equal(guess.choices[guess.answer],'No');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
