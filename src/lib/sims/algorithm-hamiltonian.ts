import { c,X,Z,I,add,scale,mul,matVec,matMul,dagger,inner,abs2,type Matrix,type State } from '../quantum.ts';
import { phaseRotation,eye } from './gate-lab.ts';
export const twoTerm=(a:number,b:number):Matrix=>X.map((r,i)=>r.map((x,j)=>add(scale(x,a),scale(Z[i][j],b))));
export function twoEvolution(a:number,b:number,t:number){const r=Math.hypot(a,b);return r?phaseRotation(twoTerm(a/r,b/r),r*t):I;}
export const density=(s:State):Matrix=>s.map(x=>s.map(y=>mul(x,c(y.re,-y.im))));
export const sandwich=(u:Matrix,rho:Matrix)=>matMul(u,matMul(rho,dagger(u)));
export const combine=(a:Matrix,b:Matrix,p:number)=>a.map((r,i)=>r.map((x,j)=>add(scale(x,p),scale(b[i][j],1-p))));
export const expectation=(s:State,h:Matrix)=>inner(s,matVec(h,s)).re;
export const block=(a:number,b:number):Matrix=>[[c(a),c(0),c(Math.sqrt(1-a*a)),c(0)],[c(0),c(b),c(0),c(Math.sqrt(1-b*b))],[c(Math.sqrt(1-a*a)),c(0),c(-a),c(0)],[c(0),c(Math.sqrt(1-b*b)),c(0),c(-b)]];
export const signal=(x:number):Matrix=>[[c(x),c(0,Math.sqrt(1-x*x))],[c(0,Math.sqrt(1-x*x)),c(x)]];
export const walk=(a:number,b:number)=>matMul([[c(1),c(0),c(0),c(0)],[c(0),c(1),c(0),c(0)],[c(0),c(0),c(-1),c(0)],[c(0),c(0),c(0),c(-1)]],block(a,b));
export const pow=(m:Matrix,d:number)=>Array.from({length:d}).reduce<Matrix>(a=>matMul(m,a),eye(m.length));
