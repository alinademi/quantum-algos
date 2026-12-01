import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';

// 2-norm condition of the (n+1)-square lower-bidiagonal matrix M,
// diagonal 1 and subdiagonal -q. M^T M is tridiagonal; bisect its
// extreme eigenvalues using the signs of the LDL pivots (Sturm count).
export function historyCondition(q:number,n:number){
 if(!Number.isFinite(q)||Math.abs(q)>1||!Number.isSafeInteger(n)||n<0||n>1024)throw new RangeError('condition calculator requires |q|≤1 and 0–1024 steps');
 if(q===0||n===0)return 1;
 const count=(x:number)=>{
  let pivot=1+q*q-x,negative=0;
  for(let j=0;j<=n;j++){
   if(Math.abs(pivot)<1e-14)pivot=-1e-14;
   if(pivot<0)negative++;
   if(j<n)pivot=(j+1===n?1:1+q*q)-x-q*q/pivot;
  }
  return negative;
 };
 const eigen=(k:number)=>{let lo=0,hi=(1+Math.abs(q))**2;
  for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(count(mid)<=k)lo=mid;else hi=mid;}
  return (lo+hi)/2;
 };
 return Math.sqrt(eigen(n)/eigen(0));
}
export function eulerHistory(a:number,n:number){
 if(!Number.isFinite(a)||a<0||!Number.isSafeInteger(n)||n<1||n>1024)throw new RangeError('invalid Euler setting');
 const q=1-a/n;
 if(Math.abs(q)>1)throw new RangeError('history calculator requires a stable Euler multiplier');
 const values=Array.from({length:n+1},(_,j)=>q**j),norm=values.reduce((sum,y)=>sum+y*y,0);
 return values.map((y,j)=>({time:j/n,y,exact:Math.exp(-a*j/n),weight:y*y/norm}));
}
export const lab:Lab={controls:[choice('a','Decay rate',['0.5','1','2']),choice('n','Steps over t = 1',['2','4','8','16','32'])],run:v=>{
 if(!lab.controls.every(c=>c.options.some(o=>o.value===v[c.key])))throw new RangeError('unknown ODE setting');
 const a=+v.a,n=+v.n,q=1-a/n,history=eulerHistory(a,n);
 return history.map(({time,y,exact,weight},j)=>({...details('Time step '+j,'Classical forward substitution in the discretized system; weight in the normalized history state.',[row('Time',time),row('Euler value',y),row('Exact value',exact),row('Absolute error',Math.abs(y-exact)),row('History-state probability',weight),...(j===n?[row('Final-time history-state probability',weight),row('Stacked matrix size',n+1),row('Matrix condition number (2-norm)',historyCondition(q,n)),row('Matrix subdiagonal',-q)]:[])]),start:'Classical initial value y(0)=1'}));
}};

const coarse=lab.run({a:'2',n:'2'})[1],guessY=Number(coarse.rows!.find(r=>r.label==='Euler value')!.value);
export const guess=makeGuess({question:'For decay rate 2 and 2 steps, what does Euler predict after the first step?',choices:['0','About 0.368','1'],answer:guessY===0?0:guessY===1?2:1,why:'Choose decay rate 2 and 2 steps. The Euler multiplier is zero, even though the exact exponential is still positive.'});
