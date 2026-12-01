import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as grad,guess as gg} from './gradient-estimation.ts';
import {lab as ad,guess as ag} from './adiabatic-optimization.ts';
import {lab as q,guess as qg} from './qaoa.ts';
import {lab as v,guess as vg} from './qaoa-variants.ts';
import type {Lab,Step} from './gate-lab.ts';
type C=[number,number];type V=C[];
const c=(r:number,i=0):C=>[r,i],add=(a:C,b:C):C=>[a[0]+b[0],a[1]+b[1]],mul=(a:C,b:C):C=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sc=(a:C,b:number):C=>[a[0]*b,a[1]*b],exp=(x:number):C=>[Math.cos(x),Math.sin(x)],p=(a:C)=>a[0]**2+a[1]**2;
const near=(a:number,b:number,t=4e-11)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);
const check=(s:Step,vec:V)=>{near(s.state!.reduce((x,z)=>x+z.re*z.re+z.im*z.im,0),1);vec.forEach((z,i)=>{near(s.state![i].re,z[0]);near(s.state![i].im,z[1]);});};
const row=(s:Step,k:string)=>s.rows!.find(r=>r.label===k)!.value, rounded=(s:Step,k:string,n:number)=>near(+row(s,k),n,5e-6);
const choices=(l:Lab)=>l.controls.reduce<Record<string,string>[]>((a,c)=>a.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value}))),[{}]);
test('gradient: exact roots of unity in all 16 settings at every prefix',()=>{for(const s of choices(grad)){const a=+s.a,b=+s.b,steps=grad.run(s);type R=number[];const root=(k:number):R=>{let r=[0,0,0,0];k=((k%8)+8)%8;r[k%4]=k<4?1:-1;return r;},plus=(a:R,b:R,sign=1):R=>a.map((x,j)=>x+sign*b[j]),phase=(a:R,k:number):R=>a.reduce((r,x,j)=>plus(r,root(j+k),x),[0,0,0,0]);let e=Array.from({length:64},(_,k)=>root(a*(k>>3)+b*(k&7))),h=0;
 const verify=(k:number)=>{const vals=e.map(r=>r.reduce((z,x,j)=>add(z,sc(exp(j*Math.PI/4),x)),c(0))).map(z=>sc(z,1/(8*2**(h/2))));check(steps[k],vals);e.forEach((r,j)=>assert.equal(steps[k].state![j].re===0&&steps[k].state![j].im===0,r.every(x=>x===0)));};
 let k=0;verify(k);for(const off of [0,3]){const wire=(j:number)=>1<<(5-off-j);const swap=(i:number)=>((!!(i&wire(0)))!==(!!(i&wire(2))))?i^wire(0)^wire(2):i;e=e.map((_,i)=>e[swap(i)]);verify(++k);for(const j of [2,1,0]){for(let l=2;l>j;l--){const r=8/(2**(l-j+1));e=e.map((z,i)=>(i&wire(j))&&(i&wire(l))?phase(z,-r):z);verify(++k);}e=e.map((z,i)=>i&wire(j)?plus(e[i^wire(j)],z,-1):plus(z,e[i^wire(j)]));h++;verify(++k);}}
 const r=((a+8)%8)*8+(b+8)%8;assert.equal(steps.at(-1)!.state!.findIndex(z=>z.re||z.im),r);rounded(steps.at(-1)!,'First expected residue',(a+8)%8);rounded(steps.at(-1)!,'Second expected residue',(b+8)%8);}assert.equal(gg.answer,1);});
