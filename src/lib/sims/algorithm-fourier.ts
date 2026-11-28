// Fourier helpers used by the phase and period-finding labs. Positive-sign QFT,
// q0 is the most significant bit; inverse QFT means the adjoint.
import { c, expi, scale, add, mul, abs2, matVec, P, type State, type Matrix } from '../quantum.ts';
import { gate,op,control,swap,inverse,type Op } from './gate-lab.ts';
export const range=(n:number)=>Array.from({length:n},(_,i)=>i);
export const parity=(x:number)=>{let p=0;while(x){p^=x&1;x>>>=1;}return p;};
export const uniform=(n:number):State=>range(n).map(()=>c(1/Math.sqrt(n)));
export const fourier=(n:number,reverse=false):Matrix=>range(n).map(y=>range(n).map(x=>scale(expi((reverse?-1:1)*2*Math.PI*x*y/n),1/Math.sqrt(n))));
export const qftOps=(n:number,reverse=false):Op[]=>{
 const ops:Op[]=[];
 for(let i=0;i<n;i++){ops.push(gate('H',i));for(let j=i+1;j<n;j++)ops.push(op('CP '+360/2**(j-i+1)+'°',control(P(2*Math.PI/2**(j-i+1))),j,i));}
 for(let i=0;i<Math.floor(n/2);i++)ops.push(swap(i,n-1-i));
 return reverse?inverse(ops):ops;
};
export const phaseRegister=(m:number,phase:number):State=>range(m).map(k=>scale(expi(2*Math.PI*k*phase),1/Math.sqrt(m)));
export const phaseOdds=(m:number,phase:number)=>matVec(fourier(m,true),phaseRegister(m,phase)).map(abs2);
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);
export function powMod(a:number,k:number,n:number){let r=1;while(k){if(k%2)r=r*a%n;a=a*a%n;k=Math.floor(k/2);}return r;}
export function orbit(a:number,n:number){if(gcd(a,n)!==1)throw Error('base not invertible');const xs=[1];for(let x=a%n;x!==1;x=x*a%n)xs.push(x);return xs;}
export function periodOdds(m:number,r:number){const p=range(m).map(()=>0);for(let s=0;s<r;s++)phaseOdds(m,s/r).forEach((x,i)=>p[i]+=x/r);return p;}
export function convergents(y:number,m:number){let a=y,b=m,p0=0,p1=1,q0=1,q1=0;const out:[number,number][]=[];while(b){const k=Math.floor(a/b),p=k*p1+p0,q=k*q1+q0;out.push([p,q]);[a,b]=[b,a%b];[p0,p1]=[p1,p];[q0,q1]=[q1,q];}return out;}
