import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './certification.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('every Bell mixture agrees with projector and Pauli traces',()=>{
  for(const v of all()){
    const p=+v.p,r=out(v),d=(1-p)/4;
    const matrix=[[d+p/2,0,0,p/2],[0,d,0,0],[0,0,d,0],[p/2,0,0,d+p/2]];
    const F=(matrix[0][0]+matrix[0][3]+matrix[3][0]+matrix[3][3])/2;
    close(+r['Bell fidelity'],F); close(+r.XX,matrix[0][3]+matrix[3][0]); close(+r.YY,-matrix[0][3]-matrix[3][0]);
    close(+r.ZZ,matrix[0][0]-matrix[1][1]-matrix[2][2]+matrix[3][3]);close(+r['Witness expectation'],.5-F);
    assert.equal(r['Witness certifies entanglement?'],F>.5?'Yes':'No');
  }
  assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
