import test from 'node:test';
import { checkLabs,close,value } from './gate-lab-checks.ts';
import { probs } from '../quantum.ts';
import { inversePolynomial } from './linear-solvers.ts';
const {last,run}=await checkLabs(['hhl','linear-solvers','differential-equations','gradient-estimation','adiabatic-optimization','qaoa','qaoa-variants','dqi','sdp-solvers','variational','ansatz','parameter-shift','vqe','adapt-vqe','vqd','imaginary-time','subspace-methods','barren-plateaus']);
test('HHL postselection and polynomial inverse agree with diagonal inverse identities',()=>{
 for(const a of [.25,.5,1]){
  const s=last('hhl',{a:String(a),input:'+'});close(s.condition!.p,(1+a*a)/2);close(probs(s.state!)[0],1/(1+a*a));
  for(const d of [1,2,4,8,16])close(a*inversePolynomial(a,d),1-(1-a*a)**d);
 }
});
test('two-register gradient estimation resolves signed integer slopes modulo 8',()=>{for(const a of [0,1,-1,2])for(const b of [0,2,-2,3])close(probs(last('gradient-estimation',{a:String(a),b:String(b)}).state!)[((a+8)%8)*8+(b+8)%8],1);});
test('exchange mixer never leaks, DQI weights are degree one, and shift is exact',()=>{
 for(const beta of ['0','0.3','0.7853981633974483','1.5707963267948966'])close(value(last('qaoa-variants',{mixer:'exchange',beta}),'Feasible probability'),1);
 for(const b of ['000','101','111'])for(const a of ['0','0.25','0.5','1']) {
  const p=last('dqi',{a,b}).distribution!.p, weights=[0,1,2,3].map(x=>{
   const signs=[x&1,(x>>1)&1,(x&1)^((x>>1)&1)];
   return (1+Number(a)*signs.reduce((s,y,i)=>s+(y===Number(b[i])?1:-1),0))**2;
  });
  p.forEach((x,i)=>close(x,weights[i]/weights.reduce((s,x)=>s+x,0)));
  close(value(last('dqi',{a,b}),'Erased-register probability'),1);
 }
 for(const theta of ['0','30','45','90','120','180','270']){const s=last('parameter-shift',{theta});close(value(s,'Parameter-shift derivative'),value(s,'Analytic derivative'));close(value(s,'Central finite difference'),value(s,'Analytic derivative'));}
});
test('VQD optimum changes at twice the energy unit, imaginary time energy cannot rise',()=>{
 for(const beta of [0,1,2,3,5])close(value(last('vqd',{beta:String(beta)}),'Minimum possible objective'),Math.min(beta-1,1));
 for(const p of ['0','0.25','0.5','0.75','1']){let e=1;for(const s of run('imaginary-time',{p,tau:'4'})){const x=value(s,'Energy');if(x>e+1e-10)throw Error('energy rose');e=x;}}
});
test('VQE exact energy agrees with the analytic Bloch-vector expectation',()=>{
 for(const a of [.5,-1,0,1,2])for(const b of [1,-1,0,2])for(const theta of [0,45,90,135,180,225,270,315]){
  const s=last('vqe',{a:String(a),b:String(b),theta:String(theta)}),ang=theta*Math.PI/180,energy=a*Math.sin(ang)+b*Math.cos(ang);
  close(value(s,'Trial energy'),energy,1e-5);close(value(s,'Exact ground energy'),-Math.hypot(a,b),1e-5);
 }
});
test('triangle QAOA expected cut agrees with independent p=1 formula',()=>{
 const optimum=Math.atan(1/Math.sqrt(2));
 for(const gamma of [0,.3,.6,optimum,1,Math.PI/2])for(const beta of [0,.2,optimum/2,.4,.8,Math.PI/2]){
  const s=last('qaoa',{gamma:String(gamma),beta:String(beta)});
  const expected=3*(.5+.25*Math.sin(4*beta)*Math.sin(2*gamma)-.5*Math.sin(2*beta)**2*Math.sin(gamma)**2);
  close(value(s,'Expected cut'),expected,1e-5);close(s.distribution!.p[1],expected/2,1e-10);
 }
 close(last('qaoa',{gamma:String(optimum),beta:String(optimum/2)}).distribution!.p[1],1);
});
test('ODE values and adiabatic gap agree with independent closed form and zero-time limit',()=>{
 for(const a of [.5,1,2])for(const n of [2,4,8,16,32]){
  const s=last('differential-equations',{a:String(a),n:String(n)});close(value(s,'Euler value'),(1-a/n)**n,1e-6);close(value(s,'Exact value'),Math.exp(-a),1e-6);
 }
 for(const g of [.25,.5,1,2]){
  const s=last('adiabatic-optimization',{g:String(g),T:'0'});close(probs(s.state!)[0],.5);
  const u=1/(1+g*g),gap=2*Math.hypot(1-u,g*u);close(value(s,'Minimum path gap'),gap,1e-5);
 }
});
test('SDP certificate, ansatz fidelity, optimizer update and ADAPT gradients match exact toy objectives',()=>{
 for(const c of [.25,.5,.75,1])for(const p of [0,.25,.5,.75,1]){
  const a=run('sdp-solvers',{c:String(c),p:String(p)});close(a[0].distribution!.p[1],p);close(a[1].distribution!.p[1],c);
 }
 for(const theta of [0,45,90,135,180,270])for(const entangle of ['yes','no']){
  const a=theta*Math.PI/360,s=last('ansatz',{theta:String(theta),entangle});close(value(s,'Bell target fidelity |⟨ψ|φ⟩|²'),(entangle==='yes'?(Math.cos(a)+Math.sin(a))**2:Math.cos(a)**2)/2,1e-6);
 }
 for(const theta of [0,.5,1,2,Math.PI])for(const rate of [.1,.5,1,2.5]){
  const s=run('variational',{theta:String(theta),rate:String(rate)});let t=theta;
  s.forEach(x=>{close(probs(x.state!)[0],Math.cos(t/2)**2);close(value(x,'Energy'),Math.cos(t),1e-5);t+=rate*Math.sin(t);});
 }
 for(const g of [.5,-2,0,1,2]){
  const s=run('adapt-vqe',{g:String(g)});close(value(s[0],'X gradient'),0);close(value(s[0],'Y gradient'),g);close(value(s[1],'Energy'),g===0?1:-Math.hypot(1,g),1e-5);
 }
});
test('Ritz eigenvalues and global/local variance are independently determined',()=>{
 for(const theta of [0,30,45,60,90]){
  const a=2*Math.sin(theta*Math.PI/180)**2,s=last('subspace-methods',{theta:String(theta)});close(value(s,'Lowest Ritz energy'),Math.min(a,1),1e-6);close(value(s,'Second Ritz energy'),Math.max(a,1),1e-6);
 }
 // Four equally spaced angles integrate sine-square and cosine-square exactly.
 const quadrature=[0,Math.PI/2,Math.PI,3*Math.PI/2],moment=quadrature.reduce((s,x)=>s+Math.cos(x)**2/4,0);
 for(const n of [1,2,3,4,6,8,12,16,24]){
  const s=last('barren-plateaus',{n:String(n)}),expected=moment**n;
  close(value(s,'Global gradient variance'),expected,Math.max(1e-14,expected*1e-5));close(value(s,'Local gradient variance'),.5);
 }
});
