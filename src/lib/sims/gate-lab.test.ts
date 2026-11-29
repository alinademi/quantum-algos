import test from 'node:test';
import assert from 'node:assert/strict';
import { basis } from '../quantum.ts';
import { sequence,product,ket,gate,describeState,stateDistribution,choice,defaults,measurementDistribution,stepDistribution,readoutLabel,distribution } from './gate-lab.ts';
test('every circuit step retains the selected explicit start and carries its gate index',()=>{
 const steps=sequence(product('+','0'),[gate('X'),gate('X')]);
 assert.equal(steps[0].start,'|+⟩ |0⟩');
 assert.equal(steps[2].start,steps[0].start);
 assert.equal(steps[1].title,steps[2].title);
 assert.equal(steps[1].diagram?.current,0);
 assert.equal(steps[2].diagram?.current,1);
 assert.match(steps[1].note,/Started as \|\+⟩ \|0⟩/);
 assert.equal(describeState(ket('−i')),'|−i⟩');
 const d=stateDistribution(steps[1].state!);
 assert.ok(Math.abs(d.p.reduce((a,b)=>a+b,0)-1)<1e-12);
});

test('conditional controls keep their default value and declare when relevant',()=>{const c=choice('angle','Angle',['90','0'],v=>v.mode==='P');assert.equal(c.active?.({mode:'X'}),false);assert.equal(c.active?.({mode:'P'}),true);assert.equal(defaults({controls:[c],run:()=>[]}).angle,'90');});

test('partial readout marginalizes unmeasured wires and preserves listed wire order',()=>{
 const s=sequence(product('+','1','0'),[],undefined,undefined,[1,0])[0];
 const d=stepDistribution(s)!;
 assert.deepEqual(d.labels,['00','01','10','11']);
 assert.ok(Math.abs(d.p[2]-.5)<1e-12 && Math.abs(d.p[3]-.5)<1e-12);
 assert.equal(d.p[0]+d.p[1],0);
 assert.equal(stepDistribution(s,true)!.p.length,8);
 assert.match(readoutLabel(s),/q1, q0/);
 assert.match(readoutLabel(s,true),/Hypothetical all-wire/);
 assert.deepEqual(measurementDistribution(basis(3,5),[2,1]).p,[0,0,1,0]);
 assert.throws(()=>measurementDistribution(basis(2,0),[0,0]));
});

test('explicit measurement outcomes identify physical measured wires',()=>{const s=distribution('Read helper','Measure helper only',['0','1'],[.3,.7],undefined,[2]);assert.match(readoutLabel(s),/q2/);assert.deepEqual(stepDistribution(s)?.p,[.3,.7]);});
