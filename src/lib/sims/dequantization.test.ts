import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './dequantization.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('sample probabilities from explicit matrix',()=>{for(const v of all()){const a=[...v.u].map(i=>[...v.v].map(j=>+i*+j)),weights=a.map(row=>row.reduce((s,x)=>s+x*x,0)),norm=weights.reduce((s,x)=>s+x,0),r=out(v);for(let i=0;i<3;i++)close(+r['Row '+i+' probability'],weights[i]/norm);close(+r['Entry (2,1) probability'],a[2][1]**2/norm);const maxima=weights.map((w,i)=>w===Math.max(...weights)?i:-1).filter(i=>i>=0);assert.equal(r['Most likely row'],maxima.length>1?'Tie':String(maxima[0]));}assert.equal(guess.choices[guess.answer],'9/14');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
