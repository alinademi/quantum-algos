import test from 'node:test';
import assert from 'node:assert/strict';
import { probs,c,abs,sub,expi,matVec,RY,ket0,basis,abs2,apply1,cnot,kron,Z,RZ } from '../quantum.ts';
import { deg,fidelity } from './gate-lab.ts';
import { checkLabs,close,value } from './gate-lab-checks.ts';
import { bracket } from './jones-polynomial.ts';
const {run,last}=await checkLabs(['data-encoding','quantum-kernels','qnn','quantum-generative','qpca','recommendation','tda','classical-shadows','quantum-data-advantage','mc-speedup','option-pricing','markov-speedup','rcs','xeb','boson-sampling','gbs','iqp','otoc-echoes','simon-attacks','state-prep','qram','jones-polynomial']);
test('QNN prediction and shadow mean have independent analytic expectations',()=>{
 for(const x of ['0','45','90','135','180'])for(const theta of ['0','45','90','135','180'])close(value(last('qnn',{x,theta}),'Prediction P(q1 = 1)'),(1-Math.cos(deg(x))*Math.cos(deg(theta)))/2,1e-6);
 const bloch:Record<string,number[]>={'0':[0,0,1],'1':[0,0,-1],'+':[1,0,0],'−':[-1,0,0],'+i':[0,1,0],'−i':[0,-1,0]};
 for(const [state,xyz] of Object.entries(bloch))for(const [i,P] of ['X','Y','Z'].entries()){
  const s=last('classical-shadows',{state,P});
  close(value(s,'Estimator mean'),xyz[i]);close(value(s,'Exact Pauli expectation'),xyz[i]);
  close(value(s,'Estimator variance'),3-xyz[i]**2);
  xyz.flatMap(x=>[(1+x)/6,(1-x)/6]).forEach((p,j)=>close(s.distribution!.p[j],p));
 }
});
test('triangle homology agrees with the kernel of an independently constructed edge Laplacian',()=>{
 for(const complex of ['path','triangle boundary','filled triangle']){
  const edges=complex==='path'?[[0,1],[1,2]]:[[0,1],[1,2],[0,2]];
  const B=Array.from({length:3},(_,i)=>edges.map(([u,v])=>+(i===v)-+(i===u)));
  const face=complex==='filled triangle'?[1,1,-1]:edges.map(()=>0);
  const L=edges.map((_,i)=>edges.map((__,j)=>B.reduce((sum,row)=>sum+row[i]*row[j],0)+face[i]*face[j]));
  // Characteristic-polynomial rank check for 2×2 or 3×3 PSD Laplacians.
  const det=L.length===2?L[0][0]*L[1][1]-L[0][1]*L[1][0]:
   L[0][0]*(L[1][1]*L[2][2]-L[1][2]*L[2][1])-L[0][1]*(L[1][0]*L[2][2]-L[1][2]*L[2][0])+L[0][2]*(L[1][0]*L[2][1]-L[1][1]*L[2][0]);
  if(det===0)assert.ok(L[0][0]*L[1][1]-L[0][1]*L[1][0]>0);
  const s=last('tda',{complex});
  close(value(s,'β0'),1);close(value(s,'β1'),det===0?1:0);
 }
});
test('XEB exact mixture identity, Hong-Ou-Mandel dip, and squeezed-vacuum parity',()=>{
 for(const seed of ['1','2','3','4','5'])for(const f of ['0','0.25','0.5','0.75','1']){const s=last('xeb',{seed,f});close(value(s,'Expected linear XEB'),+f*(value(s,'Ideal collision factor')-1),1e-5);}
 close(last('boson-sampling',{theta:'45',kind:'indistinguishable'}).distribution!.p[1],0);close(last('boson-sampling',{theta:'45',kind:'distinguishable'}).distribution!.p[1],.5);
 for(const r of ['0','0.25','0.5','1','1.5','2']){const p=last('gbs',{r}).distribution!.p;close(p[0],1/Math.cosh(+r));close(p[1],.5*Math.tanh(+r)**2/Math.cosh(+r));}
});
test('IQP diagonal order, exact state preparation, and QRAM uncomputation',()=>{
 for(const a of ['0','0.3','0.7','1.5707963267948966'])for(const b of ['0','0.4','0.7853981633974483','1.5707963267948966'])close(value(last('iqp',{a,b}),'Opposite order fidelity |⟨ψ|φ⟩|²'),1);
 for(const p of ['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1'])probs(last('state-prep',{p}).state!).forEach((x,i)=>close(x,+p.split(',')[i]));
 for(const data of ['0101','1001','0000','1111','0010'])for(const address of ['++','00','01','10','11']){const a=run('qram',{data,address});close(fidelity(a[0].state!,a[2].state!),1);
  const expected=Array(8).fill(0);
  for(const j of [0,1,2,3])if(address==='++'||parseInt(address,2)===j)expected[2*j+Number(data[j])]=address==='++'?0.5:1;
  // Amplitudes, not just probabilities: coherent lookup must preserve the phase.
  a[1].state!.forEach((z,i)=>{close(z.re,expected[i]);close(z.im,0);});}
});
test('Simons marginal has only orthogonal strings and the echo is cos(4t)',()=>{
 for(const k of ['001','010','011','100','101','110','111'])close(value(last('simon-attacks',{k}),'Forbidden parity probability'),0);
 for(const t of ['0','0.2','0.39269908169872414','0.7853981633974483','1.5707963267948966'])close(value(last('otoc-echoes',{t}),'Return probability'),Math.cos(4*+t)**2,1e-6);
});
test('Jones polynomial: unknot normalized to one, trefoil t+t³−t⁴ in this convention',()=>{
 for(const phi of [0,.1,.5,1,Math.PI/2]){
  close(abs(sub(bracket(1,phi).jones,c(1))),0);
  const expected=c(Math.cos(-4*phi)+Math.cos(-12*phi)-Math.cos(-16*phi),Math.sin(-4*phi)+Math.sin(-12*phi)-Math.sin(-16*phi));close(abs(sub(bracket(3,phi).jones,expected)),0);
 }
});
test('SWAP-test probabilities provide the kernel over every selected angle pair',()=>{
 for(const x of ['0','45','90','135','180'])for(const y of ['0','45','90','135','180']){
  const s=last('quantum-kernels',{x,y});
  close(2*s.distribution!.p[0]-1,Math.cos((deg(x)-deg(y))/2)**2);
 }
});
test('data encoding and generative distributions follow independent normalization and rotation laws',()=>{
 for(const pair of ['1,0','0,1','1,1','0.5,1','1,0.5','0.25,0.25']){
  const [a,b]=pair.split(',').map(Number),s=run('data-encoding',{pair});close(probs(s[0].state!)[2*Math.round(a)+Math.round(b)],1);
  close(probs(s[1].state!)[3],Math.sin(a/2)**2*Math.sin(b/2)**2);close(probs(s[2].state!)[0],a*a/(a*a+b*b));
 }
 for(const theta of [0,30,60,90,120,150,180]){
  const s=last('quantum-generative',{theta:String(theta)}),p=probs(s.state!);close(p[3],Math.sin(theta*Math.PI/360)**2);close(p[1]+p[2],0);
 }
});
test('qPCA phase probabilities, recommendation weights and collective SWAP agree with references',()=>{
 const phase=(M:number,phi:number,y:number)=>{const d=phi-y/M;return Math.abs(Math.sin(Math.PI*d))<1e-12?1:(Math.sin(Math.PI*M*d)/(M*Math.sin(Math.PI*d)))**2;};
 for(const p of [.125,.25,.3,.5,.75])for(const u of ['0','1'])for(const n of [2,3,4,5]){
  const M=2**n,s=last('qpca',{p:String(p),u,n:String(n)});s.distribution!.p.forEach((q,y)=>close(q,phase(M,u==='0'?p:1-p,y)));
 }
 for(const u of ['1,0','0,1','1,1','1,-1','-1,1']){
  const [a,b]=u.split(',').map(Number),s=last('recommendation',{u}).distribution!.p;
  [a*a,b*b,(a+b)**2,(a-b)**2].forEach((w,i)=>close(s[i],w/(3*(a*a+b*b))));
 }
 for(const p of [0,.25,.5,.75,1])close(last('quantum-data-advantage',{p:String(p)}).distribution!.p[1],p*(1-p));
});
test('Monte Carlo and pricing payoffs and phase distribution agree with independent model',()=>{
 const odds=(M:number,p:number,y:number)=>{const phase=Math.asin(Math.sqrt(p))/Math.PI,k=(f:number)=>{const d=f-y/M;return Math.abs(Math.sin(Math.PI*d))<1e-12?1:(Math.sin(Math.PI*M*d)/(M*Math.sin(Math.PI*d)))**2;};return (k(phase)+k(1-phase))/2;};
 for(const a of [0,.25,.5,1])for(const b of [0,.5,.75,1])for(const M of [4,8,16,32,64,128,256]){
  const s=run('mc-speedup',{a:String(a),b:String(b),m:String(M)});close(value(s[0],'Exact mean'),(a+b)/2);s[1].distribution!.p.forEach((x,y)=>close(x,odds(M,(a+b)/2,y)));
 }
 for(const K of [80,90,100,110,120])for(const M of [4,8,16,32]){
  const s=last('option-pricing',{K:String(K),m:String(M)}),price=(Math.max(80-K,0)+Math.max(120-K,0))/2;close(value(s,'Exact model value'),price);s.distribution!.p.forEach((x,y)=>close(x,odds(M,price/40,y)));
 }
});
test('two-state Markov recurrence and RCS first layer match independent probabilities',()=>{
 for(const p of [.01,.05,.1,.25,.5])for(const t of [0,1,5,10,50]){
  let a=1;for(let i=0;i<t;i++)a=(1-p)*a+p*(1-a);
  const steps=run('markov-speedup',{p:String(p),t:String(t)});close(steps[0].distribution!.p[0],a);close(Math.cos(value(steps[1],'Phase gap')/2),1-2*p,1e-5);
 }
 for(const seed of [1,2,3,4,5]){
  let x=seed;const next=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x>>>16;};
  const one=Array.from({length:4},()=>{const k=next()%3,theta=(next()%8+1)*Math.PI/8;return k===2?0:Math.sin(theta/2)**2;});
  const p=probs(last('rcs',{seed:String(seed),layers:'1'}).state!);
  for(let i=0;i<16;i++){
   const bits=[(i>>3)&1,(i>>2)&1,(i>>1)&1,i&1];bits[1]^=bits[0];bits[3]^=bits[2];
   close(p[i],bits.reduce((q,b,j)=>q*(b?one[j]:1-one[j]),1));
  }
 }
});

