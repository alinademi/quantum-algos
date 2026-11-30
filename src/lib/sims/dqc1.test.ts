import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './dqc1.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('average independent control outcomes',()=>{for(const v of all()){const d=2**+v.n,t=+v.phase*Math.PI/180,r=out(v);let px=0,py=0;for(let x=0;x<d;x++){const a=x===d-1?t:0;px+=Math.cos(a/2)**2/d;py+=(1+Math.sin(a))/2/d;}close(+r['X plus probability'],px);close(+r['Y plus probability'],py);close(+r['Real trace'],2*px-1);close(+r['Imaginary trace'],2*py-1);}assert.equal(guess.choices[guess.answer],'0.75');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
