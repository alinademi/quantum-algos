import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLabs,close,value } from './gate-lab-checks.ts';
import { c,add,mul,scale,matMul,matVec,abs2,probs,X,Y,Z,type C,type Matrix } from '../quantum.ts';

const ids=['parameter-shift','pell-number-fields','qaoa-variants','qdrift','qpca','qsp','quantum-counting','quantum-generative','quantum-walks','qubitization'];
const {run,last}=await checkLabs(ids);
const rounded=(a:number,b:number)=>close(a,b,Math.max(1e-9,5.1e-6*Math.abs(b)));
const kron=(A:Matrix,B:Matrix):Matrix=>A.flatMap(row=>B.map(r=>row.flatMap(a=>r.map(b=>mul(a,b)))));
const ident=(n:number):Matrix=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>c(+(i===j))));
const plus=(a:Matrix,b:Matrix)=>a.map((r,i)=>r.map((x,j)=>add(x,b[i][j])));
const times=(a:Matrix,k:C)=>a.map(r=>r.map(x=>mul(x,k)));
function evolution(h:Matrix,t:number){
 // Exponential by Taylor series, not the lab's closed two-state rotations.
 let a=ident(h.length),term=a;
 for(let n=1;n<=50;n++){term=times(matMul(h,term),c(0,-t/n));a=plus(a,term);}
 return a;
}
const match=(a:C[],b:C[])=>a.forEach((z,i)=>{close(z.re,b[i].re,1e-10);close(z.im,b[i].im,1e-10);});

test('parameter-shift: exponentiated Y and its commutator with Z give the slope independently',()=>{
 for(const theta of [0,30,45,90,120,180,270]){
  const t=theta*Math.PI/180,start=[c(1),c(0)],s=run('parameter-shift',{theta:String(theta)}),ry=(a:number)=>matVec(evolution(Y,a/2),start);
  const exp=(v:C[],P:Matrix)=>v.reduce((sum,z,j)=>sum+mul(c(z.re,-z.im),matVec(P,v)[j]).re,0);
  const d=times(plus(matMul(Y,Z),times(matMul(Z,Y),c(-1))),c(0,.5));
  match(s[0].state!,ry(t+Math.PI/2));match(s[1].state!,ry(t-Math.PI/2));
  rounded(value(s[0],'Expectation'),exp(ry(t+Math.PI/2),Z));rounded(value(s[1],'Expectation'),exp(ry(t-Math.PI/2),Z));
  for(const label of ['Parameter-shift derivative','Analytic derivative','Central finite difference'])rounded(value(s[2],label),exp(ry(t),d));
 }
});

test('Pell: fundamental solution from convergents and powers from binomial expansion',()=>{
 for(const D of [2,3,5,6,7,13]){
  const a0=Math.floor(Math.sqrt(D));let m=0,den=1,a=a0,u0=0n,u1=1n,v0=1n,v1=0n;
  for(;;){
   [u0,u1]=[u1,BigInt(a)*u1+u0];[v0,v1]=[v1,BigInt(a)*v1+v0];
   if(u1*u1-BigInt(D)*v1*v1===1n)break;
   m=den*a-m;den=(D-m*m)/den;a=Math.floor((a0+m)/den);
  }
  const s=run('pell-number-fields',{D:String(D),k:'4'}),d=BigInt(D);
  for(let k=1;k<=4;k++){
   let x=0n,y=0n,b=1n;
   for(let j=0;j<=k;j++){
    const term=b*u1**BigInt(k-j)*v1**BigInt(j)*d**BigInt(j>>1);
    if(j%2)y+=term;else x+=term;
    b=b*BigInt(k-j)/BigInt(j+1);
   }
   const get=(name:string)=>s[k-1].rows!.find(r=>r.label===name)!.value;
   assert.equal(get('x'),String(x));assert.equal(get('y'),String(y));assert.equal(x*x-d*y*y,1n);
   rounded(value(s[k-1],'log(x+y√D)'),Math.log(Number(x)+Number(y)*Math.sqrt(D)));
   rounded(value(s[k-1],'Fundamental log period'),Math.log(Number(u1)+Number(v1)*Math.sqrt(D)));
  }
 }
});

