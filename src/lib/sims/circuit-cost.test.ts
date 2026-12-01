import test from 'node:test';
import assert from 'node:assert/strict';
import { layers, recipes } from './circuit-cost.ts';

import { checkLabs,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['circuit-cost']);
test('circuit layers depend on occupied wires, with parallel disjoint gates',()=>{
 assert.deepEqual(layers(recipes['Parallel H and CNOT'],3),[1,1,2,2,3]);
 assert.deepEqual(layers(recipes['Serial chain'],3),[1,2,3,4]);
});
test('serial schedule changes actual layers, not circuit depth or gate count',()=>{const r='Parallel H and CNOT';const parallel=last('circuit-cost',{recipe:r,mode:'Parallel on disjoint wires'}),serial=last('circuit-cost',{recipe:r,mode:'One gate at a time'});assert.equal(value(parallel,'Depth'),3);assert.equal(value(serial,'Depth'),3);assert.equal(value(parallel,'Layers in this schedule'),3);assert.equal(value(serial,'Layers in this schedule'),5);assert.equal(value(serial,'Gate count'),5);});

test('all six schedules against independently calculated literal layers and resource counts',async()=>{
 const {lab,guess}=await import('./circuit-cost.ts');
 for(const [recipe,parallel,gates,cnots,ts,tLayers] of [
  ['Parallel H and CNOT',[1,1,2,2,3],5,2,1,1],
  ['Serial chain',[1,2,3,4],4,2,1,1],
  ['SWAP and phase',[1,2,3,1,2],5,3,2,2]
 ] as const)for(const mode of ['Parallel on disjoint wires','One gate at a time']){
  const [schedule,cost]=lab.run({recipe,mode});
  const expected=mode==='Parallel on disjoint wires'?parallel:Array.from({length:gates},(_,i)=>i+1);
  assert.deepEqual(schedule.rows!.map(r=>Number(r.value.split(' ')[1])),expected);
  for(const [label,n] of [['Width',3],['Depth',Math.max(...parallel)],['Layers in this schedule',Math.max(...expected)],['Gate count',gates],['CNOT count',cnots],['T or T† count',ts],['Layers containing T or T† in this schedule',tLayers]] as const)assert.equal(value(cost,label),n);
 }
 assert.deepEqual(layers([],3),[]);
 assert.equal(guess.choices[guess.answer],'3');
});
