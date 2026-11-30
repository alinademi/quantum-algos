import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './verification.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('enumerate every eight-slot trap subset',()=>{for(const v of all()){const t=+v.t,k=+v.k,bad=(1<<k)-1;let n=0,hit=0;for(let m=0;m<256;m++)if(m.toString(2).split('1').length-1===t){n++;if(m&bad)hit++;}const r=out(v);close(+r['Detection probability'],hit/n);close(+r['Miss probability'],1-hit/n);}assert.equal(guess.choices[guess.answer],'More likely');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
