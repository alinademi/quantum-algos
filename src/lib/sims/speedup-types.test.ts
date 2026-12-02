import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './speedup-types.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('every setting matches independent integer counts',()=>{for(const v of all()){const n=+v.n,q=+v.q,r=out(v),N=1<<n;assert.equal(+r['Item count'],N);assert.equal(+r['Input length (bits)'],n);assert.equal(r['Quadratic query proxies'],N+' vs '+Math.sqrt(N));assert.equal(r['Other polynomial proxies'],n*n*n+' vs '+n);assert.equal(r['Exponential vs linear proxies'],N+' vs '+n);assert.equal(r['No-saving example'],n+' vs '+n);assert.match(r['Growth, not one size'],/compare increasing n/);assert.equal(+r['Quantum modeled cost'],q*Math.sqrt(N));assert.equal(+r['Classical modeled cost'],N);assert.equal(r['Lower modeled cost'],N<q*Math.sqrt(N)?'Classical':N===q*Math.sqrt(N)?'Equal':'Quantum');}assert.equal(guess.choices[guess.answer],'Classical');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
