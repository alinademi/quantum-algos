import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { route, layoutTrace, placements } from './qubit-routing.ts';

import { checkLabs,state,matrix,all,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['qubit-routing']);
test('routing restores all logical wires and only uses nearest-neighbor gates',()=>{
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const ops=route(a,b);assert.ok(ops.every(o=>Math.abs(o.wires[0]-o.wires[1])===1));assert.equal(ops.length,2*(Math.abs(a-b)-1)+1);matrix(g.fullMatrix(4,ops),g.fullMatrix(4,[g.cx(a,b)]));}
});
test('physical mapping tracks each logical wire and places CNOT endpoints correctly',()=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const r=layoutTrace(a,b);assert.deepEqual(r[0].sites,[0,1,2,3]);assert.deepEqual(r.at(-1)!.sites,[0,1,2,3]);for(const step of r){assert.deepEqual([...step.sites].sort(),[0,1,2,3]);if(step.name==='CNOT')assert.deepEqual(step.wires.map(w=>step.sites[w]),[a,b]);}}});
test('placement makes logical 0→3 adjacent and all routes restore the chosen layout',()=>{for(const sites of Object.values(placements))for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const trace=layoutTrace(a,b,sites);assert.deepEqual(trace[0].sites,sites);assert.deepEqual(trace.at(-1)!.sites,sites);assert.deepEqual(trace.find(x=>x.name==='CNOT')!.wires.map(w=>trace.find(x=>x.name==='CNOT')!.sites[w]),[a,b]);assert.equal(trace.filter(x=>x.name==='SWAP').length,2*(Math.abs(sites.indexOf(a)-sites.indexOf(b))-1));}const v={pair:'0→3',start:'1',q1:'0',q2:'1',q3:'0',layout:'Reordered [1,2,0,3]'};const result=last('qubit-routing',v);assert.equal(value(result,'SWAPs'),0);state(result.state!,q.basis(4,7));assert.equal(value(last('qubit-routing',{...v,layout:'Straight [0,1,2,3]'}),'SWAPs'),4);});

import { lab,guess } from './qubit-routing.ts';
test('all physical permutations and basis columns implement the stated XOR independently',()=>{
 const perms=(a:number[]):number[][]=>a.length?a.flatMap(x=>perms(a.filter(y=>x!==y)).map(p=>[x,...p])):[[]];
 for(const p of perms([0,1,2,3]))for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){
  const trace=layoutTrace(a,b,p);assert.deepEqual(trace.at(-1)!.sites,p);
  const ops=route(p.indexOf(a),p.indexOf(b));
  for(let u=0;u<16;u++){
   const input=u.toString(2).padStart(4,'0').split('').map(Number),out=[...input];out[p.indexOf(b)]^=out[p.indexOf(a)];
   let v=[...input];for(const {wires:[i,j],matrix:m} of ops){const col=2*v[i]+v[j];const k=m.findIndex(r=>Math.abs(r[col].re-1)<1e-12);assert.ok(k>=0);for(let r=0;r<4;r++)assert.deepEqual(m[r][col],q.c(+(r===k)));v[i]=k>>1;v[j]=k&1;}
   assert.deepEqual(v,out);
  }
 }
 assert.equal(guess.answer,2);
});
test('invalid physical endpoints and invalid layouts are rejected',()=>{
 for(const [a,b] of [[1,1],[Infinity,0],[-1,2],[0,4],[0,1.5]])assert.throws(()=>route(a,b),/distinct sites/);
 for(const p of [[0,1,2,2],[0,1,2],[0,1,2,4]])assert.throws(()=>layoutTrace(0,2,p),/permutation/);
 assert.throws(()=>lab.run({...g.defaults(lab),layout:'unknown'}),/permutation/);
});
test('all 240 menu combinations have the analytically expected direct logical CNOT output',()=>{
 const menu=lab.controls.reduce<Record<string,string>[]>((r,k)=>r.flatMap(v=>k.options.map(o=>({...v,[k.key]:o.value}))),[{}]);
 assert.equal(menu.length,240);
 for(const v of menu){const p=placements[v.layout],k=[v.start,v.q1,v.q2,v.q3],[a,b]=v.pair.split('→').map(Number),out=Array.from({length:16},()=>q.c(0));
  for(let i=0;i<16;i++){const bits=i.toString(2).padStart(4,'0').split('').map(Number),amp=bits.reduce((value,x,j)=>value*(k[p[j]]==='+'?Math.SQRT1_2:+(Number(k[p[j]])===x)),1);bits[p.indexOf(b)]^=bits[p.indexOf(a)];out[parseInt(bits.join(''),2)]=q.c(amp);}
  state(lab.run(v).at(-1)!.state!,out);
 }
});
