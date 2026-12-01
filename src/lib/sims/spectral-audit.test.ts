import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as block,guess as bg} from './block-encoding.ts';
import {lab as qsp,guess as sg} from './qsp.ts';
import {lab as qubit,guess as wg} from './qubitization.ts';
import {lab as qsvt,guess as vg} from './qsvt.ts';
import {type C} from '../quantum.ts';
import {type Lab} from './gate-lab.ts';
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<2e-12,`${a} != ${b}`);
const check=(a:C,b:C)=>{near(a.re,b.re);near(a.im,b.im);if(b.re===0)assert.equal(Math.abs(a.re),0);if(b.im===0)assert.equal(Math.abs(a.im),0);};
const settings=(lab:Lab)=>lab.controls.reduce<Record<string,string>[]>((list,entry)=>list.flatMap(v=>entry.options.map(o=>({...v,[entry.key]:o.value}))),[{}]);
const norm=(s:C[])=>near(s.reduce((t,z)=>t+z.re*z.re+z.im*z.im,0),1);
type Action='W'|'P';
// Independent path sum: enumerate intermediate basis choices, count flips and phase visits.
// Rational integer coefficients before extracting a single square root for odd flips.
function reference(x:number,phi:number,ops:Action[],wx:boolean,target:number):C{
 const m=4*x,D=4,r=D*D-m*m,n=ops.filter(o=>o==='W').length;
 const coeff=new Map<number,number>();
 for(let mask=0;mask<2**n;mask++){
  let state=0,flips=0,power=0,j=0,sign=1;
  for(const o of ops){
   if(o==='P'){power+=state?1:-1;continue;}
   const next=(mask>>j++)&1;
   if(next!==state){flips++;if(!wx&&state===0)sign=-sign;}
   state=next;
  }
  if(state!==target)continue;
  // Wx has i for each flip; factor i once from every odd-flip path.
  if(wx&&Math.floor(flips/2)%2)sign=-sign;
  const weight=sign*m**(n-flips)*r**Math.floor(flips/2);
  coeff.set(power,(coeff.get(power)??0)+weight);
 }
 const phaseIndex=phi===0?0:phi===Math.PI/4?1:phi===Math.PI/2?2:undefined;
 let re=0,im=0;
 if(phaseIndex!==undefined){
  // Evaluate in Q(sqrt(2),i): zeta^4=-1, then zeta+zeta^-1=sqrt(2).
  const c=[0,0,0,0];
  for(const [k,t] of coeff){const j=(8+(k*phaseIndex)%8)%8;c[j%4]+=(j>=4?-1:1)*t;}
  re=c[0]+(c[1]-c[3])/Math.SQRT2;im=c[2]+(c[1]+c[3])/Math.SQRT2;
 }else{
  for(const [k,t] of coeff)if(k===0)re+=t;else if(k>0){re+=(t+(coeff.get(-k)??0))*Math.cos(k*phi);im+=(t-(coeff.get(-k)??0))*Math.sin(k*phi);}else if(!coeff.has(-k)){re+=t*Math.cos(k*phi);im+=t*Math.sin(k*phi);}
 }
 const f=(target?Math.sqrt(r):1)/D**n;
 return wx&&target?{re:-im*f,im:re*f}:{re:re*f,im:im*f};
}
test('block encoding all 64 settings, independent column construction and helper weights',()=>{
 for(const v of settings(block)){
  const d=[+v.a,+v.b],u=v.input==='0'?[1,0]:v.input==='1'?[0,1]:[1/Math.SQRT2,1/Math.SQRT2];
  const start=block.run(v),s=start.at(-1)!.state!;norm(s);
  for(let j=0;j<4;j++){const k=j%2,z=u[k]*(j<2?d[k]:Math.sqrt(1-d[k]**2));check(s[j],v.input==='+i'&&k===1?{re:0,im:z}:{re:z,im:0});}
 }
 assert.equal(bg.answer,0);
});
test('QSP all 100 menu settings, all prefixes via independent integer path enumeration',()=>{
 for(const v of settings(qsp)){
  const ops:Action[]=[],s=qsp.run(v);for(let j=0;j<+v.d;j++){if(j)ops.push('P');ops.push('W');}
  ops.forEach((_,j)=>{const a=s[j+1].state!;norm(a);a.forEach((z,k)=>check(z,reference(+v.x,+v.phi,ops.slice(0,j+1),true,k)));});
 }
 assert.equal(sg.answer,1);
});
test('qubitization all 25 menu settings, all prefixes; exact impossible leakage',()=>{
 for(const v of settings(qubit)){
  const s=qubit.run(v);for(let j=1;j<s.length;j++){const a=s[j].state!;norm(a);a.forEach((z,k)=>check(z,reference(+v.x,0,Array(j).fill('W'),false,k)));}
 }
 assert.equal(wg.answer,0);
});
test('QSVT all 240 menu settings, every prefix in both bands',()=>{
 for(const v of settings(qsvt)){
  const ops:Action[]=['W','P','W','W'],s=qsvt.run(v),u=v.input==='0'?[1,0]:v.input==='1'?[0,1]:[1/Math.SQRT2,1/Math.SQRT2];
  ops.forEach((_,j)=>{const a=s[j+1].state!;norm(a);a.forEach((z,k)=>{const ref=reference(k%2?+v.b:+v.a,+v.phi,ops.slice(0,j+1),false,k>=2?1:0);check(z,{re:u[k%2]*ref.re,im:u[k%2]*ref.im});});});
 }
 assert.equal(vg.answer,0);
});
