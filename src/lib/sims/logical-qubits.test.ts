import test from 'node:test';
import assert from 'node:assert/strict';
import { logicalResources, mathLab, guess } from './logical-qubits.ts';
import { runMathLab,defaults } from './math-lab.ts';

test('block packing and independent fault probability match separate constructions at every lab setting',()=>{
  for (const a of mathLab.controls[0].options!) for(const b of mathLab.controls[1].options!)
    for(const c of mathLab.controls[2].options!) for(const d of mathLab.controls[3].options!) {
      const physical=+a.value,cost=+b.value,locations=+c.value,p=+d.value;
      const s=logicalResources(physical,cost,locations,p);
      let count=0; while((count+1)*cost<=physical) count++;
      assert.equal(s.count,count);assert.equal(s.unused,physical-count*cost);
      if(count===0)assert.equal(s.risk,null);
      else {assert.ok(Math.abs(s.risk!-(1-(1-p)**locations))<1e-9);assert.ok(s.risk!>=0&&s.risk!<=1);}
      const rows=runMathLab(mathLab,{physical:a.value,cost:b.value,locations:c.value,rate:d.value});
      assert.equal(rows[1].value,String(count));
      if(count===0)assert.equal(rows[3].value,"No block fits");
      else assert.ok(Math.abs(Number(rows[3].value.slice(2,-1))/100-s.risk!)<5.1e-9);
    }
});
test('boundaries, worked example and guess',()=>{
  assert.equal(logicalResources(1000,50,1000,0.0001).count,20);
  assert.equal(logicalResources(50,100,0,1).count,0);
  assert.equal(logicalResources(100,200,1000,.001).risk,null);
  assert.equal(logicalResources(1,1,0,1).risk,0);
  assert.equal(logicalResources(1,1,10,0).risk,0);
  assert.equal(logicalResources(1,1,10,1).risk,1);
  for (const args of [[1,0,1,.1],[1,1,-1,.1],[1,1,1,1.1],[1.5,1,1,.1]])
    assert.throws(()=>logicalResources(args[0],args[1],args[2],args[3]));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),rate:'bad'}));
  assert.equal(guess.choices[guess.answer],'20');
});
