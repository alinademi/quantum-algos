import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './one-shot-entropies.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('independent guess probabilities, Rényi formulas, entropy order',()=>{
 for(const v of all()){
  const p=+v.p,r=out(v),a=[p,1-p],g=a.reduce((s,x)=>s>x?s:x,0),h=a.filter(x=>x).reduce((s,x)=>s+x*Math.log2(1/x),0);
  close(+r['Best guessing probability'],g);close(2**(-Number(r['Min-entropy'])),g);close(+r['Shannon entropy'],h);
  close(2**Number(r['Max-entropy']),1+2*Math.sqrt(p*(1-p)),1e-8);
  assert.ok(+r['Min-entropy']<=+r['Shannon entropy']+1e-9&&+r['Shannon entropy']<=+r['Max-entropy']+1e-9);
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
