import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './discord.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('joint outcome table yields classical mutual information, density spectrum gives total',()=>{
 for(const v of all()){
  const t=+v.angle*Math.PI/180,r=out(v),states=[[1,0],[Math.cos(t),Math.sin(t)]],basis=v.basis==='Z'?[[1,0],[0,1]]:[[Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2]];
  const table=states.map(s=>basis.map(m=>.5*(s[0]*m[0]+s[1]*m[1])**2)),marg=basis.map((_,j)=>table[0][j]+table[1][j]);let J=0;for(const row of table)row.forEach((x,j)=>{if(x>0)J+=x*Math.log2(x/(.5*marg[j]));});
  const det=Math.sin(t)**2/4,l=(1+Math.sqrt(Math.max(0,1-4*det)))/2,I=[l,1-l].filter(x=>x>0).reduce((s,x)=>s-x*Math.log2(x),0);
  close(+r['Total mutual information'],I);close(+r['Classical information from chosen measurement'],J);close(+r['Fixed-measurement gap (upper bound on discord)'],I-J);assert.ok(I>=J-1e-9);assert.equal(r['Entangled?'],'No');
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
