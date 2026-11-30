import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './classical-capacity.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('mutual information from full joint distribution of bit and erasure flag',()=>{
 for(const v of all()){
  const e=+v.e,r=out(v),joint=[[.5*(1-e),0,.5*e],[0,.5*(1-e),.5*e]],marg=[.5*(1-e),.5*(1-e),e];let I=0;
  for(const x of joint)x.forEach((p,j)=>{if(p)I+=p*Math.log2(p/(.5*marg[j]));});
  close(+r['Mutual information (bits/use)'],I);close(+r['Classical capacity (bits/use)'],I);close(+r['Conditional message entropy (bits)'],1-I);
  assert.ok(I>=0&&I<=1);
 }
 assert.equal(guess.choices[guess.answer],'3/4 bit/use');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