test('Monte Carlo 81% radii compare like-confidence outcomes and show the large-grid advantage',()=>{
 for(const M of [4,8,16,32,64,128,256]){
  const steps=run('mc-speedup',{a:'0',b:'0.5',m:String(M)}),p=.25;
  let bin=[1];for(let i=0;i<M;i++){const next=Array(bin.length+1).fill(0);bin.forEach((w,k)=>{next[k]+=w/2;next[k+1]+=w/2;});bin=next;}
  const ae=Array.from({length:M},(_,y)=>{
   const probability=(sign:number)=>{let re=0,im=0;for(let j=0;j<M;j++){const angle=2*Math.PI*j*(sign/6-y/M);re+=Math.cos(angle)/M;im+=Math.sin(angle)/M;}return re*re+im*im;};
   return (probability(1)+probability(-1))/2;
  });
  const reference=(errors:number[],probabilities:number[])=>{
   for(const r of [...errors].sort((x,y)=>x-y))if(probabilities.reduce((sum,w,i)=>sum+(errors[i]<=r+1e-12?w:0),0)>=.81-1e-12)return r;
   throw Error('confidence not reached');
  };
  const classical=reference(bin.map((_,k)=>Math.abs(k/(2*M)-p)),bin);
  const quantum=reference(ae.map((_,y)=>Math.abs(Math.sin(Math.PI*y/M)**2-p)),ae);
  close(value(steps[0],'Classical 81% error radius'),classical,1e-6);close(value(steps[1],'Quantum 81% error radius'),quantum,1e-6);
  if(M===256)assert.ok(quantum<classical/2);
 }
});

