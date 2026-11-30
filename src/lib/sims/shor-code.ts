// Ideal nine-qubit Shor code. q0 is the leftmost wire.
import { makeGuess } from '../guess.ts';
import { abs2, add, c, inner, mul, norm2, scale, tensor, type State } from '../quantum.ts';
import { initialState, mathLab as bitLab, starts, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const wires = [0,1,2,3,4,5,6,7,8] as const;
export type Fault = 'none' | `${'X'|'Y'|'Z'}${typeof wires[number]}`;
export const faults: Fault[] = ['none',...(['X','Y','Z'] as const).flatMap(p=>wires.map(q=>`${p}${q}` as Fault))];
export const checks = ['ZZIIIIIII','IZZIIIIII','IIIZZIIII','IIIIZZIII','IIIIIIZZI','IIIIIIIZZ','XXXXXXIII','IIIXXXXXX'] as const;
const tolerance = 1e-10;

const block = (sign: number):State => Array.from({length:8},(_,i)=>c(i===0?Math.SQRT1_2:i===7?sign*Math.SQRT1_2:0));
const codewords = [1,-1].map(sign=>tensor(tensor(block(sign),block(sign)),block(sign)));

function word(fault:Fault) {
  if(fault==='none')return 'I'.repeat(9);
  return wires.map(q=>Number(fault[1])===q?fault[0]:'I').join('');
}
function applyPauli(s:State, pauli:string):State {
  const out = s.map(()=>c(0));
  s.forEach((a,j)=>{
    let i=j, factor=c(1);
    for(const q of wires) {
      const mask=1<<(8-q), v=j&mask?-1:1;
      const letter=pauli[q];
      if(letter==='X'||letter==='Y') i^=mask;
      if(letter==='Z') factor=scale(factor,v);
      if(letter==='Y') factor=mul(factor,c(0,v));
    }
    out[i]=mul(factor,a);
  });
  return out;
}
// Pauli strings anticommute exactly when an odd number of sites
// contain distinct nonidentity Pauli factors.
function expectedSyndrome(error:string):string {
  return checks.map(g=>String(wires.filter(q=>g[q]!=='I'&&error[q]!=='I'&&g[q]!==error[q]).length%2)).join('');
}
const decoder = new Map<string,Fault[]>();
for(const fault of faults) {
  const syndrome=expectedSyndrome(word(fault));
  decoder.set(syndrome,[...(decoder.get(syndrome)??[]),fault]);
}

export function shorCode(start:Start,fault:Fault) {
  if(!starts.includes(start)||!faults.includes(fault)) throw new InputError('Choose a listed input and fault.');
  const input=initialState(start);
  const encoded=codewords[0].map((z,i)=>add(mul(input[0],z),mul(input[1],codewords[1][i])));
  const damaged=applyPauli(encoded,word(fault));
  // The full damaged vector is a joint eigenvector for each selected
  // Pauli fault. Ideal check measurement leaves this branch unchanged.
  const eigenvalues=checks.map(g=>{
    const overlap=inner(damaged,applyPauli(damaged,g));
    const sign=overlap.re<0?-1:1;
    if(Math.abs(overlap.re-sign)>tolerance||Math.abs(overlap.im)>tolerance)
      throw new Error('Expected definite Pauli-check outcome.');
    return sign;
  });
  const syndrome=eigenvalues.map(v=>v===1?'0':'1').join('');
  const equivalent=decoder.get(syndrome);
  if(!equivalent) throw new Error('No single-Pauli decoder entry.');
  // Take the first representative, e.g. Z on q0 for any Z in block 0.
  const repair=equivalent[0];
  const corrected=applyPauli(damaged,word(repair));
  const output=codewords.map(k=>inner(k,corrected));
  const fidelity=abs2(inner(input,output));
  return {input,encoded,damaged,eigenvalues,syndrome,equivalent,repair,corrected,output,fidelity,
    distinctSyndromes:decoder.size,codewordNorms:codewords.map(norm2)};
}

function ketText(s:State) {
  return '≈ '+s.flatMap((z,i)=>{
    if(abs2(z)<tolerance*tolerance)return [];
    const re=Math.abs(z.re)>tolerance?z.re.toFixed(6):'';
    const im=Math.abs(z.im)>tolerance?(re&&z.im>0?'+':'')+z.im.toFixed(6)+'i':'';
    return ['('+re+im+')|'+i.toString(2).padStart(Math.log2(s.length),'0')+'⟩'];
  }).join(' + ');
}
const faultText = (fault:Fault)=>fault==='none'?'No fault':fault[0]+' on q'+fault[1];

export const mathLab:MathLab = {
  controls:[
    {...bitLab.controls[0],initial:'plus-i'},
    {key:'fault',label:'Physical Pauli fault',initial:'Z1',options:faults.map(value=>({value,label:faultText(value)}))},
  ],
  run:({start,fault})=>{
    const r=shorCode(start as Start,fault as Fault);
    return [
      {label:'Starting logical qubit',value:ketText(r.input)},
      {label:'Encoded state',value:ketText(r.encoded)},
      {label:'Squared norms of the two codewords',value:r.codewordNorms.map(v=>'≈ '+v.toFixed(6)).join(', ')},
      {label:'Check strings in order q0 to q8',value:checks.join(', ')},
      {label:'Ideal syndrome (0 = +1, 1 = −1)',value:r.syndrome},
      {label:'Faults with this syndrome (within the allowed set)',value:r.equivalent.map(faultText).join(', ')},
      {label:'Number of faults with this syndrome',value:String(r.equivalent.length)},
      {label:'Physical correction',value:r.repair==='none'?'None':faultText(r.repair)},
      {label:'Distinct syndromes for all allowed faults',value:String(r.distinctSyndromes)+' of '+faults.length+' faults'},
      {label:'Decoded logical state',value:ketText(r.output)},
      {label:'Squared fidelity with input',value:'≈ '+r.fidelity.toFixed(6)},
      {label:'Numerical precision',value:'Six decimals shown. Check-eigenvalue test uses absolute tolerance 10⁻¹⁰.'},
    ];
  },
};
const choices=['1','3','9'] as const;
const result=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Number of faults with this syndrome')?.value;
export const guess=makeGuess({
  question:'Apply Z on q1 of the nine-qubit Shor code. How many allowed faults have exactly the same syndrome?',
  choices,answer:choices.findIndex(v=>v===result),
  why:'With Z on q1, the same check flips for Z on q0 or q2. These three faults act identically on the code, so one representative correction repairs them all.',
});
