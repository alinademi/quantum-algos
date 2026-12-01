import assert from 'node:assert/strict';
import test from 'node:test';
import {fermion,occupationAction,lab as fermionLab,guess as fg} from './fermion-mapping.ts';
import {lab as electronic,guess as eg} from './electronic-structure.ts';
import {filterWeights,lab as ground,guess as gg} from './ground-state-prep.ts';
import {lab as ramsey,guess as rg} from './early-ft-qpe.ts';
const near=(a:number,b:number,tol=2e-12)=>assert.ok(Math.abs(a-b)<=tol,`${a} vs ${b}`);
const nr=(s:any,l:string)=>Number(s.rows.find((r:any)=>r.label===l).value);
test('JW: independent ordered wedge action, every setting and exact CAR',()=>{
 for(let k=0;k<8;k++)for(let j=0;j<3;j++)for(const create of [false,true]){
  const input=k.toString(2).padStart(3,'0'),offset=2-j,occupied=(k>>offset)&1;
  let sign=1;for(let q=0;q<j;q++)if(k&(1<<(2-q)))sign=-sign;
  const allowed=occupied!==Number(create),out=k^(1<<offset),actual=occupationAction(input,j,create);
  assert.equal(actual.coefficient,allowed?sign:0);
  assert.equal(actual.output,allowed?out.toString(2).padStart(3,'0'):null);
  actual.state.forEach((z,i)=>assert.deepEqual([z.re||0,z.im||0],[allowed&&i===out?sign:0,0]));
  const row=fermionLab.run({input,j:String(j),op:create?'Create':'Annihilate'})[0].rows!.find(r=>r.label==='Result')!;
  assert.equal(row.value,allowed?`${sign} |${actual.output}⟩`:'zero vector');
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const ci of [false,true])for(const cj of [false,true]){
  const A=fermion(3,i,ci),B=fermion(3,j,cj);
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
   let re=0,im=0;for(let x=0;x<8;x++){
    for(const [u,v] of [[A[r][x],B[x][c]],[B[r][x],A[x][c]]]){
     re+=u.re*v.re-u.im*v.im;im+=u.re*v.im+u.im*v.re;
    }
   }
   assert.equal(re||0,i===j&&ci!==cj&&r===c?1:0);assert.equal(im||0,0);
  }
 }
 assert.throws(()=>fermion(3,-1,true),RangeError);assert.throws(()=>fermion(3,3,false),RangeError);
 assert.equal(fg.answer,1);
});
test('electronic: all settings versus independent normalized eigenvectors',()=>{
 for(const a of [1,-1,0,2])for(const b of [1,.5,2])for(const i of [0,1]){
  const r=Math.sqrt(a*a+b*b),u=[-b,a+r],v=[a+r,b],n=u[0]**2+u[1]**2;
  for(const [w,e] of [[u,-r],[v,r]] as const){near(a*w[0]+b*w[1],e*w[0]);near(b*w[0]-a*w[1],e*w[1]);}
  const step=electronic.run({a:String(a),b:String(b),input:String(i)})[0];
  near(step.distribution!.p[0],u[i]**2/n);near(step.distribution!.p[1],v[i]**2/n);
  near(nr(step,'Ground energy'),-r,6e-5);near(nr(step,'Excited energy'),r,6e-5);
 }
 assert.equal(eg.answer,1);
});
test('filter dilation: all menu settings and continuous plotted strengths',()=>{
 for(const p of [.1,0,.5,1])for(const gap of [1,.25,2])for(let i=0;i<=80;i++){
  const beta=i/20,amp=[Math.sqrt(p),Math.sqrt(1-p)*Math.exp(-beta*gap)];
  const accept=amp[0]**2+amp[1]**2,reject=(1-p)*(1-Math.exp(-beta*gap)**2);
  const f=filterWeights(p,gap,beta);near(f.accept,accept);near(f.reject,reject);near(f.ground,amp[0]**2/accept);near(f.excited,amp[1]**2/accept);assert.equal(f.joint,p);
  if([0,1,2,4].includes(beta)){
   const steps=ground.run({p:String(p),gap:String(gap),beta:String(beta)});
   near(steps[0].distribution!.p[0],accept);near(steps[0].distribution!.p[1],reject);
   near(nr(steps[1],'Conditional ground weight'),f.ground,6e-5);
  }
  if(p===0)assert.equal(f.ground,0);if(p===1)assert.equal(f.excited,0);
  if(beta===0)assert.equal(f.reject,0);
 }assert.equal(gg.answer,0);
});
test('Ramsey: independent cardinal/continuous phasors and fit, all settings',()=>{
 for(const phi of [.11,.25,.375,.7])for(const k of [1,2,4,8,16])for(const axis of ['X','Y']){
  const tick=(Math.round(phi*1000)*k)%1000;
  const cardinal:Record<number,number[]>={0:[1,0],250:[0,1],500:[-1,0],750:[0,-1]};
  const [x,y]=cardinal[tick]??[Math.cos(2*Math.PI*tick/1000),Math.sin(2*Math.PI*tick/1000)];
  const mean=axis==='X'?x:y,step=ramsey.run({phi:String(phi),k:String(k),axis})[0];
  near(step.distribution!.p[0],(1+mean)/2);near(step.distribution!.p[1],(1-mean)/2);
  if(mean===1||mean===-1)assert.equal(step.distribution!.p[mean===1?1:0],0);
  near(nr(step,'Phase from ideal joint fit (turns)'),phi);assert.equal(nr(step,'Fit squared residual'),0);
  assert.equal(nr(step,'Single-power phase aliases (both quadratures)'),k);
 }assert.equal(rg.answer,2);
});
