import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './blind-qc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('all secret pairs enumerate uniform instructions and orthogonal states',()=>{for(const v of all()){const phi=+v.phi,theta=+v.theta,r=+v.r,o=out(v),d=(phi+theta+180*r)%360;assert.equal(+o['Sent angle (degrees)'],d);const compatible:number[]=[];for(let x=0;x<360;x+=45)for(let a=0;a<2;a++)if((phi+x+180*a)%360===d)compatible.push(x);assert.equal(compatible.length,2);assert.equal(Math.abs(compatible[1]-compatible[0]),180);assert.equal(o['Conditional Bloch vector'],'0, 0, 0');assert.equal(+o['Probability of sent angle'],compatible.length/16);}assert.equal(guess.choices[guess.answer],'315');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
