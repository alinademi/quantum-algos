import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './process-tomography.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('mixture of direct Pauli rotations and inversion on spanning probes',()=>{
 const vec=(s:string)=>s.split(', ').map(Number),ps=[[0,0,1],[0,0,-1],[1,0,0],[0,1,0]];
 for(const v of all()){
  const p=+v.p,vis=+v.vis,r=out(v);ps.forEach((s,i)=>vec(r['Ideal-model probe '+(i+1)+' output (X,Y,Z)']).forEach((x,j)=>close(x,vis*((1-p)*s[j]+p*s[j]*(j===0?1:-1)))));
  const t=vec(r.Translation),cols=['X','Y','Z'].map(k=>vec(r['Column '+k]));
  ps.forEach((s,i)=>t.forEach((x,j)=>close(x+s.reduce((a,k,l)=>a+k*cols[l][j],0),vec(r['Ideal-model probe '+(i+1)+' output (X,Y,Z)'])[j])));
  close(cols[0][0],vis);close(cols[1][1],vis*(1-2*p));close(cols[2][2],vis*(1-2*p));t.forEach(x=>close(x,0));
 }
 assert.equal(guess.choices[guess.answer],'Unchanged');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
