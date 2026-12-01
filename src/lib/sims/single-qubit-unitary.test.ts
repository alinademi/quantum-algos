import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import {state} from './gate-lab-checks.ts';
import { unitaryError } from './gates.ts';
import { u, euler } from './single-qubit-unitary.ts';

import { checkLabs,close,matrix,phase } from './gate-lab-checks.ts';
const {last}=await checkLabs(['single-qubit-unitary']);
test('Euler decomposition matches general U including phase',()=>{
 for(const t of [0,.71,Math.PI])for(const p of [-2,0,.8])for(const l of [-.9,0,1.7]){
  matrix(u(t,p,l),phase(euler(t,p,l),(p+l)/2));close(unitaryError(u(t,p,l)),0);
 }
});

test('lab distinguishes equality up to phase from entrywise equality',()=>{const rows=last('single-qubit-unitary',{theta:'0',phi:'90',lambda:'90'}).rows!;close(Number(rows.find(r=>r.label==='Difference before phase correction')!.value),Math.SQRT2,1e-5);close(Number(rows.find(r=>r.label==='U vs phase-adjusted Euler (max entry error)')!.value),0);});

test('target presets agree with the named gates up to a common phase',()=>{for(const [preset,m] of Object.entries({Hadamard:q.H,X:q.X,Z:q.Z}))for(const start of g.kets){close(g.fidelity(last('single-qubit-unitary',{preset,start}).state!,q.matVec(m,g.ket(start))),1);}});

import { guess, lab } from './single-qubit-unitary.ts';
import assert from 'node:assert/strict';
// Componentwise analytic formulas, not matrix multiplication with library gates.
test('independently check both phase conventions, all entries, singular cases and periods',()=>{
 for(const t of [-2*Math.PI,-.31,0,.71,Math.PI,2*Math.PI,4*Math.PI])
 for(const p of [-2,0,.8,2*Math.PI])for(const l of [-.9,0,1.7,2*Math.PI]){
  const s=Math.sin(t/2),c=Math.cos(t/2);
  const polar=(r:number,a:number)=>({re:r*Math.cos(a),im:r*Math.sin(a)});
  matrix(euler(t,p,l),[[polar(c,-(p+l)/2),polar(-s,(l-p)/2)],[polar(s,(p-l)/2),polar(c,(p+l)/2)]]);
  matrix(u(t,p,l),[[polar(c,0),polar(-s,l)],[polar(s,p),polar(c,p+l)]]);
  // An angle increased by 2π changes the Euler matrix sign but 4π restores it.
  const expected=euler(t,p,l).map(r=>r.map(z=>({re:-z.re,im:-z.im})));
  matrix(euler(t+2*Math.PI,p,l),expected);matrix(euler(t,p+2*Math.PI,l),expected);matrix(euler(t,p,l+2*Math.PI),expected);
 }
 matrix(euler(0,.3,1.2),euler(0,.7,.8));
 matrix(euler(Math.PI,.3,1.2),euler(Math.PI,.7,1.6));
 // Controlled -I turns |+>|0> into |->|0>, unlike controlled I.
 const start=[{re:Math.SQRT1_2,im:0},{re:0,im:0},{re:Math.SQRT1_2,im:0},{re:0,im:0}];
 const actual=g.apply(start,g.op('controlled -I',g.control(euler(2*Math.PI,0,0)),0,1));
 state(actual,[start[0],start[1],{re:-Math.SQRT1_2,im:0},start[3]]);
 matrix(u(Math.PI/2,0,Math.PI),[[{re:Math.SQRT1_2,im:0},{re:Math.SQRT1_2,im:0}],[{re:Math.SQRT1_2,im:0},{re:-Math.SQRT1_2,im:0}]]);
 assert.equal(guess.choices[guess.answer],'50%');
});

test('all custom angle choices produce chronological Euler operations with the direct matrix action',()=>{
 const controls=Object.fromEntries(lab.controls.map(c=>[c.key,c.options.map(o=>o.value)]));
 // Six named states are tested componentwise against explicit Euler entries.
 const starts:Record<string,[{re:number,im:number},{re:number,im:number}]>={
  '0':[{re:1,im:0},{re:0,im:0}],'1':[{re:0,im:0},{re:1,im:0}],
  '+':[{re:Math.SQRT1_2,im:0},{re:Math.SQRT1_2,im:0}],'−':[{re:Math.SQRT1_2,im:0},{re:-Math.SQRT1_2,im:0}],
  '+i':[{re:Math.SQRT1_2,im:0},{re:0,im:Math.SQRT1_2}],'−i':[{re:Math.SQRT1_2,im:0},{re:0,im:-Math.SQRT1_2}]
 };
 const m=(a:{re:number,im:number},b:{re:number,im:number})=>({re:a.re*b.re-a.im*b.im,im:a.re*b.im+a.im*b.re});
 const s=(a:{re:number,im:number},b:{re:number,im:number})=>({re:a.re+b.re,im:a.im+b.im});
 const polar=(r:number,a:number)=>({re:r*Math.cos(a),im:r*Math.sin(a)});
 for(const [start,[a,b]] of Object.entries(starts))for(const theta of controls.theta)for(const phi of controls.phi)for(const lambda of controls.lambda){
  const [t,p,l]=[theta,phi,lambda].map(x=>Number(x)*Math.PI/180);
  const C=Math.cos(t/2),S=Math.sin(t/2);
  const expected=[s(m(polar(C,-(p+l)/2),a),m(polar(-S,(l-p)/2),b)),s(m(polar(S,(p-l)/2),a),m(polar(C,(p+l)/2),b))];
  state(lab.run({start,preset:'Custom angles',theta,phi,lambda}).at(-1)!.state!,expected);
 }
});
