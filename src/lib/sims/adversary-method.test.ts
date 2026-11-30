import test from 'node:test';
import assert from 'node:assert/strict';
import { c } from '../quantum.ts';
import { hermitianEigenvalues } from './channels.ts';
import { mathLab, guess } from './adversary-method.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('star eigenvector check',()=>{for(const v of all()){const n=+v.n,r=out(v);const G=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>c((i===0)!==(j===0)?(v.w==='uniform'?1:Math.max(i,j)):0)));const norm=(M:typeof G)=>Math.max(...hermitianEigenvalues(M).map(Math.abs));const s=norm(G);const masked=Math.max(...Array.from({length:n},(_,k)=>norm(G.map((row,i)=>row.map((x,j)=>(i===0&&j===k+1)||(j===0&&i===k+1)?x:c(0))))));close(+r['Star norm'],s,1e-7);close(+r['Largest masked norm'],masked);close(+r.Ratio,s/masked,1e-8);}assert.equal(guess.choices[guess.answer],'2');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
