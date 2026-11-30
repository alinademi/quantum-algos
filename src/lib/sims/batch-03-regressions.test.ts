import test from 'node:test';
import assert from 'node:assert/strict';
import {c} from '../quantum.ts';
import * as bell from './bell-test.ts';
import * as mz from './mach-zehnder.ts';
import * as zeno from './quantum-zeno.ts';
import * as bomb from './bomb-tester.ts';
import * as measurement from './measurement.ts';
import * as bloch from './bloch.ts';
import * as phase from './phase.ts';
import * as multi from './multi-qubit.ts';

test('orthogonal Bell dials have impossible equal outcomes, even at uniform draw zero', ()=>{
  assert.deepEqual(bell.joint(0,90),[0,0.5,0.5,0]);
  assert.deepEqual(bell.joint(17,17),[0.5,0,0,0.5]);
  const r=bell.player('quantum',{a:[0,0],b:[90,90]})(()=>0);
  assert.notEqual(r.a,r.b);
});
test('near-dark Mach-Zehnder probabilities are not clamped', ()=>{
  const v=1-1e-13, expected=(1-v)/2;
  assert.ok(mz.chances(0,v)[1]>0);
  assert.ok(Math.abs(mz.chances(0,v)[1]-expected)<1e-20);
  assert.equal(mz.chances(0,1)[1],0);
  assert.equal(mz.chances(180,1)[0],0);
});
test('exact Zeno turns and tiny genuine transition probabilities', ()=>{
  assert.deepEqual(zeno.run(1,()=>0,2*Math.PI),[0]);
  assert.deepEqual(zeno.run(2,()=>0,2*Math.PI),[1,0]);
  assert.ok(zeno.flipChance(1,1e-8)>0);
  assert.equal(zeno.endOneChance(1,1e-8), 2.5000000000000003e-17);
});
test('unbalanced bomb endpoints and no conclusive outcome', ()=>{
  const [u,v]=bomb.splitters(1);
  assert.deepEqual(bomb.mzOdds('live',u,v),[1,0,0]);
  assert.throws(()=>bomb.resendSafe([0,1,0]),RangeError);
  assert.equal(bomb.zenoShot('dud',1,()=>0),2);
});
test('reject malformed measurement states, runs and tallies', ()=>{
  assert.throws(()=>measurement.born([c(1),c(1)]),RangeError);
  assert.throws(()=>measurement.run([c(1),c(0)],'same',()=>0,0),RangeError);
  assert.throws(()=>measurement.tally([[]]),RangeError);
});
test('tiny nonzero amplitude still has a relative phase', ()=>{
  const s=[c(1),c(0,1e-10)];
  assert.equal(bloch.angles(s).phi,90);
  assert.equal(phase.relativeDeg(s),90);
  assert.ok(bloch.odds(1e-8,90)[1]>0);
  assert.equal(bloch.percents(5e-13)[0],'under 1%');
});
test('slider model is normalized and agrees with independent trigonometric oracle', ()=>{
  for(let r=0;r<=360;r++){
    const [p,q]=phase.sliderOdds(r);
    assert.equal(p+q,1);
    assert.ok(Math.abs(p-(1+Math.cos(r*Math.PI/180))/2)<1e-12);
  }
});
test('fair product measurement at exact 0.5 draw uses non-one branch', ()=>{
  assert.equal(multi.probOne('+'),0.5);
  assert.deepEqual(multi.measureAll([[0.5]],['+']),[[0]]);
});
