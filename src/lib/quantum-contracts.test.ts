import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from './quantum.ts';

const close=(a:number,b:number,tol=1e-13)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);

test('raw Born weights do not clip unnormalized magnitudes or round away positive support',()=>{
 const x=1+1e-13;
 assert.deepEqual(q.probs([q.c(x),q.c(0),q.c(3,4)]),[x*x,0,25]);
 assert.equal(q.probs([q.c(1e-16)])[0],1e-16*1e-16);
 assert.equal(q.probs([q.c(1.4e-162,1.4e-162)])[0],Number.MIN_VALUE);
 assert.equal(q.abs2(q.c(1.4e-162,1.4e-162)),Number.MIN_VALUE);
 assert.equal(q.probOne([q.c(1),q.c(1.4e-162,1.4e-162)],0),Number.MIN_VALUE);
 const a=q.c(1.5e-162);
 assert.equal(q.norm2([a,a,a,a]),2*Number.MIN_VALUE);
 assert.equal(q.probOne([q.c(1),a,q.c(0),a,q.c(0),a,q.c(0),a],2),2*Number.MIN_VALUE);
 assert.deepEqual(q.readoutProbs([q.c(x),q.c(1e-16),q.c(0)]),[1,1e-16*1e-16,0]);
});

test('normalize finite nonzero vectors without squaring the original scale',()=>{
 for(const x of [Number.MIN_VALUE,1e-200,1e200,Number.MAX_VALUE]){
  assert.deepEqual(q.normalize([q.c(x)]),[q.c(1)]);
  assert.deepEqual(q.normalize([q.c(-x)]),[q.c(-1)]);
  assert.deepEqual(q.normalize([q.c(0,x)]),[q.c(0,1)]);
  assert.deepEqual(q.normalize([q.c(0,-x)]),[q.c(0,-1)]);
 }
 const t=Number.MAX_VALUE, u=q.normalize([q.c(t,t),q.c(0)]);
 close(u[0].re,Math.SQRT1_2); close(u[0].im,Math.SQRT1_2); assert.deepEqual(u[1],q.c(0));
 close(q.norm2(u),1);
 const v=q.normalize([q.c(3e-200,4e-200),q.c(0)]);
 close(v[0].re,.6); close(v[0].im,.8); assert.deepEqual(v[1],q.c(0));
 const w=q.normalize([q.c(Number.MIN_VALUE,Number.MIN_VALUE)]);
 close(w[0].re,Math.SQRT1_2);close(w[0].im,Math.SQRT1_2);
 const d=q.normalize([q.c(1.5),q.c(1.5),q.c(1.5),q.c(1.5),q.c(2*Number.MIN_VALUE)]);
 assert.equal(d[4].re,Number.MIN_VALUE);
 for(const s of [[],[q.c(0)],Array(1),[q.c(1),,q.c(0)],[q.c(Infinity)],[q.c(NaN)]] as q.State[])
  assert.throws(()=>q.normalize(s),RangeError);
});

test('zero counts validate all ideal weights but never call rng',()=>{
 const noDraw=()=>{throw Error('no RNG for zero shots')};
 assert.deepEqual(q.sample([0,.3,.7],0,noDraw),[0,0,0]);
 for(const p of [[],[NaN],[Infinity],[0],[.2,.2],[-.1,1.1],Array(1),[1,,0]] as number[][]){
  assert.throws(()=>q.sample(p,0,noDraw),RangeError);
  assert.throws(()=>q.draw(p,()=>0),RangeError);
 }
});

test('normalized quantum measurement is invariant under extreme nonzero common scale',()=>{
 for(const x of [1e-200,1,1e200]){
  const s=[q.c(x),q.c(2*x)];
  assert.deepEqual(q.measureQubit(s,0,()=>.79),{result:1,state:[q.c(0),q.c(1)]});
  assert.deepEqual(q.measureQubit(s,0,()=>.81),{result:0,state:[q.c(1),q.c(0)]});
 }
 const s=[q.c(Number.MAX_VALUE),q.c(Number.MIN_VALUE)];
 assert.deepEqual(q.measureQubit(s,0,()=>0),{result:1,state:[q.c(0),q.c(1)]});
 assert.deepEqual(q.measureQubit(s,0,()=>Number.MIN_VALUE),{result:0,state:[q.c(1),q.c(0)]});
 assert.equal(q.measureQubit([q.c(Number.MAX_VALUE),q.c(0)],0,()=>0).result,0);
 // Four individually underflowing squared components have a representable branch mass.
 const a=1.5e-162, many=[q.c(1),q.c(a),q.c(0),q.c(a),q.c(0),q.c(a),q.c(0),q.c(a)];
 assert.deepEqual(q.measureQubit(many,2,()=>Number.MIN_VALUE),
   {result:1,state:[q.c(0),q.c(.5),q.c(0),q.c(.5),q.c(0),q.c(.5),q.c(0),q.c(.5)]});

 for(const v of [Array(2),[q.c(1),,q.c(0),q.c(0)]] as q.State[])
  assert.throws(()=>q.measureQubit(v,0,()=>0),RangeError);
});
