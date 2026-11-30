// Ideal coherent one-qubit errors followed by the three-qubit bit-flip checks.
// q1 is the middle data wire. Project onto syndrome outcomes and repair X errors.
import { makeGuess } from '../guess.ts';
import { c, add, mul, scale, abs2, inner, norm2, type C, type State } from '../quantum.ts';
import { initialState, starts, mathLab as bitLab, type Start } from './error-correction.ts';
import { InputError, defaults, runMathLab, type MathLab } from './math-lab.ts';

const tolerance = 1e-10;
export const axes = ['X','Y','Z','XZ'] as const;
export type Axis = typeof axes[number];
export const angles = ['0','30','90','180'] as const;
export type Angle = typeof angles[number];
const directions: Record<Axis, [number,number,number]> = {
  X:[1,0,0], Y:[0,1,0], Z:[0,0,1], XZ:[Math.SQRT1_2,0,Math.SQRT1_2],
};

function checkAt(index:number) {
  const a=index>>2,b=(index>>1)&1,d=index&1;
  return 2*(a^b)+(b^d);
}

export function discretize(start:Start, axis:Axis, angle:Angle) {
  if(!starts.includes(start)||!axes.includes(axis)||!angles.includes(angle))
    throw new InputError('Choose a listed state, rotation axis and angle.');
  const input=initialState(start);
  const encoded=Array.from({length:8},(_,i)=>i===0?input[0]:i===7?input[1]:c(0));
  const half=Number(angle)*Math.PI/360;
  const cs=angle==='180'?0:Math.cos(half), sn=Math.sin(half);
  const [nx,ny,nz]=directions[axis];
  // U = cos(θ/2) I - i sin(θ/2)(n_x X + n_y Y + n_z Z).
  const coefficients=[c(cs),c(0,-sn*nx),c(0,-sn*ny),c(0,-sn*nz)];
  // Explicitly sum I, X, Y and Z contributions to each output amplitude.
  // On the middle wire Y|0⟩=i|1⟩, Y|1⟩=−i|0⟩.
  const damaged=encoded.map((z,i)=>{
    const sign=i&2?-1:1, flipped=encoded[i^2];
    const terms=[z,flipped,mul(c(0,-sign),flipped),scale(z,sign)];
    return terms.reduce((sum,x,j)=>add(sum,mul(coefficients[j],x)),c(0));
  });
  const repairs=[0,1,4,2]; // syndrome 00, 01, 10, 11 -> no X, X2, X0, X1
  const branches=repairs.map((mask,syndrome)=>{
    const projected=damaged.map((z,i)=>checkAt(i)===syndrome?z:c(0));
    const p=norm2(projected);
    if(p===0) return {p,repaired:null,fidelity:null};
    const repaired=projected.map((_,i)=>scale(projected[i^mask],1/Math.sqrt(p)));
    return {p,repaired,fidelity:abs2(inner(encoded,repaired))};
  });
  const fidelity=branches.reduce((sum,b)=>sum+b.p*(b.fidelity??0),0);
  return {input,encoded,coefficients,damaged,branches,fidelity};
}

const number=(x:number)=>Math.abs(x)<0.0000005?'0':x.toFixed(6);
function complex(z:C) {
  const r=number(z.re),i=number(z.im);
  return i==='0'?r:r==='0'?i+'i':r+(z.im>0?'+':'')+i+'i';
}
function ket(s:State) {
  return '≈ '+s.flatMap((z,i)=>abs2(z)<tolerance*tolerance?[]:
    ['('+complex(z)+')|'+i.toString(2).padStart(Math.log2(s.length),'0')+'⟩']).join(' + ');
}
const approximate=(x:number)=>'≈ '+x.toFixed(6);

export const mathLab:MathLab={
  controls:[
    {...bitLab.controls[0]},
    {key:'axis',label:'Fault rotation axis on q1',initial:'XZ',options:[
      {value:'X',label:'X (flip)'},
      {value:'Y',label:'Y (flip and phase)'},
      {value:'Z',label:'Z (phase)'},
      {value:'XZ',label:'(X+Z)/√2 (between X and Z)'},
    ]},
    {key:'angle',label:'Fault rotation angle',initial:'90',options:angles.map(a=>({value:a,label:a+'°'}))},
  ],
  run:({start,axis,angle})=>{
    const r=discretize(start as Start,axis as Axis,angle as Angle);
    const rows=[
      {label:'Starting logical qubit',value:ket(r.input)},
      {label:'Encoded data (q0 q1 q2)',value:ket(r.encoded)},
      ...r.coefficients.map((z,i)=>({label:'Coefficient of '+['I','X','Y','Z'][i],value:'≈ '+complex(z)})),
      {label:'Data after coherent fault',value:ket(r.damaged)},
    ];
    for(const [s,b] of r.branches.entries()) {
      const bits=s.toString(2).padStart(2,'0');
      rows.push({label:'Ideal probability of syndrome '+bits,value:approximate(b.p)});
      if(b.repaired!==null) {
        rows.push({label:'Data after bit-flip repair given '+bits,value:ket(b.repaired)});
        rows.push({label:'Squared fidelity given '+bits,value:approximate(b.fidelity!)});
      }
    }
    return [...rows,
      {label:'Squared fidelity after repair, syndrome ignored',value:approximate(r.fidelity)},
      {label:'Numerical precision',value:'Six decimals shown. Absolute comparison tolerance 10⁻¹⁰. No sampled shots.'},
    ];
  },
};

const choices=['1/2','3/4','1/4','1'] as const;
const d=defaults(mathLab);
const p=discretize(d.start as Start,d.axis as Axis,d.angle as Angle).branches[0].p;
export const guess=makeGuess({
  question:'Start with |+⟩ and rotate q1 by 90° around (X+Z)/√2. What is the ideal chance of syndrome 00?',
  choices,answer:[1/2,3/4,1/4,1].findIndex(x=>Math.abs(x-p)<tolerance),
  why:'At the starting settings the I and Z parts share syndrome 00. On the encoded plus state their weights add to 1/2 + 1/4; even that outcome need not mean the state is restored.',
});
