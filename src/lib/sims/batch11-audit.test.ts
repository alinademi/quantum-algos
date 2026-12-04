import test from 'node:test';
import assert from 'node:assert/strict';
import {probs} from '../quantum.ts';
import type {Lab, Step} from './gate-lab.ts';
import type {Guess} from '../guess.ts';
const ids=["dqi","sdp-solvers","variational","ansatz","parameter-shift","vqe","adapt-vqe","vqd","imaginary-time","subspace-methods","barren-plateaus","data-encoding","quantum-kernels","qnn","quantum-generative","qpca","recommendation","tda","classical-shadows","quantum-data-advantage"];
const close=(a:number,b:number,t=1e-5)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const row=(s:Step,label:string)=>Number(s.rows!.find(r=>r.label===label)!.value);
const rad=(x:string)=>Number(x)*Math.PI/180;
for(const id of ids) test(id+' independent finite-menu oracle',async()=>{
 const {lab,guess}: {lab: Lab; guess: Guess}=await import('./'+id+'.ts');
 assert.equal(guess.answer,0);
 let settings=[{}] as Record<string,string>[];
 for(const c of lab.controls)settings=settings.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value})));
 for(const v of settings){
 const a=lab.run(v),s=a.at(-1)!,p=s.distribution?.p??(s.state?probs(s.state):[]),n=(k:string)=>Number(v[k]);
 for(const step of a){const q=step.distribution?.p??(step.state?probs(step.state):null);if(q){assert.ok(q.every(x=>Number.isFinite(x)&&x>=0&&x<=1+1e-12));close(q.reduce((x,y)=>x+y,0),1,1e-12)}}
 switch(id){
 case 'dqi': {const w=Array.from({length:4},(_,x)=>(1+n('a')*[(x&1),(x>>1),(x&1)^(x>>1)].reduce((t,z,i)=>t+(z===+v.b[i]?1:-1),0))**2);p.forEach((x,i)=>close(x,w[i]/w.reduce((a,b)=>a+b,0),1e-12));break}
 case 'sdp-solvers':close(p[1],n('c'));assert.equal(a[0].rows!.find(r=>r.label==='Feasible')!.value,n('p')<=n('c')?'yes':'no');break;
 case 'variational':{let t=n('theta');for(const st of a){close(row(st,'Energy'),Math.cos(t),1e-5);close(row(st,'Gradient'),-Math.sin(t),1e-5);t+=n('rate')*Math.sin(t)}break}
 case 'ansatz':close(row(s,'Bell target fidelity |⟨ψ|φ⟩|²'),v.entangle==='yes'?(1+Math.sin(rad(v.theta)))/2:Math.cos(rad(v.theta)/2)**2/2);break;
 case 'parameter-shift':{const t=rad(v.theta);close(row(a[0],'Expectation'),-Math.sin(t));close(row(a[1],'Expectation'),Math.sin(t));close(row(s,'Parameter-shift derivative'),-Math.sin(t));close(row(s,'Analytic derivative'),-Math.sin(t));close(row(s,'Central finite difference'),-Math.sin(t));break}
 case 'vqe':close(row(s,'Trial energy'),n('a')*Math.sin(rad(v.theta))+n('b')*Math.cos(rad(v.theta)),1e-5);close(row(s,'Exact ground energy'),-Math.hypot(n('a'),n('b')),1e-5);close(row(s,'Variational energy gap'),n('a')*Math.sin(rad(v.theta))+n('b')*Math.cos(rad(v.theta))+Math.hypot(n('a'),n('b')));assert.ok(row(s,'Variational energy gap')>=-1e-12);break;
 case 'adapt-vqe':close(row(a[0],'X gradient'),0);close(row(a[0],'Y gradient'),n('g'));close(row(s,'Energy'),n('g')===0?1:-Math.hypot(n('g'),1),1e-5);assert.equal(a[0].rows!.find(r=>r.label==='Selected operator')!.value,n('g')===0?'none':'Y');close(row(s,'Exact lower bound'),-Math.hypot(n('g'),1));break;
 case 'vqd':{const q=Math.cos(rad(v.theta)/2)**2;close(row(s,'Physical energy'),1-2*q);close(row(s,'Ground overlap squared'),q);close(row(s,'Deflated objective'),1+(n('beta')-2)*q);close(row(s,'Minimum possible objective'),Math.min(1,n('beta')-1));break}
 case 'imaginary-time':for(let i=0;i<a.length;i++){const q=(1-n('p'))*Math.exp(-2*n('tau')*i/4);const expected=q/(n('p')+q);close(probs(a[i].state!)[1],expected,1e-12);close(probs(a[i].state!)[0],1-expected,1e-12);close(row(a[i],'Energy'),expected);assert.ok(a[i].state!.every(z=>z.im===0))}break;
 case 'subspace-methods':{const e=2*Math.sin(rad(v.theta))**2;close(row(s,'Lowest Ritz energy'),Math.min(1,e));close(row(s,'Second Ritz energy'),Math.max(1,e));break}
 case 'barren-plateaus':{const moment=[0,Math.PI/2,Math.PI,3*Math.PI/2].reduce((t,x)=>t+Math.sin(x)**2/4,0);a.forEach((st,i)=>{const expected=moment**(i+1);assert.ok(Math.abs(row(st,'Global gradient variance')-expected)<=expected*1e-5);assert.ok(Math.abs(row(st,'Global RMS gradient')-Math.sqrt(expected))<=Math.sqrt(expected)*1e-5);close(row(st,'Global gradient mean'),0);close(row(st,'Local gradient variance'),.5)});break}
 case 'data-encoding':{const [x,y]=v.pair.split(',').map(Number),cx=Math.cos(x/2),sx=Math.sin(x/2),cy=Math.cos(y/2),sy=Math.sin(y/2),norm=Math.hypot(x,y),index=2*Number(x>=.5)+Number(y>=.5);const states=[Array.from({length:4},(_,i)=>i===index?1:0),[cx*cy,cx*sy,sx*cy,sx*sy],[x/norm,y/norm]];a.forEach((step,j)=>{assert.equal(step.state!.length,states[j].length);step.state!.forEach((z,i)=>{close(z.re,states[j][i],1e-12);close(z.im,0,1e-12)})});close(row(s,'Original Euclidean norm'),norm);break}
 case 'quantum-kernels':close(p[0],(1+Math.cos((rad(v.x)-rad(v.y))/2)**2)/2,1e-12);break;
 case 'qnn':{const q=(1-Math.cos(rad(v.x))*Math.cos(rad(v.theta)))/2;close(row(s,'Prediction P(q1 = 1)'),q);close(row(s,'Squared loss'),(q-n('target'))**2);break}
 case 'quantum-generative':{const q=(1-Math.cos(rad(v.theta)))/2;close(p[3],q,1e-12);assert.equal(p[1],0);assert.equal(p[2],0);close(row(s,'Total variation distance'),Math.abs(q-n('target')));break}
 case 'qpca':{const m=2**n('n'),phi=v.u==='0'?n('p'):1-n('p');for(let y=0;y<m;y++){let re=0,im=0;for(let k=0;k<m;k++){const t=2*Math.PI*k*(phi-y/m);re+=Math.cos(t)/m;im+=Math.sin(t)/m}close(p[y],re*re+im*im,1e-12)}break}
 case 'recommendation':{const [x,y]=v.u.split(',').map(Number);const w=[x,y,x+y,x-y];assert.deepEqual(s.distribution!.labels,['A','B','C','D']);p.forEach((q,i)=>{close(q,w[i]**2/(3*(x*x+y*y)),1e-12);close(row(s,'Signed score '+'ABCD'[i]),w[i])});break}
 case 'tda':{const filled=v.complex==='filled triangle',path=v.complex==='path';close(row(s,'Rank ∂1'),2);close(row(s,'Rank ∂2'),filled?1:0);close(row(s,'β0'),1);close(row(s,'β1'),v.complex==='triangle boundary'?1:0);const expected=path?['-1 0','1 -1','0 1']:['-1 0 -1','1 -1 0','0 1 1'];expected.forEach((x,i)=>assert.equal(a[0].rows!.find(r=>r.label==='∂1 row '+i)!.value,x));(path?['no face','no face']:filled?['1','1','-1']:['no face','no face','no face']).forEach((x,i)=>assert.equal(a[0].rows!.find(r=>r.label==='∂2 row '+i)!.value,x));break}
 case 'classical-shadows':{const st=['+','−','+i','−i','0','1'].indexOf(v.state),axis=['X','Y','Z'].indexOf(v.P),mu=Math.floor(st/2)===axis?(st%2?-1:1):0;assert.deepEqual(s.distribution!.labels,['X +','X −','Y +','Y −','Z +','Z −']);p.forEach((q,i)=>close(q,Math.floor(i/2)===Math.floor(st/2)?(i%2===st%2?1/3:0):1/6,1e-12));assert.deepEqual(s.estimate!.values,Array.from({length:6},(_,i)=>Math.floor(i/2)===axis?(i%2?-3:3):0));close(row(s,'Estimator mean'),mu);close(row(s,'Exact Pauli expectation'),mu);close(row(s,'Estimator variance'),3-mu*mu);break}
 case 'quantum-data-advantage':{const x=n('p'),y=1-x,purity=x*x+y*y;assert.deepEqual(a[0].distribution!.labels,['00','01','10','11']);a[0].distribution!.p.forEach((q,i)=>close(q,[x*x,x*y,x*y,y*y][i],1e-12));assert.deepEqual(s.distribution!.labels,['symmetric','antisymmetric']);close(p[0],1-x*y,1e-12);close(p[1],x*y,1e-12);close(row(s,'SWAP expectation / purity'),purity);break}
 }
 }
 console.log(id,settings.length);
});
