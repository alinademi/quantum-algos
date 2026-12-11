import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { c, norm2, type State } from '../quantum.ts';
import { reflect, searchSteps } from './algorithm-search.ts';
import { graph, vertex, evolve } from './algorithm-walks.ts';

// Stops whose sim, tool or page imports algorithm-search.ts or algorithm-walks.ts.
// Naming them makes this a grouped test, so the audit evidence checker attaches it
// only to these stops, not to every stop that uses quantum.ts.
const consumers=['amplitude-amplification','amplitude-estimation','analog-simulation','collision-finding',
 'condensed-matter','ctqw','element-distinctness','glued-trees','graph-queries','grover','mc-speedup',
 'minimum-finding','option-pricing','phase-estimation','qpca','quantum-counting','quantum-walks',
 'simulation','spatial-search','triangle-finding'];

test('every named consumer is a built stop',()=>{
 for(const id of consumers)assert.ok(existsSync(`src/content/stops/${id}.mdx`),id);
});

const close=(a:number,b:number,tol=1e-12)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol, `${a} != ${b}`);
const same=(actual:State,expected:State,tol=1e-12)=>{
 assert.equal(actual.length,expected.length);
 actual.forEach((x,i)=>{close(x.re,expected[i].re,tol);close(x.im,expected[i].im,tol);});
};

test('Grover exact two-vertex rotation retains sign, half probability and finite states through 4096 rounds',()=>{
 const a=1/Math.sqrt(2),signs=[[1,1],[1,-1],[-1,-1],[-1,1]];
 const steps=searchSteps(2,[0],4096);
 assert.equal(steps.length,8193);
 for(let j=0;j<=4096;j++){
  const [x,y]=signs[j%4],s=steps[2*j];
  same(s.state!,[c(x*a),c(y*a)]);
  close(Number(s.rows!.find(r=>r.label==='Marked probability')!.value),.5);
  if(j<4096)same(steps[2*j+1].state!,[c(-x*a),c(y*a)]);
 }
});

test('Grover exact forbidden support and independent noncardinal rotation survive large denominators',()=>{
 const exact=searchSteps(4,[0],1200);
 for(let j=1;j<=1200;j++){
  const s=exact[2*j].state!;
  if(j%3===1){assert.equal(Math.abs(s[0].re),1);for(const x of s.slice(1))assert.equal(x.re,0);}
  close(norm2(s),1);
 }
 const steps=searchSteps(5,[1],1000),theta=Math.asin(Math.sqrt(1/5));
 for(let j=0;j<=1000;j++){
  const s=steps[2*j].state!,angle=(2*j+1)*theta;
  same(s,Array.from({length:5},(_,i)=>c(i===1?Math.sin(angle):Math.cos(angle)/2)),2e-12);
  close(norm2(s),1);
 }
});

test('search input domains reject malformed dimensions, marks and rounds before allocation',()=>{
 for(const n of [0,-1,1.5,NaN,Infinity,2**32])assert.throws(()=>searchSteps(n,[],0),RangeError);
 for(const m of [[-1],[2],[.5],[NaN],[Infinity],Array(1)])assert.throws(()=>searchSteps(2,m,1),RangeError);
 for(const r of [-1,.5,NaN,Infinity,4097])assert.throws(()=>searchSteps(2,[],r),RangeError);
 assert.throws(()=>searchSteps(100000,[],1),RangeError);
 same(searchSteps(2,[0,0],1).at(-1)!.state!,searchSteps(2,[0],1).at(-1)!.state!);
 same(searchSteps(1,[0],2).at(-1)!.state!,[c(1)]);
});

test('reflection is a complex Hermitian involution; invalid axes and shapes reject',()=>{
 const a=1/Math.sqrt(2),axis=[c(a),c(0,a)],orthogonal=[c(a),c(0,-a)];
 same(reflect(axis,axis),axis);
 same(reflect(orthogonal,axis),orthogonal.map(x=>c(-x.re,-x.im)));
 const x=[c(2,3),c(-1,4)];same(reflect(reflect(x,axis),axis),x);
 for(const bad of [[],[c(1)],[c(0),c(0)],[c(2),c(0)],[c(NaN),c(0)],Array(2)])assert.throws(()=>reflect(x,bad),RangeError);
 assert.throws(()=>reflect([c(Infinity),c(0)],axis),RangeError);
});

