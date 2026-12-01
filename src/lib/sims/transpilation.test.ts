import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,value } from './gate-lab-checks.ts';
const {labs,last}=await checkLabs(['transpilation']);

test('placing interacting logical qubits next to each other avoids swaps and preserves their logical operation',()=>{
 const straight=last('transpilation',{placement:'q0 q1 q2'}),near=last('transpilation',{placement:'q0 q2 q1'});
 assert.equal(value(straight,'Inserted SWAPs'),2);
 assert.equal(value(near,'Inserted SWAPs'),0);
 assert.equal(value(near,'Native operations'),10);
 assert.equal(value(last('transpilation',{placement:'q0 q2 q1',opt:'No'}),'Native operations'),24);
});

test('routed lab identifies physical sites and tracks each SWAP without changing the logical output',()=>{
 for(const placement of ['q0 q1 q2','q0 q2 q1']){
  const steps=labs.transpilation.run({...g.defaults(labs.transpilation),placement,start:'0'});
  const routed=steps.filter(s=>s.state);
  const near=placement==='q0 q2 q1';
  const expected=q.basis(3,0).map((_,i)=>q.c(i===0||i===(near?6:5)?Math.SQRT1_2:0));
  const actual=routed.at(-1)!.state!;
  actual.forEach((a,i)=>assert.ok(q.abs(q.sub(a,expected[i]))<1e-10));
  assert.match(routed[0].note,/physical sites/);
  const firstCX=routed.find(s=>s.title.startsWith('CNOT'))!;
  assert.equal(firstCX.title,near?'CNOT on site 0, site 1':'CNOT on site 1, site 2');
  assert.equal(firstCX.rows!.find(r=>r.label==='Site 1 currently holds')!.value,near?'Logical q2':'Logical q0');
 }
});

test('all layouts, opt flags and inputs: independent resource table, basis signs, and schedule legality',async()=>{
 const {lab,guess}=await import('./transpilation.ts');
 for(const [placement,opt,routed,swaps,cnots,native,depth] of [
  ['q0 q1 q2','Yes',4,2,7,52,31],['q0 q1 q2','No',6,2,9,66,42],
  ['q0 q2 q1','Yes',2,0,1,10,7],['q0 q2 q1','No',4,0,3,24,21]
 ] as const)for(const start of ['0','1','+']){
  const steps=lab.run({placement,opt,start}),summary=steps.at(-1)!;
  for(const [label,n] of [['Original logical gates',4],['Inserted SWAPs',swaps],['Routed gates',routed],['CNOTs after SWAP decomposition',cnots],['Native operations',native],['Native depth',depth]] as const)assert.equal(value(summary,label),n);
  const actual=steps.filter(s=>s.state).at(-1)!.state!,index=placement==='q0 q1 q2'?5:6;
  actual.forEach((a,i)=>{const expected=start==='+'?(i===0?1:0):i===0?Math.SQRT1_2:i===index?(start==='1'?-Math.SQRT1_2:Math.SQRT1_2):0;assert.ok(Math.hypot(a.re-expected,a.im)<1e-10);if(expected===0)assert.equal(q.abs2(a),0);});
  const translated=steps.find(s=>s.title==='Translate')!.rows!;
  assert.equal(translated.length,native);
  const previous=[0,0,0];
  for(const item of translated){const m=item.value.match(/ on ([0-2](?:, [0-2])?); layer (\d+)$/)!;assert.ok(m);const wires=m[1].split(', ').map(Number),layer=Number(m[2]);assert.ok(wires.length===1||Math.abs(wires[0]-wires[1])===1);for(const w of wires){assert.ok(layer>previous[w]);previous[w]=layer;}}
  assert.equal(Math.max(...previous),depth);
 }
 assert.equal(guess.choices[guess.answer],'0');
});
