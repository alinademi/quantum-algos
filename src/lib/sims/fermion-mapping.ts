import { makeGuess } from '../guess.ts';
import { c,X,Y,Z,I,kron,scale,add,mul,matVec,basis,type Matrix } from '../quantum.ts';
import { choice,details,row,bits,complex,type Lab } from './gate-lab.ts';
export function fermion(n:number,j:number,create:boolean):Matrix{
 if(!Number.isSafeInteger(n)||n<1||!Number.isSafeInteger(j)||j<0||j>=n)throw new RangeError('invalid fermion mode');
 const a=X.map((r,i)=>r.map((x,k)=>scale(add(x,mul(c(0,create?-1:1),Y[i][k])),.5)));
 return Array.from({length:n},(_,k)=>k<j?Z:k===j?a:I).reduce(kron);
}
export function occupationAction(input:string,j:number,create:boolean){
 if(!/^[01]+$/.test(input))throw new RangeError("invalid occupation bits");
 const state=matVec(fermion(input.length,j,create),basis(input.length,parseInt(input,2)));
 const earlier=input.slice(0,j).split('').filter(x=>x==='1').length;
 const index=state.findIndex(z=>z.re!==0||z.im!==0);
 return {state,earlier,output:index<0?null:bits(input.length)[index],coefficient:index<0?0:state[index].re};
}
export const lab:Lab={controls:[choice('input','Occupations',bits(3)),choice('j','Mode',['0','1','2']),choice('op','Operator',['Create','Annihilate'])],run:v=>{
 const action=occupationAction(v.input,+v.j,v.op==='Create'),terms=action.state.flatMap((x,i)=>x.re||x.im?[complex(x)+' |'+bits(3)[i]+'⟩']:[]);
 return [details('Algebraic operator action','This is a possibly zero vector, not a normalized physical state.',[row('Input',v.input),row('Result',terms.join(' + ')||'zero vector'),row('Occupied earlier modes',action.earlier)])];}};

export const guess=makeGuess({question:'Create at mode 2 on input 100. What is the algebraic result?',choices:['+1 |101⟩','-1 |101⟩','zero vector'],answer:['+1 |101⟩','-1 |101⟩','zero vector'].findIndex(x=>x.replace(/^\+/,'')===lab.run({input:'100',j:'2',op:'Create'})[0].rows!.find(r=>r.label==='Result')!.value),why:'For input 100, mode 2 is empty and exactly one earlier mode is occupied. The output is 101 with a minus sign.'});
