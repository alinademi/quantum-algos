import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { implementation, controlledEuler, guess } from './controlled-gates.ts';

import { checkLabs,close,matrix,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['controlled-gates']);
test('controlled decompositions match independent block matrices for both control values',()=>{
 for(const [name,m] of Object.entries({CX:q.X,CY:q.Y,CZ:q.Z,CP:q.P(.731)}))for(const on of [0,1]){
  const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=m[i][j];
  matrix(g.fullMatrix(2,implementation(name,.731,on)),expected);
 }
});

test('controlled minus X differs observably from CX despite their target global phase',()=>{for(const on of [0,1]){const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=q.scale(q.X[i][j],-1);matrix(g.fullMatrix(2,implementation('C(−X)',0,on)),expected);for(const [name,p] of [['CX',0],['C(−X)',1]] as const){const s=last('controlled-gates',{name,a:'+',b:'+',on:String(on)});close(Number(s.rows!.find(r=>r.label==='Control P(1) if H then measurement')!.value),p);}}});

test('general controlled Euler decomposition includes the control phase for both control values',()=>{for(const t of [.31,Math.PI/2,Math.PI])for(const p of [-.3,.77])for(const l of [0,1.1])for(const on of [0,1]){const gamma=.19,m=q.matMul(q.RZ(p),q.matMul(q.RY(t),q.RZ(l))).map(r=>r.map(z=>q.mul(q.expi(gamma),z)));const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=m[i][j];matrix(g.fullMatrix(2,controlledEuler(t,p,l,gamma,on)),expected);}});

test('general controlled U visibly includes a nontrivial phase even when theta=0',()=>{const m=q.P(Math.PI/3),expected=g.eye(4);expected[3][3]=m[1][1];matrix(g.fullMatrix(2,implementation('C(U)',0,1,Math.PI/3,0)),expected);const s=last('controlled-gates',{name:'C(U)',angle:'0',phi:'0',lambda:'180',a:'+',b:'1',on:'1'});close(Number(s.rows!.find(r=>r.label==='Control P(1) if H then measurement')!.value),1);});

test('every controlled-gate setting agrees with an independent direct block action',()=>{
 const input:Record<string,number[]>={'0':[1,0],'1':[0,1],'+':[Math.SQRT1_2,Math.SQRT1_2],'−':[Math.SQRT1_2,-Math.SQRT1_2]};
 const ei=(angle:number)=>q.c(Math.cos(angle),Math.sin(angle));
 for(const a of ['0','1','+'])for(const b of ['0','1','+','−'])
 for(const name of ['CX','CY','CZ','CP','C(−X)','C(U)'])
 for(const on of ['0','1'])for(const angle of ['0','45','90','180'])
 for(const phi of ['0','45','90'])for(const lambda of ['0','60','180']){
  const theta=Number(angle)*Math.PI/180,p=Number(phi)*Math.PI/180,l=Number(lambda)*Math.PI/180;
  const cs=Math.cos(theta/2),sn=Math.sin(theta/2);
  const z=q.c(0),one=q.c(1),minus=q.c(-1);
  const u:Record<string,q.Matrix>={
   CX:[[z,one],[one,z]],CY:[[z,q.c(0,-1)],[q.c(0,1),z]],CZ:[[one,z],[z,minus]],
   CP:[[one,z],[z,ei(theta)]],'C(−X)':[ [z,minus],[minus,z] ],
   'C(U)':[ [q.c(cs),q.scale(ei(l),-sn)],[q.scale(ei(p),sn),q.scale(ei(p+l),cs)] ]
  };
  const expected=input[a].flatMap((amplitude,i)=>input[b].map((x,j)=>
   q.scale(i===+on?q.add(q.scale(u[name][j][0],input[b][0]),q.scale(u[name][j][1],input[b][1])):q.c(x),amplitude)));
  state(last('controlled-gates',{a,b,name,angle,phi,lambda,on}).state!,expected);
 }
 assert.equal(guess.choices[guess.answer],'100%');
});

