import { c,X,Z,I,add,scale,mul,matVec,matMul,dagger,inner,abs2,type Matrix,type State } from '../quantum.ts';
import { phaseRotation,eye } from './gate-lab.ts';
export const twoTerm=(a:number,b:number):Matrix=>{
 if(!Number.isFinite(a)||!Number.isFinite(b))throw new RangeError('invalid Hamiltonian coefficients');
 return X.map((r,i)=>r.map((x,j)=>add(scale(x,a),scale(Z[i][j],b))));
};
/** Finite real fixed-H evolution, with representable norm and angle for nonzero time. */
export function twoEvolution(a:number,b:number,t:number){
 if(![a,b,t].every(Number.isFinite))throw new RangeError('invalid Hamiltonian coefficients or time');
 if(t===0||(a===0&&b===0))return I;
 const r=Math.hypot(a,b);
 if(!Number.isFinite(r))throw new RangeError('Hamiltonian norm overflow');
 // A subnormal norm can lose relative accuracy: normalize using scaled components.
 const m=Math.max(Math.abs(a),Math.abs(b));
 const q=Math.hypot(a/m,b/m);
 const tiny=r<2**-1022;
 const angle=tiny?(m*t)*q:r*t;
 if(!Number.isFinite(angle))throw new RangeError('Hamiltonian angle overflow');
 // For subnormal angles cos rounds to 1 and sin(angle)/angle differs from 1
 // by less than representable precision. Avoid two successive underflow roundings.
 if(Math.abs(angle)<2**-1022)return [[c(1,-b*t),c(0,-a*t)],[c(0,-a*t),c(1,b*t)]];
 return phaseRotation(twoTerm(tiny?(a/m)/q:a/r,tiny?(b/m)/q:b/r),angle);
}
export const density=(s:State):Matrix=>s.map(x=>s.map(y=>mul(x,c(y.re,-y.im))));
export const sandwich=(u:Matrix,rho:Matrix)=>matMul(u,matMul(rho,dagger(u)));
export const combine=(a:Matrix,b:Matrix,p:number)=>a.map((r,i)=>r.map((x,j)=>add(scale(x,p),scale(b[i][j],1-p))));
export const expectation=(s:State,h:Matrix)=>inner(s,matVec(h,s)).re;
const complement=(x:number)=>{
 if(!Number.isFinite(x)||Math.abs(x)>1)throw new RangeError('invalid real contraction');
 return Math.sqrt((1-x)*(1+x));
};
export const block=(a:number,b:number):Matrix=>{
 const u=complement(a),v=complement(b);
 return [[c(a),c(0),c(u),c(0)],[c(0),c(b),c(0),c(v)],[c(u),c(0),c(-a),c(0)],[c(0),c(v),c(0),c(-b)]];
};
export const signal=(x:number):Matrix=>{
 const u=complement(x);
 return [[c(x),c(0,u)],[c(0,u),c(x)]];
};
export const walk=(a:number,b:number)=>matMul([[c(1),c(0),c(0),c(0)],[c(0),c(1),c(0),c(0)],[c(0),c(0),c(-1),c(0)],[c(0),c(0),c(0),c(-1)]],block(a,b));
function finiteSquare(m:Matrix){
 const n=m.length;
 if(!n)throw new RangeError('empty matrix power');
 for(let i=0;i<n;i++){
  const r=m[i];
  if(!Object.hasOwn(m,i)||r?.length!==n)throw new RangeError('invalid square matrix');
  for(let j=0;j<n;j++)if(!Object.hasOwn(r,j)||!Number.isFinite(r[j]?.re)||!Number.isFinite(r[j]?.im))
   throw new RangeError('invalid finite dense matrix');
 }
 return m;
}
/** Nonnegative safe-integer power; reject nonfinite intermediate arithmetic. */
export const pow=(m:Matrix,d:number)=>{
 if(!Number.isSafeInteger(d)||d<0)throw new RangeError('invalid matrix power');
 let a=finiteSquare(m),r=eye(m.length);
 while(d){
  if(d%2===1)r=finiteSquare(matMul(a,r));
  d=Math.floor(d/2);
  if(d)a=finiteSquare(matMul(a,a));
 }
 return r;
};
