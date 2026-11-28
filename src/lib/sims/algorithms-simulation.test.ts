import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLabs,close,matrix,value} from './gate-lab-checks.ts';
import { I, X, Z, c,add,matMul,dagger,matVec,ket0,probs } from '../quantum.ts';
import { eye } from './gate-lab.ts';
import {twoEvolution,block,pow,walk} from './algorithm-hamiltonian.ts';
import {fermion} from './fermion-mapping.ts';
const {last}=await checkLabs(['simulation','analog-simulation','trotter','qdrift','lcu','block-encoding','qsp','qubitization','qsvt','fermion-mapping','electronic-structure','ground-state-prep','early-ft-qpe','femoco','condensed-matter','lattice-gauge','gibbs-sampling','hamiltonian-learning']);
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
