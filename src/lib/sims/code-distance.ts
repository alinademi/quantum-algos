// Enumerate the Pauli group modulo overall phase for three small stabilizer codes.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const codes = {
  bit: ['ZZI','IZZ'],
  phase: ['XXI','IXX'],
  five: ['XZZXI','IXZZX','XIXZZ','ZXIXZ'],
} as const;
export type Code = keyof typeof codes;
export const families = ['any','X','Z'] as const;
export type Family = typeof families[number];
const paulis = 'IXZY'; // two binary coordinates, X then Z
export const weight = (error:string) => [...error].filter(x=>x!=='I').length;
function product(a:string,b:string):string {
  // Ignoring overall phase, each local product is XOR of the Pauli coordinates.
  return [...a].map((x,i)=>paulis[paulis.indexOf(x)^paulis.indexOf(b[i])]).join('');
}
function commutes(a:string,b:string):boolean {
  return [...a].filter((x,i)=>x!=='I'&&b[i]!=='I'&&x!==b[i]).length%2===0;
}
function stabilizers(gens:readonly string[]):Set<string> {
  let group = new Set(['I'.repeat(gens[0].length)]);
  for(const g of gens) group=new Set([...group,...[...group].map(x=>product(x,g))]);
  return group;
}
export function words(n:number):string[] {
  let out=[''];
  for(let k=0;k<n;k++) out=out.flatMap(prefix=>[...paulis].map(p=>prefix+p));
  return out;
}
export function classify(code:Code,error:string):'harmless'|'detected'|'logical' {
  if (!Object.hasOwn(codes,code) || !/^[IXZY]+$/.test(error) || error.length!==codes[code][0].length)
    throw new InputError('Choose a listed code and a Pauli string of the matching length.');
  const gens = codes[code];
  if (!gens.every(g=>commutes(g,error))) return 'detected';
  return stabilizers(gens).has(error) ? 'harmless' : 'logical';
}
function minima(entries:string[],family:Family) {
  const candidates=family==='any'?entries:entries.filter(e=>[...e].every(x=>x==='I'||x===family));
  const d=Math.min(...candidates.map(weight));
  const witness=candidates.find(e=>weight(e)===d);
  if (!witness) throw new Error('Expected a harmful logical error in the chosen family.');
  return {d,witness,detect:d-1,correct:Math.floor((d-1)/2)};
}
export function distance(code:Code,family:Family) {
  if (!Object.hasOwn(codes,code) || !families.includes(family)) throw new InputError('Choose a listed code and error family.');
  const gens=codes[code],n=gens[0].length,k=n-Math.log2(stabilizers(gens).size);
  const logical=words(n).filter(e=>classify(code,e)==='logical');
  return {n,k,any:minima(logical,'any'),family:minima(logical,family),logical};
}
export const mathLab:MathLab={
  controls:[
    {key:'code',label:'Code',initial:'bit',options:[{value:'bit',label:'Three-qubit bit-flip repetition'},{value:'phase',label:'Three-qubit phase-flip repetition'},{value:'five',label:'Five-qubit code'}]},
    {key:'family',label:'Error family for guarantee',initial:'any',options:[{value:'any',label:'Any Pauli type (X, Y or Z)'},{value:'X',label:'Only X errors'},{value:'Z',label:'Only Z errors'}]},
  ],
  run:({code,family})=>{
    const r=distance(code as Code,family as Family);
    return [
      {label:'Code space',value:'Unknown state of '+r.k+' logical qubit(s)'},
      {label:'Check generators',value:codes[code as Code].join(', ')},
      {label:'Quantum code parameters [[n,k,d]] (all Pauli types)',value:'[['+r.n+','+r.k+','+r.any.d+']]'},
      {label:'Example of smallest harmful undetected error (all types)',value:r.any.witness},
      {label:'Smallest harmful undetected weight in chosen family',value:String(r.family.d)},
      {label:'Example in chosen family',value:r.family.witness},
      {label:'Guaranteed detectable or harmless weight in chosen family',value:'At most '+r.family.detect},
      {label:'Guaranteed correctable weight in chosen family',value:'At most '+r.family.correct},
      {label:'Assumptions',value:'Ideal checks and a decoder for the selected error family; error weight counts faulty data qubits.'},
    ];
  },
};
const choices=['1','2','3'] as const;
const result=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Smallest harmful undetected weight in chosen family')?.value;
export const guess=makeGuess({
  question:'If all Pauli error types are allowed, what is the quantum distance d of the three-qubit bit-flip repetition code?',
  choices,answer:choices.findIndex(x=>x===result),
  why:'One Z fault acts as a logical phase flip and passes both bit-parity checks. With the bit-flip code and all error types selected, the smallest harmful undetected weight is 1.',
});