test('graph contracts: exact simple graphs including cube degree and degenerate cases',()=>{
 for(const n of [1,2,4,8,16,32]){
  const a=graph(n,'Hypercube');
  for(let i=0;i<n;i++){
   assert.equal(a[i].reduce((s,x)=>s+x.re,0),Math.log2(n));
   for(let j=0;j<n;j++){
    const diff=Array.from({length:Math.log2(n)},(_,bit)=>Math.floor(i/2**bit)%2!==Math.floor(j/2**bit)%2).filter(Boolean).length;
    assert.equal(a[i][j].re,+(diff===1));
   }
  }
 }
 for(const k of ['Path','Cycle','Complete','Hypercube'])assert.equal(graph(1,k)[0][0].re,0);
 assert.deepEqual(graph(2,'Cycle').map(r=>r.map(x=>x.re)),[[0,1],[1,0]]);
 for(const n of [0,-1,1.5,NaN,Infinity,1025])assert.throws(()=>graph(n,'Path'),RangeError);
 for(const k of ['garbage','path',''])assert.throws(()=>graph(3,k),RangeError);
 assert.throws(()=>graph(3,'Hypercube'),RangeError);
 for(const i of [-1,3,.5,NaN,Infinity])assert.throws(()=>vertex(3,i),RangeError);
 assert.throws(()=>vertex(0,0),RangeError);
 same(vertex(3,2),[c(0),c(0),c(1)]);
});

test('walk evolution checks finite square Hermitian inputs and signed time; exact disconnected support',()=>{
 const h=graph(2,'Path'),s=vertex(2,0);
 for(const t of [-5,-1,-.5,0,.5,1,5]){
  same(evolve(h,s,t),[c(Math.cos(t)),c(0,-Math.sin(t))],1e-12);
 }
 // Pauli Y sends |0> to i|1>, so exp(-itY)|0>=(cos t,sin t).
 const y=[[c(0),c(0,-1)],[c(0,1),c(0)]];
 same(evolve(y,s,-.7),[c(Math.cos(.7)),c(-Math.sin(.7))]);
 same(evolve([[c(0),c(1),c(0)],[c(1),c(0),c(0)],[c(0),c(0),c(0)]],vertex(3,0),2).slice(2),[c(0)],0);
 assert.deepEqual(evolve(h,s,0),s);
 for(const bad of [[],[[c(1)]],[[],[]],[[c(NaN),c(0)],[c(0),c(0)]],[[c(0),c(1)],[c(0),c(0)]],[[c(0,1),c(0)],[c(0),c(0)]]])assert.throws(()=>evolve(bad,s,1),RangeError);
 assert.throws(()=>evolve(h,[c(1),c(Infinity)],1),RangeError);
 assert.throws(()=>evolve(h,s,NaN),RangeError);
});

// Only run these after the guard exists: old code would iterate forever.
test('evolve rejects infinite time and derived work without entering the loop',()=>{
 const h=graph(2,'Path'),s=vertex(2,0);
 for(const t of [Infinity,-Infinity,Number.MAX_VALUE,1e9])assert.throws(()=>evolve(h,s,t),RangeError);
 assert.throws(()=>evolve([[c(Number.MAX_VALUE)]],[c(1)],2),RangeError);
 // A large but finite Hamiltonian at a very small time has a small product.
 same(evolve([[c(1e300)]],[c(1)],1e-300),[c(Math.cos(1),-Math.sin(1))]);
});

test('walk prescaling must not erase representable subnormal transitions',()=>{
 const m=Number.MIN_VALUE,h=[[c(0),c(m)],[c(m),c(0)]];
 const large=evolve(h,[c(1e308),c(0)],.5);
 close(large[1].im,-m*1e308/2,1e-30);
 const normalized=evolve([[c(0),c(m),c(m)],[c(m),c(0),c(0)],[c(m),c(0),c(0)]],[c(0),c(Math.SQRT1_2),c(Math.SQRT1_2)],.5);
 assert.equal(normalized[0].im,-m);
});
