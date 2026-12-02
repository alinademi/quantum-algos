import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './limits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  return [2,3,4].flatMap(n=>Array.from({length:2**n},(_,s)=>({n:String(n),s:String(s)})));
}
test('all masks and qubit settings: character orthogonality',()=>{for(const v of all()){const n=+v.n,s=+v.s,N=1<<n,r=out(v);close(+r['Z probability per string'],1/N);let total=0;for(let x=0;x<N;x++){const p=+r['Z probability '+x.toString(2).padStart(n,'0')];close(p,1/N);total+=p;}close(total,1);assert.equal(r['Hadamard output'],s.toString(2).padStart(n,'0'));close(+r['Ideal success'],1);assert.equal(+r['Number of encoded bits'],n);}assert.equal(guess.choices[guess.answer],'1/8');});
test('rejects settings outside the listed options',()=>{
  for(const s of ['-1','1.5','4','16','NaN',''])assert.throws(()=>runMathLab(mathLab,{n:'2',s}),InputError);
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
