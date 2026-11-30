import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './coherence-resource.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('matrix entries under Pauli Z conjugation, spectrum from determinant and monotonicity',()=>{
 const rel=(a:number)=>{const det=.25-a*a,l=(1+Math.sqrt(1-4*det))/2;return 1+[l,1-l].filter(x=>x).reduce((s,x)=>s+x*Math.log2(x),0);};
 for(const v of all()){
  const r=+v.r,e=+v.e,a=r/2,b=(1-e)*a+e*(-a),o=out(v);
  close(+o['Before l1 coherence'],2*Math.abs(a));close(+o['After l1 coherence'],2*Math.abs(b));close(+o['After off-diagonal magnitude'],Math.abs(b));
  close(+o['Before relative entropy coherence'],rel(a));close(+o['After relative entropy coherence'],rel(b));
  assert.ok(+o['After relative entropy coherence']<=+o['Before relative entropy coherence']+1e-9);
 }
 assert.equal(guess.choices[guess.answer],'1/2');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
