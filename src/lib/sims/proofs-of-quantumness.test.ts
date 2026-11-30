import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './proofs-of-quantumness.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('bit-by-bit parity enumerated independently',()=>{for(const v of all()){const [a,b]=v.pair==='a'?['0011','1010']:['0101','0110'],x=[...a].map((k,i)=>k===b[i]?'0':'1').join(''),p=[...x].reduce((s,k,i)=>s+Number(k)*Number(v.d[i]),0)%2,r=out(v);assert.equal(r.XOR,x);assert.equal(+r['Expected parity'],p);}assert.equal(guess.choices[guess.answer],'1');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
