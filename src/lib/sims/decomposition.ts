import { makeGuess } from '../guess.ts';
import { applyExactSupport } from './decomposition-support.ts';
import { c, abs2, conj, scale, matMul, dagger, mul, sub, expi, P, abs, type Matrix } from '../quantum.ts';
import { choice, bits, product, rotation, cx, gate, eye, op, sequence, fullMatrix, matrixGap, row, inverse, type Lab, type Op } from './gate-lab.ts';
// Complex Givens QR: eliminate every entry below the diagonal by mixing two rows.
export function twoLevel(u:Matrix):Op[]{
 if(u.length!==4||u.some(r=>r.length!==4||r.some(z=>!Number.isFinite(z.re)||!Number.isFinite(z.im)))||matrixGap(matMul(dagger(u),u),eye(4))>1e-10)throw Error('Expected a finite 4×4 unitary');
 let m=u.map(r=>r.slice());const gs:Op[]=[];const n=u.length;
 for(let j=0;j<n;j++)for(let i=n-1;i>j;i--){const a=m[i-1][j],b=m[i][j];if(abs2(b)<1e-24)continue;const r=Math.sqrt(abs2(a)+abs2(b)),g=eye(n);
  g[i-1][i-1]=scale(conj(a),1/r);g[i-1][i]=scale(conj(b),1/r);g[i][i-1]=scale(b,-1/r);g[i][i]=scale(a,1/r);
  m=matMul(g,m);gs.push(op('Two-level |'+(i-1).toString(2).padStart(Math.log2(n),'0')+'⟩ ↔ |'+i.toString(2).padStart(Math.log2(n),'0')+'⟩',g,0,1));
 }
 const diagonal=m.map((r,i)=>r.map((a,j)=>i===j?a:c(0)));
 return [op('Diagonal phases',diagonal,0,1),...gs.reverse().map(g=>({...g,matrix:dagger(g.matrix)}))];
}
import { controlledEuler, implementation } from './controlled-gates.ts';
const phase=(a:{re:number;im:number})=>Math.atan2(a.im,a.re);
// Only the 4x4 lab uses this elementary decomposition.
export function elementary(factors:Op[]):Op[]{
 if(!factors.length||factors.some(f=>f.matrix.length!==4||f.matrix.some(r=>r.length!==4||r.some(z=>!Number.isFinite(z.re)||!Number.isFinite(z.im)))||matrixGap(matMul(dagger(f.matrix),f.matrix),eye(4))>1e-10||f.wires.join(',')!=='0,1')||factors[0].matrix.some((r,i)=>r.some((z,j)=>i!==j&&abs(z)>1e-12)))throw Error('Expected diagonal and 4×4 unitary two-level factors');
 const d=factors[0].matrix.map((r,i)=>phase(r[i])), g=d[0];
 const p=(t:number,w:number)=>op('P('+ +(t*180/Math.PI).toFixed(8)+'°)',P(t),w);
 const result=[p(g,0),gate('X'),p(g,0),gate('X'),p(d[2]-g,0),p(d[1]-g,1),...implementation('CP',d[3]-d[2]-d[1]+g,1)];
 for(const f of factors.slice(1)){
  const m=f.matrix,changed=m.map((r,i)=>r.some((z,j)=>abs(sub(z,c(+(i===j))))>1e-12)?i:-1).filter(i=>i>=0);
  if(changed.length===0)continue;
  if(changed.length!==2)throw Error('expected a two-level factor');
  const [a,b]=changed,u=changed.map(i=>changed.map(j=>m[i][j]));
  const gamma=phase(sub(mul(u[0][0],u[1][1]),mul(u[0][1],u[1][0])))/2;
  const v=u.map(r=>r.map(z=>mul(expi(-gamma),z))), alpha=phase(v[0][0]), beta=phase(v[1][0]);
  const theta=2*Math.atan2(abs(v[1][0]),abs(v[0][0])),diff=a^b;
  const map:Op[]=[...(a&2?[gate('X',0)]:[]),...(a&1?[gate('X',1)]:[]),...(diff===3?[cx(0,1)]:[])];
  const target=diff===1?1:0;
  result.push(...map,...controlledEuler(theta,beta-alpha,-beta-alpha,gamma,0,1-target,target),...[...map].reverse());
 }
 // Drop identity factors and adjacent inverse pairs; merge neighboring P gates on the same wire.
 const kept:Op[]=[];
 for(let o of result){
  if(matrixGap(o.matrix,eye(o.matrix.length))<1e-12)continue;
  const prev=kept.at(-1);
  if(prev&&prev.wires.join(',')===o.wires.join(',')){
   const combined=matMul(o.matrix,prev.matrix);
   if(matrixGap(combined,eye(o.matrix.length))<1e-12){kept.pop();continue;}
   if(o.name.startsWith('P(')&&prev.name.startsWith('P(')){kept.pop();o=p(phase(combined[1][1]),o.wires[0]);}
  }
  kept.push(o);
 }
 return kept;
}
export const parameterBound=(n:number)=>{if(!Number.isInteger(n)||n<1||n>26)throw Error('Use 1–26 qubits');return (4**n-1)/15;};
export const lab:Lab={
 controls:[choice('example','Target unitary',['H, CNOT, RZ','Rotations and CNOT','SWAP']),choice('mode','Factor size',['Elementary gates','Two-level factors']),choice('a','Start q0',['0','1','+','+i']),choice('b','Start q1',['0','1','+'])],
 run:v=>{const ops=v.example==='SWAP'?[cx(0,1),cx(1,0),cx(0,1)]:v.example==='H, CNOT, RZ'?[gate('H'),cx(0,1),rotation('Z',45,1)]:[rotation('Y',60),rotation('X',90,1),cx(0,1),rotation('Z',30)];const u=fullMatrix(2,ops),dec=twoLevel(u),small=elementary(dec),chosen=v.mode==='Elementary gates'?small:dec,s=sequence(product(v.a,v.b),chosen,'This constructive factorization is not an optimizer. Compare it with the given target circuit, or the three-CNOT upper bound for a different synthesis method.');applyExactSupport(v.example,v.mode,v.a,v.b,chosen,s);s.at(-1)!.rows=[row('Two-level factors',dec.length-1),row('Given target gate count',ops.length),row('Given target CNOT count',ops.filter(o=>o.name==='CNOT').length),row('Constructive elementary gate count',small.length),row('Constructive CNOT count',small.filter(o=>o.name==='CNOT').length),row('KAK upper bound on CNOT count',3),...([2,4,8,12].map(n=>row('Generic exact gate lower bound, '+n+' qubits',String(Math.ceil(parameterBound(n)))))),row('Reconstruction error (max entry difference)',matrixGap(u,fullMatrix(2,chosen)).toExponential(6))];return s}
};
export const guess=makeGuess({question:'What is the generic exact gate lower bound for four qubits?',choices:['15','17','255'],answer:['15','17','255'].indexOf(String(Math.ceil(parameterBound(4)))),why:'There are 255 real parameters after removing global phase, and a single gate contributes at most 15. Find the four-qubit row in the final step.'});
