import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { cartan,generalOps,canonicalCX } from './two-qubit-synthesis.ts';

import { checkLabs,state,matrix,phase } from './gate-lab-checks.ts';
const {last}=await checkLabs(['two-qubit-synthesis']);
test('two-qubit Cartan canonical SWAP and ZZ match exact decompositions',()=>{
 matrix(cartan(Math.PI/4,Math.PI/4,Math.PI/4),phase(g.SWAP,-Math.PI/4));
 matrix(cartan(0,0,.23),g.fullMatrix(2,[g.cx(0,1),g.rotation('Z',.46*180/Math.PI,1),g.cx(0,1)]));
});
test('general three-CNOT form matches independent commuting Pauli exponentials',()=>{const r=q.rng(239);for(let i=0;i<40;i++){const a=r()*3-1.5,b=r()*3-1.5,c=r()*3-1.5;const ops=generalOps(a,b,c);assert.equal(ops.filter(o=>o.name==='CNOT').length,3);matrix(phase(g.fullMatrix(2,ops),-Math.PI/4),cartan(a,b,c));}});
test('canonical CNOT and local tensor target on arbitrary product inputs',()=>{matrix(canonicalCX(),g.control(q.X));for(const a of g.kets)for(const b of g.kets){state(last('two-qubit-synthesis',{family:'Local only (0 CNOTs)',start:a,b}).state!,q.tensor(q.matVec(q.H,g.ket(a)),q.matVec(q.T,g.ket(b))));}});

test('all displayed Cartan coefficient triples and product inputs agree with independent Bell-spectrum formula',()=>{
 const bell=[[1,0,0,1],[1,0,0,-1],[0,1,1,0],[0,1,-1,0]];
 const eig=[[1,-1,1],[-1,1,1],[1,1,-1],[-1,-1,-1]];
 const k:Record<string,q.State>={'0':[{re:1,im:0},{re:0,im:0}],'1':[{re:0,im:0},{re:1,im:0}],'+':[{re:Math.SQRT1_2,im:0},{re:Math.SQRT1_2,im:0}],'+i':[{re:Math.SQRT1_2,im:0},{re:0,im:Math.SQRT1_2}]};
 for(const a of [25,0,45])for(const b of [15,0,45])for(const c of [5,0,45])for(const x of Object.keys(k))for(const y of ['0','1','+']){
  const input=q.tensor(k[x],k[y]); const expected=Array.from({length:4},(_,j)=>bell.reduce((sum,v,i)=>{
   const angle=(45-a*eig[i][0]-b*eig[i][1]-c*eig[i][2])*Math.PI/180;
   const overlap=input.reduce((z,t,r)=>q.add(z,q.scale(t,v[r]/2)),q.c(0));
   return q.add(sum,q.scale(q.mul(overlap,q.c(Math.cos(angle),Math.sin(angle))),v[j]));
  },q.c(0)));
  state(last('two-qubit-synthesis',{family:'General (a,b,c)',a:String(a),beta:String(b),c:String(c),start:x,b:y}).state!,expected);
 }
});
