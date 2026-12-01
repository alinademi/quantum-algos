import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { gaussian,quadratureShots } from './cv-model.ts';

import { checkLabs,close,matrix } from './gate-lab-checks.ts';
await checkLabs(['cv-model']);
test('Gaussian rotations preserve covariance determinant and Heisenberg bound; displacement does not change variance',()=>{
 for(const r of [0,.3,.7,1])for(const t of [0,.7,Math.PI/2,2.1]){
  const a=gaussian(r,t,2),b=gaussian(r,t,0);
  const O=[[q.c(Math.cos(t)),q.c(-Math.sin(t))],[q.c(Math.sin(t)),q.c(Math.cos(t))]];
  const V=[[q.c(Math.exp(-2*r)/2),q.c(0)],[q.c(0),q.c(Math.exp(2*r)/2)]];
  matrix([[q.c(a.vx),q.c(a.cov)],[q.c(a.cov),q.c(a.vp)]],q.matMul(q.matMul(O,V),q.dagger(O)));
  close(a.vx*a.vp-a.cov*a.cov,.25);close(a.vx,b.vx);close(a.vp,b.vp);close(a.cov,b.cov);
  assert.ok(a.vx*a.vp>=.25-1e-9);close(Math.hypot(a.x,a.p),2);
 }
 const a=gaussian(.7,0,0);close(a.vx,Math.exp(-1.4)/2);close(a.vp,Math.exp(1.4)/2);
});
test('seeded separate quadrature measurements recover predicted Gaussian moments',()=>{const s=gaussian(.7,.5,1),a=quadratureShots(s.x,s.vx,12000,q.rng(55));const mean=a.reduce((x,y)=>x+y,0)/a.length,variance=a.reduce((x,y)=>x+(y-mean)**2,0)/a.length;close(mean,s.x,.04);close(variance,s.vx,.06);});

test('every Gaussian menu setting agrees with rotated independent axes; endpoints and shot validation',async()=>{
 const {guess,lab}=await import('./cv-model.ts');
 for(const r of [0,.3,.7,1])for(const theta of [0,45,90,135])for(const d of [0,1,2,-1]){
  const t=theta*Math.PI/180,O=[[Math.cos(t),-Math.sin(t)],[Math.sin(t),Math.cos(t)]];
  const a=gaussian(r,t,d),vx=O[0][0]**2*Math.exp(-2*r)/2+O[0][1]**2*Math.exp(2*r)/2,vp=O[1][0]**2*Math.exp(-2*r)/2+O[1][1]**2*Math.exp(2*r)/2,cov=O[0][0]*O[1][0]*Math.exp(-2*r)/2+O[0][1]*O[1][1]*Math.exp(2*r)/2;
  close(a.x,d*O[0][0]);close(a.p,d*O[1][0]);close(a.vx,vx);close(a.vp,vp);close(a.cov,cov);
  const rows=lab.run({r:String(r),theta:String(theta),d:String(d)}).at(-1)!.rows!;
  close(+rows.find(x=>x.label==='Determinant of covariance')!.value,.25,1e-6);
 }
 const a=gaussian(.7,Math.PI/2,1);assert.equal(a.x,0);assert.ok(a.cov===0);
 const u=[.5,0],shots=quadratureShots(3,4,1,()=>u.shift()!);close(shots[0],3+2*Math.sqrt(2*Math.log(2)));
 assert.deepEqual(quadratureShots(3,4,1,()=>0),[3]);
 for(const v of [-1,1,NaN,Infinity])assert.throws(()=>quadratureShots(0,1,1,()=>v));
 assert.throws(()=>quadratureShots(0,0,1,()=>.5));assert.throws(()=>quadratureShots(0,1,1.5,()=>.5));
 assert.throws(()=>gaussian(Infinity,0,0));assert.throws(()=>gaussian(1000,0,0));
 assert.equal(guess.choices[guess.answer],'x');
});