test('classifier circuit and loss agree for every input, weight and label',()=>{
 for(const x of [0,45,90,135,180])for(const theta of [0,45,90,135,180])for(const target of [0,1]){
  let psi=apply1(basis(2,0),RY(deg(String(x))),0);psi=cnot(psi,0,1);psi=apply1(psi,RY(deg(String(theta))),1);
  const p=probs(psi)[1]+probs(psi)[3],s=last('qnn',{x:String(x),theta:String(theta),target:String(target)});
  close(value(s,'Prediction P(q1 = 1)'),p,1e-6);close(value(s,'Squared loss'),(p-target)**2,1e-6);
 }
});
test('photon counts from distinguishable and symmetrized two-particle splitter states',()=>{
 for(const theta of [0,15,30,45,60,90])for(const kind of ['indistinguishable','distinguishable']){
  const u=RY(2*deg(String(theta))),psi=kind==='indistinguishable'?[c(0),c(Math.SQRT1_2),c(Math.SQRT1_2),c(0)]:basis(2,1);
  const p=probs(matVec(kron(u,u),psi)),s=last('boson-sampling',{theta:String(theta),kind});
  [p[0],p[1]+p[2],p[3]].forEach((x,i)=>close(x,s.distribution!.p[i]));
 }
});
test('collective purity lab agrees with weighted SWAP-test circuits on basis-state pairs',()=>{
 for(const p of [0,.25,.5,.75,1]){
  let odd=0;
  for(const j of [0,1])for(const k of [0,1]){
   // H-control, Fredkin on the two copies, H-control, then marginal.
   let psi=apply1(basis(3,2*j+k),RY(Math.PI/2),0);
   psi=psi.map((_,i)=>psi[i<4?i:4+((i&1)<<1)+((i&2)>>1)]);
   psi=apply1(psi,RY(-Math.PI/2),0);
   odd+=(j?1-p:p)*(k?1-p:p)*probs(psi).slice(4).reduce((a,b)=>a+b,0);
  }
  close(last('quantum-data-advantage',{p:String(p)}).distribution!.p[1],odd);
 }
});
test('OTOC with XX evolution agrees with a gate-decomposed forward/reversed circuit',()=>{
 // XX evolution = (H⊗H) CNOT RZ(2t) CNOT (H⊗H).
 const had=[[c(Math.SQRT1_2),c(Math.SQRT1_2)],[c(Math.SQRT1_2),c(-Math.SQRT1_2)]];
 for(const t of [0,.2,Math.PI/8,Math.PI/4,Math.PI/2]){
  const evolve=(psi:ReturnType<typeof basis>,time:number)=>{
   psi=matVec(kron(had,had),psi);psi=cnot(psi,0,1);psi=apply1(psi,RZ(2*time),1);psi=cnot(psi,0,1);return matVec(kron(had,had),psi);
  };
  let psi=basis(2,0);
  for(let i=0;i<2;i++){psi=apply1(psi,Z,1);psi=evolve(psi,t);psi=apply1(psi,Z,0);psi=evolve(psi,-t);}
  const s=last('otoc-echoes',{t:String(t)});psi.forEach((z,i)=>close(abs(sub(z,s.state![i])),0));
  close(value(s,'Return probability'),abs2(psi[0]),1e-6);
 }
});
