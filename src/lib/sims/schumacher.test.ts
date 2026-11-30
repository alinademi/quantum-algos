import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './schumacher.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('enumerate bit strings to verify dimension and probability for every setting',()=>{
 for(const v of all()){
  const p=+v.p,n=+v.n,r=out(v);let d=0,mass=0;const counts=new Set<number>();
  for(let x=0;x<2**n;x++){const k=x.toString(2).replaceAll('0','').length;if(Math.abs(k-n*p)<=.15*n+1e-10){d++;mass+=p**k*(1-p)**(n-k);counts.add(k);}}
  assert.equal(+r['Typical subspace dimension'],d);assert.equal(+r['Full space dimension'],2**n);close(+r['Retained probability mass'],mass,1e-8);
  assert.equal(r['Retained counts of symbol 1'],[...counts].sort((a,b)=>a-b).join(', '));assert.equal(+r['Qubits for this frequency-window subspace'],Math.ceil(Math.log2(d)));
  assert.ok(mass<=1+1e-8&&mass>=0);close(+r['Asymptotic entropy rate'],[p,1-p].filter(x=>x>0).reduce((s,x)=>s-x*Math.log2(x),0));
 }
 assert.equal(guess.choices[guess.answer],'No');
 // independent count for p=1/2, n=8: window |k-4|<=1.2 keeps k=3,4,5
 let dim=0;for(const k of [3,4,5])dim+=[1,8,28,56,70,56,28,8,1][k];
 assert.equal(dim,182);assert.equal(Math.ceil(Math.log2(dim)),8);assert.equal(+out({p:'0.5',n:'8'})['Typical subspace dimension'],182);
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

test('pure source: fixed frequency-window size differs from optimal zero-qubit rate',()=>{
 for(const p of ['0','1']){
  const r=out({p,n:'8'});
  assert.equal(+r['Typical subspace dimension'],9);
  assert.equal(+r['Retained probability mass'],1);
  assert.equal(+r['Qubits for this frequency-window subspace'],4);
  assert.equal(+r['Asymptotic entropy rate'],0);
  assert.match(r['Pure source'],/Needs 0 qubits optimally/);
 }
});
