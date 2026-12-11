import assert from 'node:assert/strict';
import {mathLab,guess} from '../../../src/lib/sims/blind-qc.ts';
import {runMathLab,defaults} from '../../../src/lib/sims/math-lab.ts';
const mod=x=>(x%360+360)%360;
const grid=Array.from({length:8},(_,j)=>45*j);
let corrections=0, masks=0, cases=0, invalid=0;
for(const phi of grid)for(const x of [0,1])for(const z of [0,1]){
  const corrected=mod((-1)**x*phi+180*z);assert(grid.includes(corrected));corrections++;
}
for(const phi of grid){
  const byAngle=new Map(grid.map(d=>[d,[]]));
  for(const theta of grid)for(const r of [0,1]){
    byAngle.get(mod(phi+theta+180*r)).push(theta);masks++;
  }
  for(const ts of byAngle.values()){
    assert.equal(ts.length,2);assert.equal(mod(ts[1]-ts[0]),180);
    for(const f of [Math.cos,Math.sin])assert(Math.abs(ts.reduce((s,t)=>s+f(t*Math.PI/180)/2,0))<1e-12);
  }
}
const off=new Set(grid.flatMap(t=>[0,1].map(r=>mod(22.5+t+180*r))));
assert(off.size===8&&grid.every(d=>!off.has(d)));
for(const phi of [0,45,90,135])for(const theta of grid)for(const r of [0,1]){
  const delta=mod(phi+theta+180*r),first=mod(delta-phi),second=mod(first+180);
  assert.deepEqual(runMathLab(mathLab,{phi:String(phi),theta:String(theta),r:String(r)}).map(x=>x.value),[String(delta),[first,second].join(', '),'0, 0, 0','0.125']);cases++;
}
const d=defaults(mathLab);
for(const c of mathLab.controls){assert.throws(()=>runMathLab(mathLab,{...d,[c.key]:'INVALID'}));invalid++;const m={...d};delete m[c.key];assert.throws(()=>runMathLab(mathLab,m));invalid++}
assert.throws(()=>runMathLab(mathLab,{...d,extra:'0'}));invalid++;
assert.throws(()=>runMathLab(mathLab,{...d,phi:'22.5'}));invalid++;
assert.equal(guess.choices[guess.answer],'315');
console.log({corrections,masks,cases,invalid,guess:'315'});
