import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { nativeH, nativeCX,ecrCX } from './native-gates.ts';

import { checkLabs,matrix,phase } from './gate-lab-checks.ts';
await checkLabs(['native-gates']);
test('universality examples and native basis: exact global phase, including CX',()=>{
 matrix(phase(q.matMul(q.RY(Math.PI/2),q.RZ(Math.PI)),Math.PI/2),q.H);
 matrix(phase(g.fullMatrix(1,nativeH(0)),Math.PI/4),q.H);
 matrix(phase(g.fullMatrix(2,nativeCX(0,1)),Math.PI/2),g.control(q.X));
 matrix(g.fullMatrix(1,[g.gate('SX'),g.gate('SX')]),q.X);
});
test('ECR basis exactly implements CNOT',()=>matrix(g.fullMatrix(2,ecrCX()),g.control(q.X)));

test('X needs two SX in CZ example but is native in ECR example',async()=>{const {lab}=await import('./native-gates.ts');for(const [basis,n] of [['CZ',2],['ECR',1]] as const){const s=lab.run({basis,gate:'X',a:'0',b:'0'});if(s.length!==n+1||s.at(-1)!.state![2].re<.9999)throw Error('wrong X implementation');}});

test('arbitrary U uses two SX gates and three Z turns with the correct phase',async()=>{const {nativeU}=await import('./native-gates.ts');for(const t of [0,17,90,180])for(const p of [-40,0,55])for(const l of [0,76,180]){const [a,b,d]=[t,p,l].map(g.deg),expected=q.matMul(q.RZ(b),q.matMul(q.RY(a),q.RZ(d)));matrix(phase(g.fullMatrix(1,nativeU(t,p,l)),Math.PI/2),expected);}});

test('every legal native menu agrees with literal one-qubit formula or CNOT permutation including phase',async()=>{
 const assert=(await import('node:assert/strict')).default;
 const {lab,guess}=await import('./native-gates.ts');
 type C=readonly [number,number];
 const r=1/Math.sqrt(2);
 const add=(a:C,b:C):C=>[a[0]+b[0],a[1]+b[1]],mul=(a:C,b:C):C=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a:C,k:number):C=>[a[0]*k,a[1]*k];
 const phase=(d:number):C=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)];
 const inputs:Record<string,[C,C]>={'+':[[r,0],[r,0]],'0':[[1,0],[0,0]],'1':[[0,0],[1,0]]};
 for(const basis of ['CZ','ECR'])for(const gate of ['CNOT','General U','H','X'])for(const theta of (gate==='General U'?[0,45,90,180]:[90]))for(const phi of (gate==='General U'?[0,45,90]:[45]))for(const lambda of (gate==='General U'?[0,60,180]:[60]))for(const a of Object.keys(inputs))for(const b of Object.keys(inputs)){
  const st=lab.run({basis,gate,theta:String(theta),phi:String(phi),lambda:String(lambda),a,b}).at(-1)!;
  const [u,v]=inputs[a],B=inputs[b],A=gate==='X'?[v,u]:gate==='H'?[scale(add(u,v),r),scale(add(u,scale(v,-1)),r)]:gate==='General U'?[add(scale(u,Math.cos(theta*Math.PI/360)),scale(mul(phase(lambda),v),-Math.sin(theta*Math.PI/360))),add(scale(mul(phase(phi),u),Math.sin(theta*Math.PI/360)),scale(mul(phase(phi+lambda),v),Math.cos(theta*Math.PI/360)))]:[u,v];
  const k=gate==='General U'?-(90+(phi+lambda)/2):gate==='H'?-45:gate==='CNOT'&&basis==='CZ'?-90:0;
  const expected=A.flatMap((z,i)=>B.map((w,j)=>mul(phase(k),mul(z,gate==='CNOT'&&i===1?B[1-j]:w))));
  expected.forEach((z,i)=>{assert.ok(Math.hypot(st.state![i].re-z[0],st.state![i].im-z[1])<1e-10);if(Math.hypot(...z)<1e-13)assert.equal(q.abs2(st.state![i]),0);});
  const count=gate==='General U'?5:gate==='H'?3:gate==='X'?(basis==='CZ'?2:1):basis==='CZ'?7:4;
  assert.equal(Number(st.rows!.find(r=>r.label==='Native operations')!.value),count);
 }
 assert.equal(guess.choices[guess.answer],'4');
});
