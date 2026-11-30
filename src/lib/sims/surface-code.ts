// A rotated planar distance-three patch. All operations on the error masks
// are exact binary operations, ignoring physically irrelevant Pauli phases.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const n = 9;
const mask = (qubits: readonly number[]) => qubits.reduce((m,q)=>m | (1 << (n-1-q)),0);
const weight = (m:number) => m.toString(2).replaceAll('0','').length;
const xs = [[0,1,3,4], [4,5,7,8], [1,2], [6,7]];
const zs = [[1,2,4,5], [3,4,6,7], [0,3], [5,8]];
const xChecks = xs.map(mask), zChecks = zs.map(mask);
const patterns = {
  none:[],
  center:[4],
  left:[3],
  pair:[3,4],
  row:[3,4,5],
  column:[1,4,7],
  xSquare:[0,1,3,4],
  zSquare:[1,2,4,5],
  all:[0,1,2,3,4,5,6,7,8],
} as const;
export type Pattern = keyof typeof patterns;
export const errorTypes = ['X','Z','Y'] as const;
export type ErrorType = typeof errorTypes[number];

function span(gens:number[]) {
  let words = new Set([0]);
  for (const g of gens) words = new Set([...words,...[...words].map(w=>w ^ g)]);
  return words;
}
const xSpan=span(xChecks), zSpan=span(zChecks);
const syndrome=(checks:number[],antiMask:number) => checks.map(g=>weight(g & antiMask)%2);
function minimumLogicalWeight(oppositeChecks:number[],sameSpan:Set<number>) {
  let min=n+1;
  for(let m=1;m<2**n;m++) {
    if(!sameSpan.has(m) && syndrome(oppositeChecks,m).every(b=>b===0)) min=Math.min(min,weight(m));
  }
  return min;
}
export const patch = {
  n,
  k:n-Math.log2(xSpan.size*zSpan.size),
  dx:minimumLogicalWeight(zChecks,xSpan),
  dz:minimumLogicalWeight(xChecks,zSpan),
};

export function checkError(type:ErrorType,pattern:Pattern) {
  if(!errorTypes.includes(type) || !Object.hasOwn(patterns,pattern))
    throw new InputError('Choose a listed Pauli fault and set of data qubits.');
  const m=mask(patterns[pattern]);
  const x=type==='Z'?0:m, z=type==='X'?0:m;
  const xBits=syndrome(xChecks,z), zBits=syndrome(zChecks,x);
  const classification=xBits.concat(zBits).some(Boolean)
    ? 'Detected by a check'
    : xSpan.has(x)&&zSpan.has(z) ? 'Harmless on the code' : 'Undetected logical error';
  return {
    error:Array.from({length:n},(_,q)=>m & (1 << (n-1-q))?type:'I').join(''),
    weight:weight(m),
    xBits,zBits,classification,
  };
}

const patternOptions: {value:Pattern,label:string}[] = [
  {value:'none',label:'No fault'},
  {value:'center',label:'Center q4'},
  {value:'left',label:'Left edge q3'},
  {value:'pair',label:'q3 and q4'},
  {value:'row',label:'Middle row q3, q4, q5'},
  {value:'column',label:'Middle column q1, q4, q7'},
  {value:'xSquare',label:'Top-left square q0, q1, q3, q4'},
  {value:'zSquare',label:'Top-right square q1, q2, q4, q5'},
  {value:'all',label:'All nine data qubits'},
];
export const mathLab:MathLab = {
  controls:[
    {key:'type',label:'Pauli fault at each selected qubit',initial:'Z',options:errorTypes.map(value=>({value,label:value}))},
    {key:'pattern',label:'Fault locations',initial:'center',options:patternOptions},
  ],
  run:({type,pattern})=>{
    const r=checkError(type as ErrorType,pattern as Pattern);
    const checkRows=(letter:string,groups:number[][],bits:number[]) => groups.map((group,i)=>({
      label:letter+(i+1)+' ('+group.map(q=>'q'+q).join(' ')+')',
      value:bits[i]===0?'+1 (bit 0)':'−1 (bit 1)',
    }));
    return [
      {label:'Start',value:'Any encoded state with all eight checks +1.'},
      {label:'Code [[n,k,d]] (data only)',value:'[['+patch.n+','+patch.k+','+Math.min(patch.dx,patch.dz)+']]'},
      {label:'Error string q0 through q8',value:r.error},
      {label:'Error weight',value:String(r.weight)},
      ...checkRows('X',xs,r.xBits),...checkRows('Z',zs,r.zBits),
      {label:'X-check syndrome',value:r.xBits.join('')},
      {label:'Z-check syndrome',value:r.zBits.join('')},
      {label:'Total changed check bits',value:String(r.xBits.concat(r.zBits).filter(Boolean).length)},
      {label:'Effect',value:r.classification},
    ];
  }
};

const choices=['0','1','2','4'] as const;
const result=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Total changed check bits')?.value;
export const guess=makeGuess({
  question:'A single Z fault hits the center data qubit q4. How many check bits change?',
  choices,answer:choices.findIndex(c=>c===result),
  why:'With Z and center q4 selected, q4 lies in two X checks. Z anticommutes with each of those checks and commutes with all Z checks.',
});