test('QAOA mixers: tensor Pauli generators exponentiated as complete 4x4 matrices',()=>{
 const exchange=times(plus(kron(X,X),kron(Y,Y)),c(.5));
 const independent=plus(kron(X,ident(2)),kron(ident(2),X));
 for(const beta of [0,.3,Math.PI/4,Math.PI/2])for(const mixer of ['exchange','independent']){
  const s=last('qaoa-variants',{beta:String(beta),mixer}),a=matVec(evolution(mixer==='exchange'?exchange:independent,beta),[c(0),c(1),c(0),c(0)]),p=probs(a);
  match(s.state!,a);
  rounded(value(s,'Feasible probability'),p[1]+p[2]);rounded(value(s,'Violation probability'),p[0]+p[3]);
 }
});

test('qDRIFT: independent real Bloch rotations reproduce averaged channel and state error',()=>{
 for(const a of [1,.5,2,-1])for(const b of [1,.5,2,-1])for(const t of [1,2,.5])for(const n of [1,2,4,16,64]){
  const lambda=Math.abs(a)+Math.abs(b),p=Math.abs(a)/lambda,ang=2*lambda*t/n;
  const ax=Math.sign(a)*ang,az=Math.sign(b)*ang;
  let x=0,y=0,z=1;
  for(let j=0;j<n;j++){
   [x,y,z]=[p*x+(1-p)*(x*Math.cos(az)-y*Math.sin(az)),
    p*(y*Math.cos(ax)-z*Math.sin(ax))+(1-p)*(x*Math.sin(az)+y*Math.cos(az)),
    p*(y*Math.sin(ax)+z*Math.cos(ax))+(1-p)*z];
  }
  const r=Math.hypot(a,b),v=2*r*t,C=Math.cos(v),S=Math.sin(v);
  const exact=[a*b/r**2*(1-C),-a/r*S,C+b*b/r**2*(1-C)];
  const s=last('qdrift',{a:String(a),b:String(b),t:String(t),n:String(n)});
  close(s.distribution!.p[0],(1+z)/2,1e-10);close(s.distribution!.p[1],(1-z)/2,1e-10);
  rounded(value(s,'Exact p(1)'),(1-exact[2])/2);rounded(value(s,'Density Frobenius difference'),Math.hypot(x-exact[0],y-exact[1],z-exact[2])/Math.SQRT2);
  rounded(value(s,'Term X probability'),p);rounded(value(s,'λ'),lambda);
 }
});

test('QSP: independent X-eigenbasis diagonal signal and phase mixing',()=>{
 for(const x of [.5,-1,-.5,0,1])for(const d of [1,2,3,4,5])for(const phi of [0,.3,Math.PI/4,Math.PI/2]){
  const alpha=Math.acos(x),eplus=c(Math.cos(alpha),Math.sin(alpha)),eminus=c(Math.cos(alpha),-Math.sin(alpha));
  let a=c(Math.SQRT1_2),b=c(Math.SQRT1_2);
  for(let j=0;j<d;j++){
   if(j)[a,b]=[add(scale(a,Math.cos(phi)),mul(c(0,-Math.sin(phi)),b)),add(mul(c(0,-Math.sin(phi)),a),scale(b,Math.cos(phi)))];
   a=mul(a,eplus);b=mul(b,eminus);
  }
  match(last('qsp',{x:String(x),d:String(d),phi:String(phi)}).state!,[scale(add(a,b),Math.SQRT1_2),scale(add(a,scale(b,-1)),Math.SQRT1_2)]);
 }
});

test('qPCA: each diagonal eigenstate has Dirichlet-kernel probability and actual weight',()=>{
 for(const p of [.25,.125,.3,.5,.75])for(const u of ['0','1'])for(const n of [2,3,4,5]){
  const s=run('qpca',{p:String(p),u,n:String(n)}),K=2**n,f=u==='0'?p:1-p;
  const end=s.at(-1)!;rounded(value(end,'Actual eigenphase'),f);rounded(value(end,'Grid spacing'),1/K);close(s[0].distribution!.p[0],p);
  end.distribution!.p.forEach((actual,y)=>{
   const d=Math.PI*(f-y/K),v=Math.sin(d);
   close(actual,Math.abs(v)<1e-12?1:(Math.sin(K*d)/(K*v))**2,1e-10);
  });
 }
});

