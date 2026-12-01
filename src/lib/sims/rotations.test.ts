import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,state,matrix,phase } from './gate-lab-checks.ts';
await checkLabs(['rotations']);
test('rotations have spinor 2π sign and 4π period; positive Y acts toward +X',()=>{
 for(const a of ['X','Y','Z'])matrix(g.rotation(a,360).matrix,phase(q.I,Math.PI));
 state(g.apply(g.ket('0'),g.rotation('Y',90)),q.plus());
 state(g.apply(g.ket('0'),g.rotation('X',90)),[q.c(Math.SQRT1_2),q.c(0,-Math.SQRT1_2)]);
});
test('half turns equal -i Pauli and 720 degrees is exactly identity',()=>{for(const a of ['X','Y','Z']){matrix(g.rotation(a,180).matrix,phase(g.G[a],-Math.PI/2));matrix(g.rotation(a,720).matrix,q.I);}});

import { lab, guess } from './rotations.ts';
import { close } from './gate-lab-checks.ts';
import assert from 'node:assert/strict';

// Direct Cartesian rotations are independent of the complex gate implementation.
test('all 25,938 combinations on the degree slider match a real-space rotation and its inverse',()=>{
 const starts:Record<string,[number,number,number]>={'0':[0,0,1],'1':[0,0,-1],'+':[1,0,0],'−':[-1,0,0],'+i':[0,1,0],'−i':[0,-1,0]};
 for(const [name,[x,y,z]] of Object.entries(starts))for(const axis of ['X','Y','Z'])for(let angle=-720;angle<=720;angle++){
  const [u,v]=[Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180)];
  const expected=axis==='X'?[x,u*y-v*z,v*y+u*z]:axis==='Y'?[u*x+v*z,y,-v*x+u*z]:[u*x-v*y,v*x+u*y,z];
  const steps=lab.run({start:name,axis,angle:String(angle)});
  q.bloch(steps[1].state!).forEach((value,i)=>close(value,expected[i],3e-12));
  state(steps[2].state!,steps[0].state!);
  // The displayed odds must match half of 1 minus the independent z coordinate.
  close(q.probs(steps[1].state!)[1],(1-expected[2])/2,3e-12);
 }
 assert.equal(guess.choices[guess.answer],'+X');
});
