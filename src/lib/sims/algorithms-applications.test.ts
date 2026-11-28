import test from 'node:test';
import assert from 'node:assert/strict';
import { probs,c,abs,sub,expi,matVec,RY,ket0 } from '../quantum.ts';
import { deg,fidelity } from './gate-lab.ts';
import { checkLabs,close,value } from './gate-lab-checks.ts';
import { bracket } from './jones-polynomial.ts';
const {run,last}=await checkLabs(['data-encoding','quantum-kernels','qnn','quantum-generative','qpca','recommendation','tda','classical-shadows','quantum-data-advantage','mc-speedup','option-pricing','markov-speedup','rcs','xeb','boson-sampling','gbs','iqp','otoc-echoes','simon-attacks','state-prep','qram','jones-polynomial']);
test('QNN prediction and shadow mean have independent analytic expectations',()=>{
 for(const x of ['0','45','90','135','180'])for(const theta of ['0','45','90','135','180'])close(value(last('qnn',{x,theta}),'Prediction P(q1 = 1)'),(1-Math.cos(deg(x))*Math.cos(deg(theta)))/2,1e-6);
 for(const state of ['0','1','+','−','+i','−i'])for(const P of ['X','Y','Z']){const s=last('classical-shadows',{state,P});close(value(s,'Estimator mean'),value(s,'Exact Pauli expectation'));}
});
test('triangle homology changes only when cycle closes or fills',()=>{for(const [complex,b] of [['path',0],['triangle boundary',1],['filled triangle',0]] as const)close(value(last('tda',{complex}),'β1'),b);});
test('XEB exact mixture identity, Hong-Ou-Mandel dip, and squeezed-vacuum parity',()=>{
 for(const seed of ['1','2','3','4','5'])for(const f of ['0','0.25','0.5','0.75','1']){const s=last('xeb',{seed,f});close(value(s,'Expected linear XEB'),+f*(value(s,'Ideal collision factor')-1),1e-5);}
 close(last('boson-sampling',{theta:'45',kind:'indistinguishable'}).distribution!.p[1],0);close(last('boson-sampling',{theta:'45',kind:'distinguishable'}).distribution!.p[1],.5);
 for(const r of ['0','0.25','0.5','1','1.5','2']){const p=last('gbs',{r}).distribution!.p;close(p[0],1/Math.cosh(+r));close(p[1],.5*Math.tanh(+r)**2/Math.cosh(+r));}
});
test('IQP diagonal order, exact state preparation, and QRAM uncomputation',()=>{
 for(const a of ['0','0.3','0.7','1.5707963267948966'])for(const b of ['0','0.4','0.7853981633974483','1.5707963267948966'])close(value(last('iqp',{a,b}),'Opposite order fidelity'),1);
 for(const p of ['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1'])probs(last('state-prep',{p}).state!).forEach((x,i)=>close(x,+p.split(',')[i]));
 for(const data of ['0101','1001','0000','1111','0010'])for(const address of ['++','00','01','10','11']){const a=run('qram',{data,address});close(fidelity(a[0].state!,a[2].state!),1);}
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
