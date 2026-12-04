import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './quantum-thermo.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('entropy loss with natural logarithms, known SI Boltzmann constant and scaling',()=>{
 for(const v of all()){
  const T=+v.T,p=+v.p,n=+v.n,r=out(v),s=[p,1-p].filter(x=>x>0).reduce((a,x)=>a-x*Math.log(x),0),q=1.380649e-23*T*n*s;
  close(+r['Initial entropy (bits)'],n*s/Math.LN2);
  close(+r['Heat lower bound (J)'],q,Math.max(1e-30,Math.abs(q)*1e-9));
  close(+r['Fair one-bit scale kBT ln 2 (J)'],1.380649e-23*T*Math.log(2),1e-30);
 }
 // independent: h2(3/4) from natural logs
 const h=-(.75*Math.log(.75)+.25*Math.log(.25))/Math.LN2;assert.equal(Math.round(100*h),81);
 assert.equal(guess.choices[guess.answer],'81% of the fair-bit cost');
});
test('already certain independent bits have exactly zero ideal heat bound at every temperature and count',()=>{
 for(const v of all().filter(v=>v.p==='0'||v.p==='1')){
  const r=out(v);
  assert.equal(+r['Initial entropy (bits)'],0);
  assert.equal(+r['Heat lower bound (J)'],0);
 }
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
