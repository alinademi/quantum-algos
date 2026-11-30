// Exact state-vector extraction of two parity checks into fresh helpers.
// Data are q0,q1,q2; helpers are q3,q4. No random measurement is drawn.
import { makeGuess } from '../guess.ts';
import { c, abs2, add, scale, mul, type State } from '../quantum.ts';
import { initialState, starts, mathLab as bitLab, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const faults=['none','X0','X1','X2','Z1','X0X1','RX90'] as const;
export type Fault=typeof faults[number];
const tolerance=1e-10;
function faultState(s:State,fault:Fault):State {
  if(fault==='none') return s;
  if(fault==='Z1') return s.map((z,i)=>scale(z,i&2?-1:1));
  if(fault==='RX90') return s.map((z,i)=>add(scale(z,Math.SQRT1_2),mul(c(0,-Math.SQRT1_2),s[i^2])));
  const mask=fault==='X0X1'?6:1<<(2-Number(fault[1]));
  return s.map((_,i)=>s[i^mask]);
}
export function extract(start:Start,fault:Fault) {
  if(!starts.includes(start)||!faults.includes(fault)) throw new InputError('Choose a listed logical state and error.');
  const input=initialState(start);
  const encoded=Array.from({length:8},(_,i)=>i===0?input[0]:i===7?input[1]:c(0));
  const damaged=faultState(encoded,fault);
  // Four CNOTs map |a b d>|00> to |a b d>|a⊕b, b⊕d>.
  const joint:State=Array.from({length:32},()=>c(0));
  damaged.forEach((z,i)=>{
    const a=i>>2,b=(i>>1)&1,d=i&1;
    const helpers=2*(a^b)+(b^d);
    joint[i*4+helpers]=z;
  });
  const branches=Array.from({length:4},(_,i)=>{
    const branch=joint.filter((_,j)=>j%4===i);
    const p=branch.reduce((sum,z)=>sum+abs2(z),0);
    return {p,data:p===0?null:branch.map(z=>scale(z,1/Math.sqrt(p)))};
  });
  return {input,encoded,damaged,joint,branches};
}
function ket(s:State):string {
  return '≈ '+s.flatMap((z,i)=>{
    if(abs2(z)<tolerance*tolerance) return [];
    const real=Math.abs(z.re)>tolerance?z.re.toFixed(6):'';
    const imag=Math.abs(z.im)>tolerance?(real&&z.im>0?'+':'')+z.im.toFixed(6)+'i':'';
    return ['('+real+imag+')|'+i.toString(2).padStart(Math.log2(s.length),'0')+'⟩'];
  }).join(' + ');
}
export const mathLab:MathLab={
  controls:[
    {...bitLab.controls[0]},
    {key:'fault',label:'Error before the checks',initial:'X1',options:[
      {value:'none',label:'No error'},{value:'X0',label:'X on q0'},{value:'X1',label:'X on q1'},{value:'X2',label:'X on q2'},
      {value:'Z1',label:'Z on q1'},{value:'X0X1',label:'X on q0 and q1'},{value:'RX90',label:'90° X rotation on q1'},
    ]},
  ],
  run:({start,fault})=>{
    const r=extract(start as Start,fault as Fault);
    const rows=[
      {label:'Starting logical qubit',value:ket(r.input)},
      {label:'Encoded data (q0 q1 q2)',value:ket(r.encoded)},
      {label:'Damaged data before checks',value:ket(r.damaged)},
      {label:'Helpers before checks (q3 q4)',value:'|00⟩'},
      {label:'Joint data and helper state after four CNOTs (q0…q4)',value:ket(r.joint)},
    ];
    for(const [i,branch] of r.branches.entries()) {
      const b=i.toString(2).padStart(2,'0');
      rows.push({label:'Ideal chance of helpers '+b,value:'≈ '+branch.p.toFixed(6)});
      if(branch.data) rows.push({label:'Data conditional on helpers '+b,value:ket(branch.data)});
    }
    return [...rows,{label:'Numerical precision',value:'Six decimals shown, absolute comparison tolerance 10⁻¹⁰. No sampled shots.'}];
  },
};
const choices=['00','01','10','11'] as const;
const probabilities=extract(defaults(mathLab).start as Start,defaults(mathLab).fault as Fault).branches;
export const guess=makeGuess({
  question:'Encode |+⟩ and flip the middle data qubit q1. Which two helper bits are certain?',
  choices,answer:probabilities.findIndex(b=>Math.abs(b.p-1)<tolerance),
  why:'With the default X on q1, both adjacent pairs disagree in both terms of the encoded state. The two helpers read 11, without revealing the original logical value.',
});
