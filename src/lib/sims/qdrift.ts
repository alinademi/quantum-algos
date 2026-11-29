import { ket0,matVec,abs2,sub } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { density,twoEvolution,sandwich,combine } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('a','X weight',['1','0.5','2','-1']),choice('b','Z weight',['1','0.5','2','-1']),choice('n','Random terms',['1','2','4','16','64']),choice('t','Time',['1','2','0.5'])],run:v=>{
 const a=+v.a,b=+v.b,N=+v.n,t=+v.t,lambda=Math.abs(a)+Math.abs(b),p=Math.abs(a)/lambda,dt=lambda*t/N,u=twoEvolution(Math.sign(a),0,dt),w=twoEvolution(0,Math.sign(b),dt);let rho=density(ket0());
 for(let i=0;i<N;i++)rho=combine(sandwich(u,rho),sandwich(w,rho),p);
 const exact=density(matVec(twoEvolution(a,b,t),ket0())),difference=Math.sqrt(rho.reduce((s,r,i)=>s+r.reduce((q,x,j)=>q+abs2(sub(x,exact[i][j])),0),0));
 return [distribution('Average random circuit outcomes','Exactly averaged over all term choices by repeated channel application. Not one pure circuit state.',['0','1'],[rho[0][0].re,rho[1][1].re],[row('Term X probability',p),row('λ',lambda),row('Exact p(1)',exact[1][1].re),row('Density Frobenius difference',difference)])].map(step=>({...step,start:'|0⟩, followed by the ensemble of random term circuits'}));}};
