import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { evolution,path,avoidedPath,adiabaticScale } from './adiabatic.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run}=await checkLabs(['adiabatic']);
test('adiabatic midpoint evolution maintains norm, converges under step refinement and follows the gapped ground state at long time',()=>{
 for(const t of [1,5,20,50,100]){
  const a=evolution(t,1000).at(-1)!.psi,b=evolution(t,2000).at(-1)!.psi;
  assert.ok(g.fidelity(a,b)>1-1e-5);close(q.norm2(a),1);
 }
 assert.ok(q.probs(evolution(100).at(-1)!.psi)[0]>.99);
 assert.ok(q.probs(evolution(1).at(-1)!.psi)[0]<.8);
});
test('gap minimum and non-monotonic finite-time following',()=>{const p=path(5);close(Math.min(...p.map(s=>s.gap)),Math.SQRT2);assert.ok(p.at(-1)!.ground>.9999);assert.ok(Math.min(...p.map(s=>s.ground))<.97);assert.ok(path(20).at(-1)!.ground<p.at(-1)!.ground);});
test('adjustable avoided crossing has an exact ground start and inverse-square time scale',()=>{
 for(const [gap,t] of [[1,12.5],[.5,49],[.25,192]]){
  const p=avoidedPath(t,gap),fine=avoidedPath(t,gap,16000);
  close(Math.min(...p.map(x=>x.gap)),gap);
  const initial=p[0].psi,r=Math.hypot(1,gap/2),h=q.Z.map((row,i)=>row.map((z,j)=>q.add(q.scale(z,-1),q.scale(q.X[i][j],-gap/2))));
  state(q.matVec(h,initial),initial.map(v=>q.scale(v,-r)));
  assert.ok(Math.abs(p.at(-1)!.ground-fine.at(-1)!.ground)<1e-5);
  assert.ok(p.at(-1)!.ground>.985);
 }
 close(adiabaticScale(.25)/adiabaticScale(.5),4);
 assert.ok(avoidedPath(12.5,.25).at(-1)!.ground<.8);
});

test('instantaneous gaps differ from the minimum gap on both paths',()=>{
 const p=path(5);
 close(p[0].gap,2);close(p.at(-1)!.gap,2);close(p[5].gap,Math.SQRT2);
 const lab=run('adiabatic',{time:'5'});
 lab.forEach((step,i)=>{
  close(Number(step.rows!.find(r=>r.label==='Instantaneous energy gap')!.value),p[i].gap,1e-5);
  close(Number(step.rows!.find(r=>r.label==='Minimum gap')!.value),Math.SQRT2,1e-5);
 });
 for(const minimum of [1,.5,.25]){
  const a=avoidedPath(1,minimum);
  close(a[0].gap,Math.sqrt(4+minimum**2));close(a.at(-1)!.gap,a[0].gap);close(a[5].gap,minimum);
 }
});

test('each displayed refinement difference compares the same time and Hamiltonian',()=>{for(const t of [1,5,20,50,100]){const coarse=path(t),fine=path(t,2000);run('adiabatic',{time:String(t)}).forEach((step,i)=>close(Number(step.rows!.find(r=>r.label.startsWith('Probability change on doubling'))!.value),Math.abs(coarse[i].ground-fine[i].ground),1e-8));}});

// Independent explicit component equations; no production gates, eigenkets, or integration helpers.
type Vec = [number,number,number,number];
type Field = (s:number)=>[number,number];
const refGround=(x:number,z:number):Vec=>{const r=Math.hypot(x,z);return [Math.sqrt((1-z/r)/2),0,Math.sqrt((1+z/r)/2),0];};
const refProb=(v:Vec,x:number,z:number)=>{const g=refGround(x,z);return (g[0]*v[0]+g[2]*v[2])**2+(g[0]*v[1]+g[2]*v[3])**2;};
function refPath(time:number,steps:number,field:Field,rk4=false){
 let v=refGround(...field(0));const out=[v],ds=1/steps;
 const add=(a:Vec,b:Vec,f:number)=>a.map((x,i)=>x+f*b[i]) as Vec;
 const deriv=(a:Vec,s:number):Vec=>{const [x,z]=field(s),[ar,ai,br,bi]=a;return [time*(z*ai+x*bi),-time*(z*ar+x*br),time*(x*ai-z*bi),-time*(x*ar-z*br)];};
 for(let k=0;k<steps;k++){
  if(rk4){const s=k*ds,a=deriv(v,s),b=deriv(add(v,a,ds/2),s+ds/2),c=deriv(add(v,b,ds/2),s+ds/2),d=deriv(add(v,c,ds),s+ds);v=v.map((x,i)=>x+ds*(a[i]+2*b[i]+2*c[i]+d[i])/6) as Vec;}
  else {const [x,z]=field((k+.5)*ds),r=Math.hypot(x,z),co=Math.cos(time*ds*r),si=Math.sin(time*ds*r)/r,[ar,ai,br,bi]=v;v=[co*ar+si*(z*ai+x*bi),co*ai-si*(z*ar+x*br),co*br+si*(x*ai-z*bi),co*bi-si*(x*ar-z*br)];}
  if((k+1)%(steps/10)===0)out.push(v);
 }return out;
}
test('each menu setting agrees with explicit component midpoint evolution and independent RK4',async()=>{
 const {avoidedSteps,guess,avoidedGuess}=await import('./adiabatic.ts');
 const configs=[...[1,5,20,50,100].map(time=>({time,steps:1000,field:(s:number):[number,number]=>[-(1-s),-s],actual:path(time)})),...[1,5,12.5,49,192,300].flatMap(time=>[1,.5,.25].map(gap=>({time,steps:avoidedSteps(time),field:(s:number):[number,number]=>[-gap/2,2*s-1],actual:avoidedPath(time,gap)})))];
 for(const {time,steps,field,actual} of configs){
  const mid=refPath(time,steps,field),ode=refPath(time,Math.max(10000,Math.ceil(time*100/10)*10),field,true);
  for(let i=0;i<11;i++){const s=i/10,[x,z]=field(s),a=actual[i];const v=mid[i];
   // Component agreement at 1e−10, fine ODE comparator inequality follows integrated norm of H-H_mid.
   state(a.psi,[q.c(v[0],v[1]),q.c(v[2],v[3])]);
   close(a.ground,refProb(v,x,z),1e-10);close(a.gap,2*Math.hypot(x,z),1e-12);
   const exact=ode[i],err=Math.hypot(...v.map((y,j)=>y-exact[j]));
   assert.ok(err<=time*Math.hypot(field(1)[0]-field(0)[0],field(1)[1]-field(0)[1])/(4*steps)+1e-7);
   assert.ok(a.psi.every(y=>q.abs2(y)>0));close(q.norm2(a.psi),1,1e-10);
  }
 }
 assert.equal(guess.answer,1);assert.equal(avoidedGuess.choices[avoidedGuess.answer],'4 times');
});
test('invalid paths rejected, zero runtime leaves the initial state unchanged',async()=>{
 for(const t of [-1,Infinity,NaN])assert.throws(()=>evolution(t));
 for(const n of [0,7,10.5,NaN])assert.throws(()=>evolution(1,n));
 for(const gap of [0,-1,Infinity,NaN]){assert.throws(()=>avoidedPath(1,gap));assert.throws(()=>adiabaticScale(gap));}
 for(const a of path(0))state(a.psi,[q.c(Math.SQRT1_2),q.c(Math.SQRT1_2)]);
 const a=avoidedPath(0,.5);for(const b of a)state(b.psi,a[0].psi);
});
