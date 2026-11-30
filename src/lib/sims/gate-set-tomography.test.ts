import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './gate-set-tomography.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('iterate the linear map and compare the two gauge representations',()=>{
 for(const v of all()){
  const k=+v.k,n=+v.n,r=out(v);let z=.8,zp=.8*k;for(let i=0;i<n;i++){z*=.9;zp*=.9;}
  const p=.5+.3*z,pp=.5+.6/(2*k)*zp;
  close(+r['Gauge preparation'],.8*k);close(+r['Gauge readout'],.6/k);close(+r['Initial probability of 0'],p);close(+r['Gauge probability of 0'],pp);close(+r['Absolute probability difference'],0);
  assert.ok(.8*k<=1+1e-12&&.6/k<=1);assert.ok(p>=0&&p<=1);
 }
 assert.equal(guess.choices[guess.answer],'No');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
