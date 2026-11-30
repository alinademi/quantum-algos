import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './private-capacity.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('joint outcome information and erasure-channel capacity inequalities',()=>{
 for(const v of all()){
  const e=+v.e,r=out(v),I=(survive:number)=>{let s=0;for(const x of [0,1])for(const y of [0,1,2]){const p=y===2?.5*(1-survive):x===y?.5*survive:0;if(p)s+=p*Math.log2(p/(.5*(y===2?1-survive:.5*survive)));}return s;};
  const b=I(1-e),env=I(e);close(+r['I(X:B)'],b);close(+r['I(X:E)'],env);close(+r['Private information difference'],b-env);
  const expected=[0,.5,1].map(p=>Math.max(0,(1-2*e)*(p===.5?1:0))).reduce((a,b)=>Math.max(a,b),0);
  close(+r['Unassisted private capacity'],expected);close(+r['Unassisted quantum capacity'],expected);close(+r['Unassisted classical capacity'],b);close(+r['Achievable two-way key rate'],b);
  assert.ok(expected<=b+1e-9);
 }
 assert.equal(guess.choices[guess.answer],'1/2 bit/use');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