const rot=(v:V,mask:number,t:number)=>v.map((z,i)=>add(sc(z,Math.cos(t)),mul(c(0,-Math.sin(t)),v[i^mask])));
const cut=(z:number)=>{let w=z.toString(2).split('1').length-1;return w*(3-w);};
test('QAOA: 36 settings, amplitude sums by Hamming distance at all mixer prefixes',()=>{for(const s of choices(q)){const gamma=+s.gamma,beta=+s.beta,steps=q.run(s),initial=Array.from({length:8},()=>c(1/Math.sqrt(8))),ph=initial.map((z,i)=>mul(z,exp(-gamma*cut(i))));check(steps[0],initial);check(steps[1],ph);
 for(let j=1;j<=3;j++){const masks=Array.from({length:2**j},(_,k)=>k<<(3-j)),e=initial.map((_,i)=>masks.reduce((z,k)=>{const w=k.toString(2).split('1').length-1;let f=c(1);for(let m=0;m<w;m++)f=mul(f,c(0,-Math.sin(beta)));return add(z,sc(mul(f,ph[i^k]),Math.cos(beta)**(j-w)));},c(0)));check(steps[j+1],e);}const co=Math.cos(beta),si=Math.sin(beta),allEqual=sc(add(c(co**3,si**3),mul(exp(-2*gamma),c(-3*co*si**2,-3*co**2*si))),1/Math.sqrt(8)),optimal=1-2*p(allEqual),d=steps.at(-1)!;near(d.distribution!.p[1],optimal);rounded(d,'Expected cut',2*optimal);rounded(d,'Optimal cut probability',optimal);
 if(s.gamma===String(Math.atan(1/Math.sqrt(2)))&&s.beta===String(Math.atan(1/Math.sqrt(2))/2)){assert.equal(d.distribution!.p[0],0);for(const i of [0,7])assert.equal(p(c(steps[4].state![i].re,steps[4].state![i].im)),0);}
 }assert.equal(qg.answer,1);});
test('QAOA mixers: all eight settings, prefix states, support and feasible probability',()=>{for(const s of choices(v)){const beta=+s.beta,steps=v.run(s),initial=[c(0),c(1),c(0),c(0)];check(steps[0],initial);
 if(s.mixer==='exchange'){check(steps[1],[c(0),c(Math.cos(beta)),c(0,-Math.sin(beta)),c(0)]);assert.equal(p(c(steps[1].state![0].re,steps[1].state![0].im)),0);if(beta===Math.PI/2)assert.equal(p(c(steps[1].state![1].re,steps[1].state![1].im)),0);}
 else{check(steps[1],rot(initial,2,beta));check(steps[2],rot(rot(initial,2,beta),1,beta));}
 const feasible=s.mixer==='exchange'?1:Math.cos(beta)**4+Math.sin(beta)**4;rounded(steps.at(-1)!,'Feasible probability',feasible);rounded(steps.at(-1)!,'Violation probability',1-feasible);
 }assert.equal(vg.answer,0);});
// Independent RK4 integration on the original continuous schedule.
test('adiabatic: all 20 settings, gap and every checkpoint against high resolution RK4',()=>{for(const s of choices(ad)){const g=+s.g,T=+s.T,N=4096,h=1/N,steps=ad.run(s),f=(u:number,y:V):V=>[mul(c(0,T),add(sc(y[0],u*g),sc(y[1],1-u))),mul(c(0,T),add(sc(y[0],1-u),sc(y[1],-u*g)))],shift=(y:V,z:V,t:number)=>y.map((a,i)=>add(a,sc(z[i],t)));let y=[c(Math.SQRT1_2),c(Math.SQRT1_2)];check(steps[0],y);
 for(let i=0;i<N;i++){const u=i*h,k1=f(u,y),k2=f(u+h/2,shift(y,k1,h/2)),k3=f(u+h/2,shift(y,k2,h/2)),k4=f(u+h,shift(y,k3,h));y=y.map((z,j)=>add(z,sc(add(add(k1[j],k4[j]),sc(add(k2[j],k3[j]),2)),h/6)));if((i+1)%(N/4)===0){const j=(i+1)/(N/4),st=steps[j];st.state!.forEach((z,k)=>{near(z.re,y[k][0],.0003);near(z.im,y[k][1],.0003);});near(st.state!.reduce((n,z)=>n+z.re*z.re+z.im*z.im,0),1);rounded(st,'Target |0⟩ probability',st.state![0].re**2+st.state![0].im**2);rounded(st,'Minimum path gap',2*g/Math.sqrt(1+g*g));}}
 }assert.equal(ag.answer,1);});
