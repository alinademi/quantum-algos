import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as collision,guess as collisionGuess} from './collision-finding.ts';
import {lab as tree,guess as treeGuess} from './backtracking.ts';
import {lab as coined,guess as coinedGuess} from './quantum-walks.ts';
import {lab as continuous,guess as continuousGuess} from './ctqw.ts';
import {probs} from '../quantum.ts';
const near=(a:number,b:number,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const read=(s:ReturnType<typeof tree.run>[number],label:string)=>s.rows!.find(r=>r.label===label)!.value;
test('audit09 collision: exact symmetry, amplitude rotation, and table/round settings',()=>{
 for(const k of [1,2,4,8])for(const j of [0,1,2,3,4]){
  const steps=collision.run({k:String(k),j:String(j)});
  assert.equal(steps.length,2*j+1);
  const theta=Math.asin(Math.sqrt(k/16));
  for(let r=0;r<=j;r++){
   const p=probs(steps[2*r].state!);
   near(p.reduce((a,b)=>a+b,0),1);
   const mark=p.reduce((a,b,i)=>a+(i%2===1&&i<2*k?b:0),0);
   near(mark,Math.sin((2*r+1)*theta)**2);
  }
 }
 assert.equal(collisionGuess.answer,1);
});
test('audit09 tree: binomial prefix counts all settings including no pruning',()=>{
 const choose=(n:number,k:number)=>{let c=1;for(let i=1;i<=k;i++)c=c*(n+1-i)/i;return c};
 for(const D of [4,6,8,10])for(const k of [1,2,3,4]){
  const s=tree.run({depth:String(D),max:String(k)})[0];
  const A=Array.from({length:D+1},(_,d)=>Array.from({length:Math.min(k,d)+1},(_,j)=>choose(d,j)).reduce((a,b)=>a+b,0));
  const v=1+2*A.slice(0,-1).reduce((a,b)=>a+b,0);
  assert.equal(read(s,'Accepted prefixes at each depth'),A.join(', '));
  assert.equal(+read(s,'Visited vertices T'),v);
  assert.equal(+read(s,'Unpruned vertices'),2**(D+1)-1);
  assert.equal(+read(s,'Full valid leaves'),A[D]);
 }
 assert.equal(treeGuess.answer,2);
});
test('audit09 walk: support parity, classical exact binomial law; coin interference',()=>{
 for(const coin of ['0','1','+','+i'])for(let t=0;t<=6;t++){
  const s=coined.run({steps:String(t),coin}).at(-1)!;
  const p=s.distribution!.p,q=read(s,'Classical probabilities').split(', ').map(Number);
  const choose=(n:number,k:number)=>{let c=1;for(let i=1;i<=k;i++)c=c*(n+1-i)/i;return c};
  for(let i=0;i<16;i++){
   const r=(i-8+t)/2;
   if(!Number.isInteger(r)||r<0||r>t){assert.equal(q[i],0);assert.equal(p[i],0);}
   else near(q[i],choose(t,r)/2**t,0);
  }
  near(p.reduce((a,b)=>a+b,0),1);
  near(+read(s,'Classical variance'),t,0);
 }
 assert.equal(coinedGuess.answer,0);
});
test('audit09 continuous: two vertex edge boundary, normalization, zero-time delta',()=>{
 for(const graph of ['Path','Cycle','Complete'])for(const n of [2,4,6,8])for(const t of [0,.5,1,2,3]){
  const p=continuous.run({n:String(n),graph,time:String(t)})[0].distribution!.p;
  near(p.reduce((a,b)=>a+b,0),1);
  if(t===0)assert.deepEqual(p,[1,...Array(n-1).fill(0)]);
  if(n===2){near(p[0],Math.cos(t)**2);near(p[1],Math.sin(t)**2);}
  // Diagonalize the path with the Dirichlet sine basis, the cycle with Fourier,
  // and the complete graph with its uniform rank-one projector.
  for(let x=0;x<n;x++){
   let re=0,im=0;
   if(graph==='Complete'){
    re=Math.cos((n-1)*t)/n+(Number(x===0)-1/n)*Math.cos(t);
    im=-Math.sin((n-1)*t)/n+(Number(x===0)-1/n)*Math.sin(t);
   }else for(let j=0;j<n;j++){
    const cycle=graph==='Cycle'&&n>2,theta=cycle?2*Math.PI*j/n:Math.PI*(j+1)/(n+1);
    const weight=cycle?1/n:2*Math.sin(theta)*Math.sin((x+1)*theta)/(n+1);
    const phase=(cycle?x*theta:0)-2*t*Math.cos(theta);
    re+=weight*Math.cos(phase);im+=weight*Math.sin(phase);
   }
   near(p[x],re*re+im*im);
  }
 }
 assert.equal(continuousGuess.answer,1);
});
