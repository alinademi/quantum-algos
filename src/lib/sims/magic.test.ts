import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './magic.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('density matrix Pauli expectations and facet inequalities for all noisy states',()=>{
 for(const v of all()){
  const r=+v.r,re=r*Math.cos(Math.PI/4)/2,im=-r*Math.sin(Math.PI/4)/2,vec=[2*re,-2*im,0],o=out(v);
  o['Bloch vector'].split(', ').map(Number).forEach((x,i)=>close(x,vec[i]));
  const normals=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x,y,z]))),facet=Math.max(...normals.map(n=>n.reduce((a,x,i)=>a+x*vec[i],0)));
  close(+o['Octahedron sum'],facet);close(+o['Boundary T fraction'],1/Math.hypot(1,1));assert.equal(o['Free stabilizer mixture?'],facet<=1?'Yes':'No');assert.equal(o['Outside free hull?'],facet>1?'Yes':'No');
 }
 assert.equal(guess.choices[guess.answer],'No');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
