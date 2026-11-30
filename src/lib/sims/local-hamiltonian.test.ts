import test from 'node:test';
import assert from 'node:assert/strict';
import { I, X, Z, kron, c, matVec, inner, normalize } from '../quantum.ts';
import { hermitianEigenvalues } from './channels.ts';
import { mathLab, guess } from './local-hamiltonian.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('Bell spectrum and product expectation',()=>{for(const v of all()){const l=+v.lambda,ii=kron(I,I),zz=kron(Z,Z),xx=kron(X,X),h=ii.map((row,i)=>row.map((x,j)=>c((x.re-zz[i][j].re+l*(x.re-xx[i][j].re))/2)));const ev=hermitianEigenvalues(h).sort((a,b)=>a-b);const w=normalize(({'phi+':[1,0,0,1],'phi-':[1,0,0,-1],'psi+':[0,1,1,0],'psi-':[0,1,-1,0],'00':[1,0,0,0]}[v.s]!).map(x=>c(x)));const r=out(v);close(+r['Mean energy'],inner(w,matVec(h,w)).re);close(+r['Ground energy'],ev[0]);close(+r.Gap,ev[1]-ev[0]);}assert.equal(guess.choices[guess.answer],'0');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
