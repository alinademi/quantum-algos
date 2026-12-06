import assert from 'node:assert/strict';
import {runMathLab,defaults} from '../../src/lib/sims/math-lab.ts';
const ids=['css-codes','subsystem-codes','surface-code','threshold','concatenated-codes','fault-tolerance','transversal-gates','lattice-surgery','magic-states','color-codes'];
let total=0,invalid=0,nrows=0;
for(const id of ids){
 const {mathLab}=await import('../../src/lib/sims/'+id+'.ts');
 const d=defaults(mathLab);
 let cases=mathLab.controls.reduce((a,c)=>a.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value}))),[{}]);
 for(const v of cases){
  const rows=runMathLab(mathLab,v);
  assert(rows.length>0);assert.equal(new Set(rows.map(r=>r.label)).size,rows.length);
  for(const r of rows){assert(typeof r.label==='string'&&r.label.length);assert(typeof r.value==='string'&&r.value.length);assert(!/\bNaN\b|\bundefined\b|\bInfinity\b/.test(r.value));nrows++}
 }
 let bad=0;for(const c of mathLab.controls){assert.throws(()=>runMathLab(mathLab,{...d,[c.key]:'INVALID'}));const m={...d};delete m[c.key];assert.throws(()=>runMathLab(mathLab,m));bad+=2}
 assert.throws(()=>runMathLab(mathLab,{...d,extra:'0'}));bad++;
 total+=cases.length;invalid+=bad;console.log(id,cases.length,bad);
}
console.log('All menu output shape and contract checks:',total,'settings',nrows,'rows',invalid,'invalid/missing/extra');
