import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLabs,close,matrix,value} from './gate-lab-checks.ts';
import { I, X, Y, Z, c,add,scale,mul,inner,matMul,dagger,matVec,ket0,ket1,probs } from '../quantum.ts';
import { eye } from './gate-lab.ts';
import {twoEvolution,block,pow,walk} from './algorithm-hamiltonian.ts';
import {transformedEntry} from './qsvt.ts';
import {fermion} from './fermion-mapping.ts';
const {last,run}=await checkLabs(['simulation','analog-simulation','trotter','qdrift','lcu','block-encoding','qsp','qubitization','qsvt','fermion-mapping','electronic-structure','ground-state-prep','early-ft-qpe','femoco','condensed-matter','lattice-gauge','gibbs-sampling','hamiltonian-learning']);
test('exact Hamiltonian evolution and spin-exchange odds agree with analytic solutions',()=>{
 for(const a of [0,.5,1,2])for(const b of [0,.5,1,2])for(const t of [0,.5,1,3]){
  const u=twoEvolution(a,b,t),r=Math.hypot(a,b);matrix(matMul(dagger(u),u),I);close(probs(matVec(u,ket0()))[1],r?(a/r*Math.sin(r*t))**2:0);
 }
 for(const J of ['-1','0','1','2'])for(const t of ['0','0.5','1','2','3'])close(probs(last('condensed-matter',{J,t}).state!)[2],Math.sin(+J*+t/2)**2);
});
test('block encoding is unitary and its cubic walk gives the exact Chebyshev polynomial',()=>{
 for(const a of [-1,-.5,0,.25,.5,1])for(const b of [-1,-.5,0,.5,1]){
  const u=block(a,b);matrix(matMul(dagger(u),u),eye(4));const w=pow(walk(a,b),3);close(w[0][0].re,4*a**3-3*a);close(w[1][1].re,4*b**3-3*b);
 }
});
test('Jordan-Wigner matrices satisfy canonical anticommutation for all three modes',()=>{
 const sum=(a:any,b:any)=>a.map((r:any,i:number)=>r.map((x:any,j:number)=>add(x,b[i][j])));
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  const a=fermion(3,j,false),b=fermion(3,k,true);
  matrix(sum(matMul(a,b),matMul(b,a)),j===k?eye(8):eye(8).map(r=>r.map(()=>c(0))));
  const d=fermion(3,k,false);matrix(sum(matMul(a,d),matMul(d,a)),eye(8).map(r=>r.map(()=>c(0))));
 }
});
test('filter zero ground weight stays zero; gauge-conserving term stays in sector',()=>{
 close(value(last('ground-state-prep',{p:'0'}),'Conditional ground weight'),0);
 for(const time of ['0','0.5','1','1.5707963267948966'])close(value(last('lattice-gauge',{term:'X⊗X⊗X',time}),'Probability in physical sector'),1);
});
test('QSP with an intermediate phase agrees with a direct two-use expansion',()=>{
 for(const x of ['-1','-0.5','0','0.5','1'])for(const phi of ['0','0.3','0.7853981633974483','1.5707963267948966']){
  const s=last('qsp',{x,d:'2',phi}).state![0],a=+x,p=+phi;
  close(s.re,(2*a*a-1)*Math.cos(p));close(s.im,-Math.sin(p));
 }
});
test('first- and second-order Trotter vector errors converge with independent exact reference',()=>{
 for(const t of [.5,1,2,3])for(const method of ['First order','Second order']){
  const ref=[c(Math.cos(Math.SQRT2*t),-Math.sin(Math.SQRT2*t)/Math.SQRT2),c(0,-Math.sin(Math.SQRT2*t)/Math.SQRT2)];
  const err=(r:number)=>{
   const s=last('trotter',{t:String(t),r:String(r),method}).state!;
   return Math.hypot(...s.flatMap((z,j)=>[z.re-ref[j].re,z.im-ref[j].im]));
  };
  const r=256,ratio=err(r)/err(2*r);
  close(ratio,method==='First order'?2:4,.025);
  const s=last('trotter',{t:String(t),r:'4',method});
  close(value(s,'Term exponentials (after merging)'),method==='First order'?8:9);
 }
});
test('phased QSVT selected block equals independent odd-polynomial expansion',()=>{
 for(const a of [0,.25,.5,.75,1])for(const b of [0,.5,.75,1])for(const phi of [0,.3,Math.PI/4,Math.PI/2])for(const input of ['0','1','+']){
  const step=last('qsvt',{a:String(a),b:String(b),input,phi:String(phi)}),s=step.state!;
  close(value(step,'Helper 0 probability'),probs(s)[0]+probs(s)[1],1e-6);
  for(const [j,x] of [a,b].entries()){
   const coeff=input==='+'?1/Math.SQRT2:+(input===String(j));
   const z=transformedEntry(x,phi);close(s[j].re,coeff*z.re);close(s[j].im,coeff*z.im);
   close(s[j].re,coeff*(4*x**3-3*x)*Math.cos(phi));
   close(s[j].im,-coeff*x*Math.sin(phi));
  }
 }
});
test('analog transfer, qDRIFT one-step mixture and LCU selected sectors',()=>{
 for(const J of [0,.5,1,2])for(const delta of [0,1,2,4])for(const t of [0,.5,1,2,3]){const r=Math.hypot(J,delta/2);close(probs(last('analog-simulation',{J:String(J),delta:String(delta),t:String(t)}).state!)[1],r?(J/r*Math.sin(r*t))**2:0);}
 for(const a of [-1,.5,1,2])for(const b of [-1,.5,1,2])for(const t of [.5,1,2])close(last('qdrift',{a:String(a),b:String(b),t:String(t),n:'1'}).distribution!.p[1],Math.abs(a)/(Math.abs(a)+Math.abs(b))*Math.sin((Math.abs(a)+Math.abs(b))*t)**2);
 for(const p of [0,.25,.5,.75,1])for(const input of ['0','1','+','−','+i']){
  const steps=run('lcu',{p:String(p),input}),meas=steps.find(x=>x.title==='Measure helper')!;
  const reX=input==='+'?1:input==='−'?-1:0;
  close(meas.distribution!.p[0],(1-p)**2+p*p+2*p*(1-p)*reX);
 }
});
test('electronic spectra, ground filters, Ramsey probes and Gibbs states obey independent identities',()=>{
 for(const a of [-1,0,1,2])for(const b of [.5,1,2])for(const input of ['0','1']){
  const s=last('electronic-structure',{a:String(a),b:String(b),input});
  const H=Z.map((row,i)=>row.map((z,j)=>add(scale(z,a),scale(X[i][j],b))));
  const psi=input==='0'?ket0():ket1(),Hpsi=matVec(H,psi),r=Math.sqrt(inner(Hpsi,Hpsi).re);
  const projector=I.map((row,i)=>row.map((z,j)=>scale(add(z,scale(H[i][j],-1/r)),.5)));
  close(s.distribution!.p[0],inner(psi,matVec(projector,psi)).re);close(value(s,'Ground energy'),-r,1e-5);close(value(s,'Excited energy'),r,1e-5);
 }
 for(const p of [0,.1,.5,1])for(const gap of [.25,1,2])for(const beta of [0,1,2,4]){
  const s=last('ground-state-prep',{p:String(p),gap:String(gap),beta:String(beta)}),w=p+(1-p)*Math.exp(-2*beta*gap);
  close(s.condition!.p,w);close(probs(s.state!)[0],p/w);
 }
 for(const phi of [.11,.25,.375,.7])for(const k of [1,2,4,8,16])for(const axis of ['X','Y']){
  const alpha=2*Math.PI*k*phi,s=last('early-ft-qpe',{phi:String(phi),k:String(k),axis});close(s.distribution!.p[0],axis==='X'?Math.cos(alpha/2)**2:Math.cos(alpha/2-Math.PI/4)**2);
 }
 for(const beta of [0,.5,1,2,5])for(const delta of [.25,1,2]){
  const s=last('gibbs-sampling',{beta:String(beta),delta:String(delta)});close(s.distribution!.p[1]/s.distribution!.p[0],Math.exp(-beta*delta));
 }
 for(const omega of [1,2,3,5])for(const t of [.5,1,2,3])for(const axis of ['X','Y']){
  const s=last('hamiltonian-learning',{omega:String(omega),t:String(t),axis}),a=omega*t;close(s.distribution!.p[0],Math.cos(a/2-(axis==='Y'?Math.PI/4:0))**2);
 }
});
test('qubitization return amplitude and FeMoco throughput benchmark',()=>{
 for(const x of [-1,-.5,0,.5,1])for(const d of [1,2,3,4,5])close(last('qubitization',{x:String(x),d:String(d)}).state![0].re,Math.cos(d*Math.acos(x)));
 for(const g of [5.3e9,3.2e10,1e14])for(const rate of [1e3,1e4,1e6])close(value(last('femoco',{g:String(g),rate:String(rate)}),'Seconds'),g/rate,.01);
});

