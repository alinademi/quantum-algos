import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { guess } from './circuits.ts';

import { checkLabs,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['cnot', 'circuits']);
test('CNOT creates a Bell pair and the order of a circuit matters',()=>{
 const bell=[q.c(Math.SQRT1_2),q.c(0),q.c(0),q.c(Math.SQRT1_2)];
 state(run('cnot')[1].state!,bell);state(last('circuits').state!,bell);
 state(last('circuits',{order:'CNOT then H'}).state!,g.product('+','0'));
});
test('whole circuit readout uses independent product in reverse order',()=>{const target=q.matMul(g.control(q.X),q.kron(q.H,q.I));const rows=last('circuits').rows!.filter(r=>r.label.startsWith('Whole circuit'));assert.deepEqual(rows.map(r=>r.value),g.matrixRows(target).map(r=>r.value));});

test('all offered circuit products match their explicit matrix equations',()=>{const cx=g.control(q.X),h=q.kron(q.H,q.I),rz=q.kron(q.RZ(Math.PI/2),q.I);for(const [order,target] of [['H then CNOT',q.matMul(cx,h)],['CNOT then H',q.matMul(h,cx)],['H then RZ then CNOT',q.matMul(cx,q.matMul(rz,h))]] as const){const rows=last('circuits',{order}).rows!.filter(r=>r.label.startsWith('Whole circuit'));assert.deepEqual(rows.map(r=>r.value),g.matrixRows(target).map(r=>r.value));for(const input of g.bits(2))state(last('circuits',{order,start:input}).state!,q.matVec(target,g.bstate(input)));}});

test('circuit endpoints have separately derived amplitudes and Guess answer',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(const order of ['H then CNOT','CNOT then H','H then RZ then CNOT']){
  const expected=Array.from({length:4},()=>q.c(0));
  for(let j=0;j<2;j++){
   const sign=a&&j?-1:1, index=2*j+(order==='CNOT then H'?(a^b):(b^j));
   expected[index]=order==='H then RZ then CNOT'?q.c(sign/2,sign*(2*j-1)/2):q.c(sign*Math.SQRT1_2);
  }
  const result=last('circuits',{start:String(a)+String(b),order}).state!;
  state(result,expected);
  result.forEach((z,i)=>{if(expected[i].re===0&&expected[i].im===0)assert.equal(q.abs2(z),0);});
 }
 assert.equal(guess.choices[guess.answer],'50%');
});
