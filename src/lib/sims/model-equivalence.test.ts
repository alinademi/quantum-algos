import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './model-equivalence.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('independent CZ and X projection',()=>{for(const v of all()){const t=+v.a*Math.PI/180,m=+v.m,a=Math.cos(t),b=Math.sin(t),s=[a,a,b,-b].map(x=>x/Math.SQRT2),z=(s[0]+(-1)**m*s[2])/Math.SQRT2,o=(s[1]+(-1)**m*s[3])/Math.SQRT2,p=z*z+o*o,r=out(v);close(+r['Branch probability'],p);close(+r['Raw zero probability'],z*z/p);close(+r['Corrected zero probability'],(m?o*o:z*z)/p);}assert.equal(guess.choices[guess.answer],'1');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
