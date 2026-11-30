import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './bqp-vs-np.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('all settings and explicit two-dimensional Grover iteration',()=>{for(const v of all()){const N=1<<+v.n,r=out(v),j=+r['Grover phase-query budget'];let a=1/Math.sqrt(N),b=Math.sqrt((N-1)/N);let previous=a*a;for(let i=0;i<j;i++){previous=a*a;[a,b]=[(1-2/N)*a+2*Math.sqrt(N-1)/N*b,-2*Math.sqrt(N-1)/N*a+(1-2/N)*b];}close(a*a+b*b,1);close(+r['Quantum ideal success'],a*a,1e-8);assert.ok(previous<2/3&&a*a>=2/3);assert.equal(+r['Classical fixed budget'],Math.ceil(2*N/3)-1);close(+r['Classical ideal success'],(+r['Classical fixed budget']+1)/N);assert.ok(+r['Classical fixed budget']/N<2/3);}assert.equal(guess.choices[guess.answer],'256');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