test('quantum counting: full sixteen-item phase oracle and diffusion, not the two-eigenphase mixture',()=>{
 for(const M of [0,1,2,4,7,16])for(const t of [3,4,5]){
  const N=16,K=2**t,branches:number[][]=[];
  let a=Array(N).fill(1/4);
  for(let k=0;k<K;k++){
   branches.push(a);const marked=a.map((v,j)=>j<M?-v:v),mean=marked.reduce((x,y)=>x+y,0)/N;a=marked.map(x=>2*mean-x);
  }
  const s=last('quantum-counting',{M:String(M),t:String(t)}),p=s.distribution!.p;
  for(let y=0;y<K;y++){
   const expected=Array.from({length:N},(_,j)=>branches.reduce((sum,b,k)=>add(sum,c(b[j]*Math.cos(2*Math.PI*k*y/K)/K,-b[j]*Math.sin(2*Math.PI*k*y/K)/K)),c(0))).reduce((r,z)=>r+abs2(z),0);
   close(p[y],expected,1e-10);
   close(Number(s.distribution!.labels[y].split(' → ')[1]),N*Math.sin(Math.PI*y/K)**2,.00051);
  }
  const bound=2*Math.PI*Math.sqrt(M*(N-M))/K+Math.PI**2*N/K**2;
  assert.ok(p.reduce((total,q,y)=>total+(Math.abs(N*Math.sin(Math.PI*y/K)**2-M)<=bound+1e-10?q:0),0)>=8/Math.PI**2-1e-10);
  assert.equal(value(s,'Controlled Grover applications'),K-1);
 }
});

test('Born machine: full two-qubit generator and target distance across all settings',()=>{
 const cnot=[[c(1),c(0),c(0),c(0)],[c(0),c(1),c(0),c(0)],[c(0),c(0),c(0),c(1)],[c(0),c(0),c(1),c(0)]];
 for(const theta of [0,30,60,90,120,150,180])for(const target of [0,.25,.5,.75,1]){
  const generator=kron(Y,ident(2)),expected=matVec(cnot,matVec(evolution(generator,theta*Math.PI/360),[c(1),c(0),c(0),c(0)])),p=probs(expected),q=[1-target,0,0,target];
  const s=last('quantum-generative',{theta:String(theta),target:String(target)});
  match(s.state!,expected);rounded(value(s,'Total variation distance'),p.reduce((a,v,j)=>a+Math.abs(v-q[j]),0)/2);rounded(value(s,'Generated P(11)'),p[3]);
 }
});

test('coined walk: exhaustive path histories add signed amplitudes before squaring',()=>{
 const starts:Record<string,C[]>={'0':[c(1),c(0)],'1':[c(0),c(1)],'+':[c(Math.SQRT1_2),c(Math.SQRT1_2)],'+i':[c(Math.SQRT1_2),c(0,Math.SQRT1_2)]};
 for(const coin of Object.keys(starts)){
  const all=run('quantum-walks',{coin,steps:'6'});
  for(let t=0;t<=6;t++){
   const target=Array.from({length:32},()=>c(0));let classical=Array(16).fill(0);
   for(let path=0;path<2**t;path++){
    for(let initial=0;initial<2;initial++){
     let pos=8,old=initial,amp=starts[coin][initial];
     for(let j=0;j<t;j++){
      const next=(path>>j)&1;pos+=next?1:-1;amp=scale(amp,(old&&next?-1:1)*Math.SQRT1_2);old=next;
     }
     target[old*16+pos]=add(target[old*16+pos],amp);if(!initial)classical[pos]+=2**-t;
    }
   }
   const p=classical.map((_,i)=>abs2(target[i])+abs2(target[16+i])),s=all[t];
   s.distribution!.p.forEach((v,i)=>close(v,p[i],1e-10));
   const mean=p.reduce((a,v,i)=>a+(i-8)*v,0);
   rounded(value(s,'Quantum variance'),p.reduce((a,v,i)=>a+v*(i-8-mean)**2,0));
   rounded(value(s,'Classical variance'),classical.reduce((a,v,i)=>a+v*(i-8)**2,0));
  }
 }
});

test('qubitization: construct two-eigenvalue block dilation and helper reflection independently',()=>{
 for(const x of [-1,-.5,0,.5,1])for(const d of [1,2,3,4,5]){
  const A=[[c(x),c(0)],[c(0),c(.3)]],B=[[c(Math.sqrt(1-x*x)),c(0)],[c(0),c(Math.sqrt(1-.09))]];
  const U=[...A.map((r,j)=>[...r,...B[j]]),...B.map((r,j)=>[...r,...A[j].map(z=>scale(z,-1))])];
  const W=matMul(kron(Z,ident(2)),U);let a=[c(1),c(0),c(0),c(0)];
  for(let j=0;j<d;j++)a=matVec(W,a);
  const s=last('qubitization',{x:String(x),d:String(d)});
  match(s.state!,[a[0],a[2]]);rounded(value(s,'Return amplitude'),a[0].re);close(Math.cos(value(s,'Eigenphase angle in radians')),x,1e-5);
 }
});
