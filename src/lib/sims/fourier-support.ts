// Exact support for the finite QFT and QPE teaching settings. Each amplitude,
// after ignoring a common nonzero H/normalization factor, is a polynomial in
// z=exp(2πi/L), L=2^a or 5*2^a. Reduce in Z[z]/Phi_L(z), not by float cutoff.
import { c } from '../quantum.ts';
import { gcd } from './algorithm-fourier.ts';
import type { Step } from './gate-lab.ts';
export function exactFourierSupport(n:number,reverse:boolean,exponents:(number|null)[],den:number,steps:Step[]){
 if(!Number.isInteger(n)||n<1||n>5||typeof reverse!=='boolean'||!Number.isSafeInteger(den)||den<1||den>20)throw new RangeError('invalid finite Fourier support inputs');
 const M=2**n,L=M*den/gcd(M,den);
 if(exponents.length!==M||!Number.isInteger(Math.log2(L))&&!Number.isInteger(Math.log2(L/5)))throw new RangeError('unsupported exact root order');
 for(let i=0;i<M;i++)if(!Object.hasOwn(exponents,i)||(exponents[i]!==null&&!Number.isSafeInteger(exponents[i])))
  throw new RangeError('invalid dense Fourier exponents');
 const five=L%5===0,d=five?L/10:L/2,degree=five?4*d:d;
 const zero=()=>Array<number>(degree).fill(0);
 const unit=(j:number)=>reduce(Array.from({length:L},(_,i)=>+(i===((j%L)+L)%L)));
 function reduce(a:number[]){
  for(let j=a.length-1;j>=degree;j--){const x=a[j];if(x===0)continue;
   if(five){a[j-d]+=x;a[j-2*d]-=x;a[j-3*d]+=x;a[j-4*d]-=x;}else a[j-d]-=x;
  }return a.slice(0,degree);
 }
 function shift(a:number[],j:number){const p=Array<number>(L).fill(0);a.forEach((v,i)=>p[((i+j)%L+L)%L]+=v);return reduce(p);}
 // Reduce before multiplying: x itself may use every safe-integer bit,
 // while its signed residue is less than den and L/den is an integer.
 let state=exponents.map(x=>x===null?zero():unit(((x%den)+den)%den*(L/den)));
 type G={kind:'H'|'CP'|'SWAP'; a:number;b?:number; exponent?:number};
 const gates:G[]=[];
 for(let i=0;i<n;i++){gates.push({kind:'H',a:i});for(let j=i+1;j<n;j++)gates.push({kind:'CP',a:i,b:j,exponent:L/2**(j-i+1)});}
 for(let i=0;i<Math.floor(n/2);i++)gates.push({kind:'SWAP',a:i,b:n-1-i});
 if(reverse)gates.reverse();
 const diagram=steps[0]?.diagram?.ops;
 if(steps.length!==gates.length+1||!diagram||diagram.length!==gates.length||gates.some((g,k)=>{
  const wantName=(g.kind==='CP'?'CP '+360*g.exponent!/L+'°':g.kind)+(reverse?'†':'');
  const wantWires=g.kind==='CP'?[g.b,g.a]:g.kind==='SWAP'?[g.a,g.b]:[g.a];
  return !diagram[k]||diagram[k].name!==wantName||diagram[k].wires?.join(',')!==wantWires.join(',');
 }))throw new RangeError('support gate signature mismatch');
 for(let k=0;k<steps.length;k++){
  const s=steps[k]?.state;
  if(!Object.hasOwn(steps,k)||s?.length!==M)throw new RangeError('invalid Fourier step dimension');
  for(let i=0;i<M;i++)if(!Object.hasOwn(s,i)||!Number.isFinite(s[i]?.re)||!Number.isFinite(s[i]?.im))
   throw new RangeError('invalid finite dense Fourier step');
 }
 function check(k:number){
  steps[k].state=steps[k].state!.map((x,i)=>{
   if(state[i].some(v=>v!==0))return x;
   if(Math.hypot(x.re,x.im)>1e-12)throw Error('numeric state contradicts exact Fourier support');
   return c(0);
  });
 }
 check(0);
 gates.forEach((g,k)=>{
  const a=2**(n-1-g.a),b=g.b===undefined?0:2**(n-1-g.b);
  state=state.map((v,i)=>g.kind==='H'?v.map((x,j)=>i&a?state[i^a][j]-x:x+state[i^a][j])
    :g.kind==='CP'?((i&a)&&(i&b)?shift(v,(reverse?-1:1)*g.exponent!):v)
    :((!!(i&a))!==(!!(i&b))?state[i^a^b]:v));
  check(k+1);
 });
}
