import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './query-model.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  return [2,3,4].flatMap(n=>Array.from({length:2**n},(_,s)=>({n:String(n),s:String(s)})));
}
test('all settings: independently known bit mask',()=>{for(const v of all()){const r=out(v),s=(+v.s).toString(2).padStart(+v.n,'0');assert.equal(r['Coordinate query answers'],s);assert.equal(r['Quantum output'],s);assert.equal(+r['Classical exact query count'],+v.n);assert.equal(+r['Coherent query count'],1);close(+r['Ideal probability'],1);}assert.equal(guess.choices[guess.answer],'1');});
test('rejects settings outside the listed options',()=>{
  for(const s of ['-1','1.5','4','16','NaN',''])assert.throws(()=>runMathLab(mathLab,{n:'2',s}),InputError);
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
