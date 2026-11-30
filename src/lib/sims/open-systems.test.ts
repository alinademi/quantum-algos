import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './open-systems.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('composed amplitude-damping and phase-flip channels match master-equation solution',()=>{
 for(const v of all()){
  const t=+v.t,g=+v.gamma,r=out(v),a=1-Math.exp(-t/2),z=(1-Math.exp(-g*t))/2;
  const population=(1-a)/2,coh=Math.sqrt(1-a)*(.5-z),rho=[[.5+a/2,coh],[coh,population]],purity=rho.flat().reduce((s,x)=>s+x*x,0);
  close(+r['Excited probability'],population);close(+r['Off-diagonal magnitude'],Math.abs(coh));close(+r.Purity,purity);close(+r['Density matrix trace'],1);
  close(+r.T2,1/(.25+g));assert.ok(rho[0][0]*rho[1][1]>=coh*coh-1e-12);assert.ok(purity>=.5-1e-12&&purity<=1+1e-12);
 }
 assert.equal(guess.choices[guess.answer],'4 time units');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