test('FeMoco guess matches the independent throughput bound',async()=>{const {guess}=await import('./femoco.ts');assert.equal(guess.choices[guess.answer],String(1e14/1000));});

// #397: Switch fixed Hamiltonians in chronological order, not one exponential of their integral.
test('noncommuting unit-time X then Z has a Y component absent from the integrated exponential',()=>{
 const C=Math.cos(1),S=Math.sin(1),x=twoEvolution(1,0,1),z=twoEvolution(0,1,1);
 const ordered=matMul(z,x),reversed=matMul(x,z),integrated=twoEvolution(1,1,1);
 // Independent scalar Pauli expansion of each ordered product.
 const expected=(sign:number)=>I.map((row,i)=>row.map((v,j)=>
   add(add(scale(v,C*C),mul(c(0,-C*S),add(X[i][j],Z[i][j]))),mul(c(0,sign*S*S),Y[i][j]))));
 matrix(ordered,expected(-1));matrix(reversed,expected(1));
 const yCoeff=(u:typeof I)=>{const yu=matMul(Y,u);return scale(add(yu[0][0],yu[1][1]),.5)};
 close(yCoeff(ordered).re,0);close(yCoeff(ordered).im,-S*S);
 close(yCoeff(reversed).im,S*S);
 close(yCoeff(integrated).re,0);close(yCoeff(integrated).im,0);
 // Nonzero versus zero coefficient is invariant under multiplication by any global phase.
 assert.ok(Math.hypot(yCoeff(ordered).re,yCoeff(ordered).im)>.7);
 matrix(matMul(dagger(ordered),ordered),I);
 matrix(matMul(dagger(reversed),reversed),I);
});
