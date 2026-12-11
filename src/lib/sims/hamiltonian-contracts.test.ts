import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { c, matMul, dagger, type Matrix } from '../quantum.ts';
import { twoTerm, twoEvolution, block, signal, walk, pow } from './algorithm-hamiltonian.ts';

// Stops whose sim, tool or page imports algorithm-hamiltonian.ts.
// Naming them makes this a grouped test, so the audit evidence checker attaches it
// only to these stops, not to every stop that uses quantum.ts.
const consumers=['adapt-vqe','adiabatic-optimization','analog-simulation','block-encoding','classical-shadows',
 'condensed-matter','parameter-shift','qdrift','qsp','qsvt','qubitization','simulation','trotter',
 'variational','vqd','vqe'];

test('every named consumer is a built stop',()=>{
 for(const id of consumers)assert.ok(existsSync(`src/content/stops/${id}.mdx`),id);
});
const close=(a:number,b:number,t=1e-12)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
const compare=(a:Matrix,b:Matrix)=>{assert.equal(a.length,b.length);a.forEach((r,i)=>{assert.equal(r.length,b[i].length);r.forEach((x,j)=>{close(x.re,b[i][j].re);close(x.im,b[i][j].im);});});};
const identity=(n:number)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>c(+(i===j))));

test('Hamiltonian rejects nonfinite coefficients and times including zero evolution',()=>{
 for(const x of [NaN,Infinity,-Infinity]){
  assert.throws(()=>twoTerm(x,0),RangeError);assert.throws(()=>twoTerm(0,x),RangeError);
  assert.throws(()=>twoEvolution(x,0,1),RangeError);assert.throws(()=>twoEvolution(0,x,0),RangeError);
  assert.throws(()=>twoEvolution(0,0,x),RangeError);assert.throws(()=>twoEvolution(1,0,x),RangeError);
 }
 assert.throws(()=>twoEvolution(Number.MAX_VALUE,Number.MAX_VALUE,1),RangeError);
 assert.throws(()=>twoEvolution(Number.MAX_VALUE,0,2),RangeError);
});

test('signed fixed-H evolution agrees with independent eigenprojectors and composition',()=>{
 for(const a of [-3,0,3])for(const b of [-4,0,4])for(const t of [-1.2,-.1,0,.1,1.2]){
  const u=twoEvolution(a,b,t),r=Math.sqrt(a*a+b*b);
  const ref=r===0?identity(2):[[c(Math.cos(r*t),-b/r*Math.sin(r*t)),c(0,-a/r*Math.sin(r*t))],[c(0,-a/r*Math.sin(r*t)),c(Math.cos(r*t),b/r*Math.sin(r*t))]];
  compare(u,ref);compare(matMul(dagger(u),u),identity(2));compare(twoEvolution(a,b,-t),dagger(u));
  compare(matMul(twoEvolution(a,b,t),twoEvolution(a,b,.3)),twoEvolution(a,b,t+.3));
  compare(twoTerm(a,b),[[c(b),c(a)],[c(a),c(-b)]]);
 }
 compare(twoEvolution(Number.MAX_VALUE,Number.MAX_VALUE,0),identity(2));
 compare(twoEvolution(0,0,-1),identity(2));
 // Near the subnormal norm boundary, scale each physical coefficient by time first.
 const a=Number.MIN_VALUE*3,b=Number.MIN_VALUE*4,t=Number.MAX_VALUE,r=Math.hypot(a*t,b*t);
 compare(twoEvolution(a,b,t),[[c(Math.cos(r),-(b*t/r)*Math.sin(r)),c(0,-(a*t/r)*Math.sin(r))],[c(0,-(a*t/r)*Math.sin(r)),c(Math.cos(r),(b*t/r)*Math.sin(r))]]);
});

test('subnormal angles retain independently rounded first-order component products',()=>{
 const m=Number.MIN_VALUE;
 assert.equal(twoEvolution(m,2*m,.6)[0][1].im,-m);
 assert.equal(Math.abs(twoEvolution(m,3*m,.5)[0][1].im),0);
 assert.equal(twoEvolution(2*m,m,-.6)[0][1].im,m);
 assert.equal(twoEvolution(m,2*m,.6)[0][0].im,-m);
});

test('block and signal reject outside the finite real contraction domain',()=>{
 for(const x of [NaN,Infinity,-Infinity,1+Number.EPSILON,-1-Number.EPSILON]){
  assert.throws(()=>block(x,0),RangeError);assert.throws(()=>block(0,x),RangeError);
  assert.throws(()=>signal(x),RangeError);assert.throws(()=>walk(x,0),RangeError);
 }
});

test('finite contraction endpoints and walk powers preserve selected entries and unitarity',()=>{
 for(const a of [-1,-1+Number.EPSILON,-.4,0,.4,1-Number.EPSILON,1]){
  const b=-a,u=block(a,b),w=walk(a,b),s=signal(a);
  compare(matMul(dagger(u),u),identity(4));compare(matMul(dagger(w),w),identity(4));compare(matMul(dagger(s),s),identity(2));
  assert.equal(u[0][0].re,a);assert.equal(u[1][1].re,b);
  for(let d=0;d<=8;d++){
   const p=pow(w,d);close(p[0][0].re,Math.cos(d*Math.acos(a)));close(p[1][1].re,Math.cos(d*Math.acos(b)));
   close(pow(s,d)[0][0].re,Math.cos(d*Math.acos(a)));
  }
 }
});

test('matrix powers require dense finite nonempty square matrices and nonnegative safe degrees',()=>{
 const a=[[c(2),c(1)],[c(0),c(2)]];
 for(const d of [-1,.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>pow(a,d),RangeError);
 for(const bad of [[],[[c(1),c(0)]],Array(2),[[c(1),c(0)],Array(2)],[[c(NaN)]],[[c(Infinity)]]])assert.throws(()=>pow(bad,0),RangeError);
 compare(pow(a,0),identity(2));for(let d=1;d<=6;d++)compare(pow(a,d),[[c(2**d),c(d*2**(d-1))],[c(0),c(2**d)]]);
 // Nonallocating exponentiation: permutation has exact period two even over 32 bits.
 compare(pow([[c(0),c(1)],[c(1),c(0)]],Number.MAX_SAFE_INTEGER),[[c(0),c(1)],[c(1),c(0)]]);
 compare(pow([[c(0),c(1)],[c(0),c(0)]],2),[[c(0),c(0)],[c(0),c(0)]]);
 assert.throws(()=>pow([[c(Number.MAX_VALUE)]],2),RangeError);
});
