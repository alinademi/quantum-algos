// Ideal teleportation, with q0 (input), q1 (Alice), q2 (Bob) left to right.
// Enumerate every measurement branch; no random measurement is drawn.
import { makeGuess } from '../guess.ts';
import { c, abs2, add, sub, scale, mul, conj, inner, norm2, type State, type Matrix, type C } from '../quantum.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const h = Math.SQRT1_2;
const tolerance = 1e-10;
const starts = [
  {value:'0',label:'|0⟩',state:()=>[c(1),c(0)]},
  {value:'1',label:'|1⟩',state:()=>[c(0),c(1)]},
  {value:'plus',label:'(|0⟩ + |1⟩)/√2',state:()=>[c(h),c(h)]},
  {value:'minus',label:'(|0⟩ − |1⟩)/√2',state:()=>[c(h),c(-h)]},
  {value:'plus-i',label:'(|0⟩ + i|1⟩)/√2',state:()=>[c(h),c(0,h)]},
  {value:'biased',label:'(3|0⟩ + 4i|1⟩)/5',state:()=>[c(3/5),c(0,4/5)]},
];
const outcomes = ['00','01','10','11'];
function inputFor(value:string):State {
  const option=starts.find(s=>s.value===value);
  if(!option) throw new InputError('Choose a listed input state.');
  return option.state();
}

// Hadamard mixes each pair of amplitudes differing in the selected wire.
function hadamard(state:State,mask:number):State {
  return state.map((z,i)=>scale(i&mask ? sub(state[i^mask],z) : add(z,state[i^mask]),h));
}
// CNOT permutes the computational-basis indices.
function controlledFlip(state:State,control:number,target:number):State {
  return state.map((_,i)=>state[i&control ? i^target : i]);
}
function bobDensity(state:State):Matrix {
  // Sum the outer products of Bob's unnormalized two-amplitude slices
  // over Alice's basis values (partial trace over q0 and q1).
  return [0,1].map(i=>[0,1].map(j=>{
    let entry=c(0);
    for(let k=0;k<4;k++) entry=add(entry,mul(state[2*k+i],conj(state[2*k+j])));
    return entry;
  }));
}

export function teleport(input:State) {
  if(input.length!==2 || input.some(z=>!Number.isFinite(z?.re)||!Number.isFinite(z?.im)) || Math.abs(norm2(input)-1)>tolerance)
    throw new InputError('The input must be a normalized qubit.');
  const initial=Array.from({length:8},(_,i)=>i%4===0?input[i>>2]:c(0));
  // Prepare |Φ+⟩ on q1,q2 before Alice's local gates.
  const shared=controlledFlip(hadamard(initial,2),2,1);
  const beforeRead=hadamard(controlledFlip(shared,4,2),4);
  const beforeBits=bobDensity(beforeRead);
  const branches=outcomes.map((bits,k)=>{
    // Project q0,q1 onto |ab⟩ and compute the Born probability.
    const projected=beforeRead.map((z,i)=>i>>1===k?z:c(0));
    const p=norm2(projected);
    const joint=projected.map(z=>scale(z,1/Math.sqrt(p)));
    const bob=joint.slice(2*k,2*k+2);
    const a=bits[0]==='1', b=bits[1]==='1';
    // Apply Z first, then X: X^b Z^a, which may differ from the
    // inverse Z^a X^b by a global phase for the 11 branch.
    let corrected=a?[bob[0],scale(bob[1],-1)]:bob.slice();
    if(b) corrected=[corrected[1],corrected[0]];
    return {bits,p,joint,bob,corrected,fidelity:abs2(inner(input,corrected))};
  });
  return {initial,shared,beforeRead,beforeBits,branches};
}

function decimal(x:number):string { return (Math.abs(x)<0.5e-6?0:x).toFixed(6); }
function number(z:C):string {
  return decimal(z.re)+(z.im< -0.5e-6?' − ':' + ')+decimal(Math.abs(z.im))+'i';
}
function ket(s:State):string {
  return '≈ '+s.flatMap((z,i)=>{
    if(abs2(z)<tolerance*tolerance) return [];
    return ['('+number(z)+')|'+i.toString(2).padStart(Math.log2(s.length),'0')+'⟩'];
  }).join(' + ');
}
export const mathLab:MathLab={
  controls:[
    {key:'start',label:'Alice’s starting qubit (q0)',initial:'0',options:starts.map(({value,label})=>({value,label}))},
    {key:'bits',label:'Condition on Alice’s two bits (q0 q1)',initial:'11',options:outcomes.map(bits=>({value:bits,label:bits}))},
  ],
  run:({start,bits})=>{
    if(!outcomes.includes(bits)) throw new InputError('Choose a listed pair of classical bits.');
    const input=inputFor(start), r=teleport(input), selected=r.branches[outcomes.indexOf(bits)];
    return [
      {label:'Starting qubit q0',value:ket(input)},
      {label:'Joint state q0 q1 q2 after preparing the Bell pair',value:ket(r.shared)},
      {label:'Joint state just before Alice’s two readouts',value:ket(r.beforeRead)},
      ...r.branches.map(b=>({label:'Ideal chance of Alice’s bits '+b.bits,value:'≈ '+decimal(b.p)})),
      {label:'Bob’s density matrix before he knows the bits',value:'≈ '+r.beforeBits.map(row=>'['+row.map(number).join(', ')+']').join('; ')},
      {label:'Bob’s ideal chance of 0 before he knows the bits',value:'≈ '+decimal(r.beforeBits[0][0].re)},
      {label:'Bob’s ideal chance of 1 before he knows the bits',value:'≈ '+decimal(r.beforeBits[1][1].re)},
      {label:'Conditional joint state for Alice’s selected bits '+bits,value:ket(selected.joint)},
      {label:'Conditional Bob state (before correction)',value:ket(selected.bob)},
      {label:'Correction after receiving bits '+bits,value:(bits[0]==='1'?'Z':'I')+' then '+(bits[1]==='1'?'X':'I')+' (I is no change)'},
      {label:'Bob’s corrected qubit',value:ket(selected.corrected)},
      {label:'Squared fidelity with starting qubit |⟨input|corrected⟩|²',value:'≈ '+decimal(selected.fidelity)},
      {label:'Numerical precision',value:'Six decimals shown, absolute test tolerance 10⁻¹⁰. All states and probabilities are ideal; no sampled shots.'},
    ];
  },
};
const choices=['Always 0','Always 1','0 and 1 equally likely'] as const;
const before=teleport(inputFor(defaults(mathLab).start)).beforeBits;
const p0=before[0][0].re,p1=before[1][1].re;
export const guess=makeGuess({
  question:'Alice starts with |0⟩. Before Bob learns her two bits, what would his 0/1 readout give?',
  choices,
  answer:[[1,0],[0,1],[0.5,0.5]].findIndex(([x,y])=>Math.abs(p0-x)<tolerance&&Math.abs(p1-y)<tolerance),
  why:'With the starting |0⟩, Bob’s ideal chances before he knows the bits are both 1/2. Change the starting qubit and these odds stay the same until the two bits arrive and Bob can correct his qubit.',
});
