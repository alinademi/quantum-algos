import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './hypothesis-testing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('enumerate every bit string to check both finite-copy errors',()=>{
 for(const v of all()){
  const n=+v.n,r=out(v);let a=0,b=0,pTotal=0,qTotal=0;
  for(let i=0;i<2**n;i++){const count=i.toString(2).split('1').length-1,accept=v.rule==='majority'?count>n/2:v.rule==='all'?count===n:count>0;
   const p=.75**count*.25**(n-count),q=.25**count*.75**(n-count);pTotal+=p;qTotal+=q;if(!accept)a+=p;else b+=q;}
  close(pTotal,1);close(qTotal,1);close(+r['False rejection α'],a);close(+r['False acceptance β'],b);close(+r['Average error (equal priors)'],(a+b)/2);
  close(+r['Stein exponent (bits/copy)'],.75*Math.log2(.75/.25)+.25*Math.log2(.25/.75));
  close(+r['Chernoff exponent (bits/copy)'],-Math.log2(Math.sqrt(.75*.25)+Math.sqrt(.25*.75)));
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
