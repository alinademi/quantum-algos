import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './holevo-bound.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('average density determinant and trace-distance discrimination independently',()=>{
 for(const v of all()){
  const t=+v.angle*Math.PI/180,r=out(v),x=Math.cos(t),y=Math.sin(t),det=(1+x*x)*y*y/4-(x*y/2)**2,l=(1+Math.sqrt(Math.max(0,1-4*det)))/2;
  const ent=(s:number[])=>s.filter(x=>x>0).reduce((a,x)=>a-x*Math.log2(x),0);
  const px=(1+Math.sqrt(((1-x*x)/2+y*y/2)**2+(-x*y)**2))/2; // trace norm of difference: eigenvalues ±√((1−x²)²+(xy)²)
  close(+r['Holevo χ'],ent([l,1-l]));close(+r['Helstrom correct guess probability'],px);close(+r['Helstrom mutual information'],1-ent([px,1-px]));
  assert.ok(+r['Helstrom mutual information']<=+r['Holevo χ']+1e-9);assert.ok(+r['Holevo χ']<=1+1e-9);
 }
 assert.equal(guess.choices[guess.answer],'No');
});
test('non-commuting pairs: Helstrom information stays strictly below chi',()=>{
  for(const a of ['30','45','60']){const r=out({angle:a});assert.ok(+r['Helstrom mutual information']<+r['Holevo χ']-1e-3);}
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
