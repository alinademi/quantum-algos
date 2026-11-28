import { c,X,Y,Z,I,kron,scale,add,mul,matVec,basis,type Matrix } from '../quantum.ts';
import { choice,details,row,bits,complex,type Lab } from './gate-lab.ts';
export function fermion(n:number,j:number,create:boolean):Matrix{
 const a=X.map((r,i)=>r.map((x,k)=>scale(add(x,mul(c(0,create?-1:1),Y[i][k])),.5)));
 return Array.from({length:n},(_,k)=>k<j?Z:k===j?a:I).reduce(kron);
}
export const lab:Lab={controls:[choice('input','Occupations',bits(3)),choice('j','Mode',['0','1','2']),choice('op','Operator',['Create','Annihilate'])],run:v=>{
 const s=matVec(fermion(3,+v.j,v.op==='Create'),basis(3,parseInt(v.input,2))),terms=s.flatMap((x,i)=>x.re||x.im?[complex(x)+' |'+bits(3)[i]+'⟩']:[]);
 return [details('Algebraic operator action','This is a possibly zero vector, not a normalized physical state.',[row('Input',v.input),row('Result',terms.join(' + ')||'zero vector'),row('Occupied earlier modes',v.input.slice(0,+v.j).split('').filter(x=>x==='1').length)])];}};