// Exact independent support oracle in Z[ζ96], where ζ96=e^(i*pi/48).
// Its minimal polynomial Φ96(x)=x^32−x^16+1 follows from Φ6(x^16).
// Integer polynomial coefficients in this basis identify zero *exactly*,
// not by a bound on a floating-point norm. Unnormalized (+/−) inputs and
// doubled RY entries avoid division: a common scale never affects support.
type Poly=number[];
const zeroPoly=():Poly=>Array(32).fill(0);
const polyOne=()=>{const p=zeroPoly();p[0]=1;return p;};
const pAdd=(a:Poly,b:Poly)=>a.map((x,i)=>x+b[i]);
const pNeg=(a:Poly)=>a.map(x=>-x);
function shift(a:Poly,k:number):Poly{
 const coeff=Array(96).fill(0),power=((k%96)+96)%96;
 a.forEach((x,i)=>{coeff[(i+power)%96]+=x;});
 for(let i=95;i>=32;i--){const x=coeff[i];coeff[i-16]+=x;coeff[i-32]-=x;}
 return coeff.slice(0,32);
}
const twiceCos=(a:Poly,k:number)=>pAdd(shift(a,k),shift(a,-k));
const twiceSin=(a:Poly,k:number)=>shift(pAdd(shift(a,k),pNeg(shift(a,-k))),-24);
test('all finite Euler prefix supports match an exact root-of-unity calculation',()=>{
 const kets:Record<string,number[]>={'0':[1,0],'1':[0,1],'+':[1,1],'−':[1,-1]};
 for(const a of ['0','1','+'])for(const b of ['0','1','+','−'])
 for(const angle of ['0','45','90','180'])for(const phi of ['0','45','90'])
 for(const lambda of ['0','60','180'])for(const on of ['0','1']){
  let z=kets[a].flatMap(x=>kets[b].map(y=>polyOne().map(v=>v*x*y)));
  let scale=(a==='+'?Math.SQRT1_2:1)*(b==='+'||b==='−'?Math.SQRT1_2:1);
  const expected=[z];
  const scales=[scale];
  const record=(next:Poly[],factor=1)=>{z=next;scale*=factor;expected.push(z);scales.push(scale);};
  const rz=(k:number)=>record(z.map((x,i)=>shift(x,i&1?k:-k)));
  const ry=(k:number)=>record([
   pAdd(twiceCos(z[0],k),pNeg(twiceSin(z[1],k))),
   pAdd(twiceSin(z[0],k),twiceCos(z[1],k)),
   pAdd(twiceCos(z[2],k),pNeg(twiceSin(z[3],k))),
   pAdd(twiceSin(z[2],k),twiceCos(z[3],k))
  ],.5);
  const cx=()=>record([z[0],z[1],z[3],z[2]]),xc=()=>record([z[2],z[3],z[0],z[1]]);
  const t=+angle,p=+phi,l=+lambda;
  if(on==='0')xc();
  rz((l-p)/15);cx();rz(-(p+l)/15);ry(-t/15);cx();ry(t/15);rz(2*p/15);
  record(z.map((x,i)=>i>=2?shift(x,2*(p+l)/15):x));
  if(on==='0')xc();
  const steps=run('controlled-gates',{a,b,name:'C(U)',angle,phi,lambda,on});
  assert.equal(steps.length,expected.length);
  steps.forEach((s,j)=>{
   const poly=expected[j],p=q.probs(s.state!);
   const exactSupport=poly.map(x=>x.some(v=>v!==0));
   assert.deepEqual(p.map(v=>v>0),exactSupport,JSON.stringify({a,b,angle,phi,lambda,on,j}));
   const first=exactSupport.indexOf(true);
   assert.equal(q.draw(p,()=>0),first);
   const numeric=poly.map(x=>q.scale(x.reduce((v,c,i)=>q.add(v,q.c(c*Math.cos(i*Math.PI/48),c*Math.sin(i*Math.PI/48))),q.c(0)),scales[j]));
   state(s.state!,numeric);
  });
 }
 // Do not remove a mathematically allowed tiny amplitude outside the lab's finite menu.
 for(const epsilon of [1e-7,1e-14]){
  const near=implementation('C(U)',Math.PI-epsilon,1,.3,.2);
  const tiny=q.probs(g.runOps(g.bstate('10'),near))[2];
  assert.ok(tiny>0&&tiny<1e-12);
 }
});
