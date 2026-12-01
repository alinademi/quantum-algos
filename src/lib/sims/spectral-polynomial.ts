// Factored two-sector polynomial arithmetic for the finite dyadic signal menu.
// Lower amplitude = sqrt(1-x²) times b (times i in Wx convention).
import {c, type C, mul} from '../quantum.ts';
type Laurent = Map<number,number>;
const mix=(a:Laurent,u:number,b:Laurent,v:number):Laurent=>{
 const z=new Map<number,number>();
 for(const [k,t] of a)z.set(k,u*t);
 for(const [k,t] of b)z.set(k,(z.get(k)??0)+v*t);
 return z;
};
const shift=(a:Laurent,j:number):Laurent=>new Map([...a].map(([k,t])=>[k+j,t]));
function evaluate(p:Laurent,phi:number):C{
 const n=phi===0?0:phi===Math.PI/4?1:phi===Math.PI/2?2:undefined;
 if(n!==undefined){
  // Group rational coefficients BEFORE multiplying by sqrt(1/2).
  // Signs and zero entries of eighth roots are exact.
  const cs=[1,1,0,-1,-1,-1,0,1],ss=[0,1,1,1,0,-1,-1,-1];
  let r=0,i=0,rs=0,is=0;
  for(const [k,t] of p){const j=((k*n%8)+8)%8;
   if(j%2){rs+=t*cs[j];is+=t*ss[j];}else{r+=t*cs[j];i+=t*ss[j];}}
  return c(r+rs*Math.SQRT1_2,i+is*Math.SQRT1_2);
 }
 let re=0,im=0;
 const kmax=Math.max(0,...[...p.keys()].map(Math.abs));
 re=p.get(0)??0;
 for(let k=1;k<=kmax;k++){const u=p.get(k)??0,v=p.get(-k)??0;re+=(u+v)*Math.cos(k*phi);im+=(u-v)*Math.sin(k*phi);}
 return c(re,im);
}
export function spectralPrefixes(x:number,phi:number,ops:readonly ('signal'|'phase')[],wx:boolean){
 if(!Number.isFinite(x)||Math.abs(x)>1||!Number.isFinite(phi))throw Error('invalid spectral parameters');
 let a:Laurent=new Map([[0,1]]),b:Laurent=new Map();
 const s=Math.sqrt(1-x*x);
 return ops.map(op=>{
  if(op==='phase'){a=shift(a,-1);b=shift(b,1);}
  else [a,b]=[mix(a,x,b,(wx?-1:1)*(1-x*x)),mix(a,wx?1:-1,b,x)];
  return [evaluate(a,phi),mul(c(wx?0:s,wx?s:0),evaluate(b,phi))];
 });
}
export function validateSpectral(x:number,d:number,phi=0){
 if(![-1,-.5,0,.5,1].includes(x)||!Number.isInteger(d)||d<1||d>5||![0,.3,Math.PI/4,Math.PI/2].includes(phi))throw Error('invalid spectral menu');
}
