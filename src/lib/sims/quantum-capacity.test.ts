import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './quantum-capacity.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('receiver and complementary output spectra; rate and input optimum',()=>{
 const entropy=(a:number[])=>a.filter(x=>x>0).reduce((s,x)=>s+x*Math.log2(1/x),0);
 for(const v of all()){
  const e=+v.e,p=+v.p,r=out(v),b=entropy([(1-e)*p,(1-e)*(1-p),e]),env=entropy([e*p,e*(1-p),1-e]);
  close(+r['Receiver entropy (bits)'],b);close(+r['Environment entropy (bits)'],env);close(+r['Coherent information (bits)'],b-env);
  const opt=Math.max(...[0,.5,1].map(x=>entropy([(1-e)*x,(1-e)*(1-x),e])-entropy([e*x,e*(1-x),1-e])));
  close(+r['Quantum capacity (qubits/use)'],opt);close(+r['Classical capacity (bits/use)'],1-e);
  assert.ok(+r['Quantum capacity (qubits/use)']>=0);
 }
 assert.equal(guess.choices[guess.answer],'1/2 qubit/use');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
