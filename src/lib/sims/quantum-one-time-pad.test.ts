import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './quantum-one-time-pad.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('each Pauli key axis sign and ensemble',()=>{const signs:Record<string,number[]>={'00':[1,1,1],'01':[-1,-1,1],'10':[1,-1,-1],'11':[-1,1,-1]};for(const v of all()){const i=['x','y','z'].indexOf(v.state),r=out(v),expected=[0,0,0];expected[i]=signs[v.key][i];assert.equal(r['Encrypted Bloch vector'],expected.join(', '));assert.equal(r['Without key'],'0, 0, 0');const start=[0,0,0];start[i]=1;assert.equal(r['Decrypted Bloch vector'],start.join(', '));}assert.equal(guess.choices[guess.answer],'0, 0, 0');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
