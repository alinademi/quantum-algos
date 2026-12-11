// Fourier helpers used by the phase and period-finding labs. Positive-sign QFT,
// q0 is the most significant bit; inverse QFT means the adjoint.
import { c, expi, scale, P, type State, type Matrix } from '../quantum.ts';
import { gate,op,control,swap,inverse,type Op } from './gate-lab.ts';
// Dense visualization allocations, not asymptotic circuit resource bounds.
const MAX_VECTOR=100_000, MAX_MATRIX=1024;
export const range=(n:number)=>{
 if(!Number.isSafeInteger(n)||n<0||n>MAX_VECTOR)throw new RangeError('invalid dense range size');
 return Array.from({length:n},(_,i)=>i);
};
/** Popcount modulo 2 of a nonnegative safe integer (all 53 available bits). */
export const parity=(x:number)=>{
 if(!Number.isSafeInteger(x)||x<0)throw new RangeError('invalid parity integer');
 let p=0,v=BigInt(x);while(v){p^=Number(v&1n);v>>=1n;}return p;
};
export const uniform=(n:number):State=>{
 if(!Number.isSafeInteger(n)||n<1||n>MAX_VECTOR)throw new RangeError('invalid uniform dimension');
 return range(n).map(()=>c(1/Math.sqrt(n)));
};
export const fourier=(n:number,reverse=false):Matrix=>{if(!Number.isSafeInteger(n)||n<1||n>MAX_MATRIX)throw new RangeError('invalid dense Fourier dimension');return range(n).map(y=>range(n).map(x=>scale(expi((reverse?-1:1)*2*Math.PI*((x*y)%n)/n),1/Math.sqrt(n))));};
export const qftOps=(n:number,reverse=false):Op[]=>{
 if(!Number.isInteger(n)||n<0||n>30)throw Error('invalid QFT wire count');
 const ops:Op[]=[];
 for(let i=0;i<n;i++){ops.push(gate('H',i));for(let j=i+1;j<n;j++)ops.push(op('CP '+360/2**(j-i+1)+'°',control(P(2*Math.PI/2**(j-i+1))),j,i));}
 for(let i=0;i<Math.floor(n/2);i++)ops.push(swap(i,n-1-i));
 return reverse?inverse(ops):ops;
};
export const phaseRegister=(m:number,phase:number):State=>{if(!Number.isSafeInteger(m)||m<1||m>MAX_VECTOR||!Number.isFinite(phase))throw new RangeError('invalid phase register');return range(m).map(k=>scale(expi(2*Math.PI*((k*(phase%1))%1)),1/Math.sqrt(m)));};
// The geometric sum is exactly a Kronecker delta on the power-of-two phase grid.
// Off-grid weights use the Dirichlet kernel; no positive weight is clipped.
export function phaseOdds(m:number,phase:number){
 if(!Number.isSafeInteger(m)||m<1||m>MAX_VECTOR||!Number.isInteger(Math.log2(m))||!Number.isFinite(phase))throw new RangeError('invalid power-of-two phase register');
 // Scaling a binary64 number by a power of two preserves its fractional residual.
 const grid=(phase%1)*m,nearest=Math.round(grid),e=grid-nearest;
 if(e===0)return range(m).map(y=>+(y===((nearest%m)+m)%m));
 const sinc=(x:number)=>x===0?1:Math.sin(x)/x;
 return range(m).map(y=>{
  const j=nearest-y,wrapped=j-m*Math.round(j/m);
  if(wrapped===0)return (sinc(Math.PI*e)/sinc(Math.PI*e/m))**2;
  return (Math.sin(Math.PI*e)/(m*Math.sin(Math.PI*(wrapped+e)/m)))**2;
 });
}
export function gcd(a:number,b:number):number{
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error('integer gcd inputs required');
 a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;
}
export function powMod(a:number,k:number,n:number){
 if(![a,k,n].every(Number.isSafeInteger)||k<0||n<1)throw Error('invalid modular power');
 const N=BigInt(n);let x=(BigInt(a)%N+N)%N,r=1n%N,j=BigInt(k);
 while(j){if(j&1n)r=r*x%N;x=x*x%N;j>>=1n;}return Number(r);
}
export function orbit(a:number,n:number){
 if(!Number.isSafeInteger(n)||n<2||gcd(a,n)!==1)throw Error('invalid invertible orbit');
 const N=BigInt(n),A=(BigInt(a)%N+N)%N,xs=[1];
 for(let x=A;x!==1n;x=x*A%N)xs.push(Number(x));return xs;
}
// Trace out modular residues, grouping k by k mod r. Each lane is a geometric sum
// of floor(m/r) or ceil(m/r) terms. Roots of unity give exact zero via integer congruence.
export function periodOdds(m:number,r:number){
 if(![m,r].every(Number.isSafeInteger)||m<1||m>MAX_VECTOR||r<1)throw new RangeError('invalid period');
 const q=Math.floor(m/r),rem=m%r, M=BigInt(m),R=BigInt(r);
 return range(m).map(y=>{
  const e=BigInt(y)*R%M;
  const norm=(k:number)=>{if(k===0)return 0;if(e===0n)return k*k;const numerator=BigInt(k)*e%M;if(numerator===0n)return 0;return (Math.sin(Math.PI*Number(numerator)/m)/Math.sin(Math.PI*Number(e)/m))**2;};
  return (rem*norm(q+1)+(r-rem)*norm(q))/(m*m);
 });
}
export function convergents(y:number,m:number){if(![y,m].every(Number.isSafeInteger)||y<0||m<1)throw Error('invalid nonnegative rational');let a=y,b=m,p0=0,p1=1,q0=1,q1=0;const out:[number,number][]=[];while(b){const k=Math.floor(a/b),p=k*p1+p0,q=k*q1+q0;out.push([p,q]);[a,b]=[b,a%b];[p0,p1]=[p1,p];[q0,q1]=[q1,q];}return out;}
