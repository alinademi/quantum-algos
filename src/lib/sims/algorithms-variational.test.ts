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
