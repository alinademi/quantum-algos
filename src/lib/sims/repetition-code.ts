// The three-qubit repetition codes in their respective check bases.
import { makeGuess } from '../guess.ts';
import { abs2, add, c, inner, mul, scale, type State } from '../quantum.ts';
import { initialState, starts, mathLab as bitLab, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const modes = ['bit','phase'] as const;
export type Mode = typeof modes[number];
export const faults = ['none','X0','X1','X2','Y0','Y1','Y2','Z0','Z1','Z2','X0X1','Z0Z1'] as const;
export type Fault = typeof faults[number];
const tolerance = 1e-10;

// H⊗H⊗H via its Walsh matrix elements; H is its own inverse.
function hadamards(s: State): State {
  return s.map((_,i) => s.reduce((a,b,j) => {
    const bits = i & j;
    const parity = (bits ^ (bits >> 1) ^ (bits >> 2)) & 1;
    return add(a,scale(b,(parity ? -1 : 1) / Math.sqrt(8)));
  },c(0)));
}
function pauli(s: State, letter: string, q: number): State {
  const mask = 1 << (2-q);
  return s.map((_,i) => {
    // The source index is different from the output index for X and Y.
    const j = letter === 'Z' ? i : i ^ mask;
    const sign = j & mask ? -1 : 1;
    return letter === 'X' ? s[j] : mul(s[j],letter === 'Z' ? c(sign) : c(0,sign));
  });
}
function check(i: number): number {
  const a = i >> 2, b = (i >> 1) & 1, d = i & 1;
  return 2*(a ^ b)+(b ^ d);
}
export function repeatCode(mode: Mode, start: Start, fault: Fault) {
  if (!modes.includes(mode) || !starts.includes(start) || !faults.includes(fault)) throw new InputError('Choose listed settings.');
  const input = initialState(start);
  const frame = Array.from({length:8},(_,i) => i === 0 ? input[0] : i === 7 ? input[1] : c(0));
  const encoded = mode === 'phase' ? hadamards(frame) : frame;
  let damaged = encoded;
  if (fault !== 'none') {
    for (const term of fault.match(/.[012]/g)!) damaged = pauli(damaged,term[0],Number(term[1]));
  }
  const damagedFrame = mode === 'phase' ? hadamards(damaged) : damaged;
  const probabilities = [0,0,0,0];
  damagedFrame.forEach((a,i) => { probabilities[check(i)] += abs2(a); });
  const syndrome = probabilities.findIndex(p => Math.abs(p-1) < tolerance);
  if (syndrome < 0) throw new Error('A selected Pauli fault should have a definite syndrome.');
  // Ideal syndrome projection followed by the minimum-weight correction in this basis.
  const projected = damagedFrame.map((a,i) => check(i) === syndrome ? a : c(0));
  const repair = [null,2,0,1][syndrome];
  const mask = repair === null ? 0 : 1 << (2-repair);
  const repairedFrame = projected.map((_,i) => projected[i ^ mask]);
  const repaired = mode === 'phase' ? hadamards(repairedFrame) : repairedFrame;
  const output = [repairedFrame[0],repairedFrame[7]];
  const fidelity = abs2(inner(input,output));
  return {input,frame,encoded,damaged,damagedFrame,syndrome,probabilities,repair,repaired,repairedFrame,output,fidelity};
}
function ket(s:State, basis: Mode): string {
  return '≈ '+s.flatMap((z,i) => {
    if (abs2(z)<tolerance*tolerance) return [];
    const label = i.toString(2).padStart(Math.log2(s.length),'0');
    const b = basis === 'phase' ? label.replaceAll('0','+').replaceAll('1','−') : label;
    const real = Math.abs(z.re)>tolerance ? z.re.toFixed(6) : '';
    const imag = Math.abs(z.im)>tolerance ? (real && z.im>0 ? '+' : '')+z.im.toFixed(6)+'i' : '';
    return ['('+real+imag+')|'+b+'⟩'];
  }).join(' + ');
}
export const mathLab: MathLab = {
  controls: [
    { key:'mode',label:'Code',initial:'phase',options:[{value:'bit',label:'Bit-flip repetition'},{value:'phase',label:'Phase-flip repetition'}] },
    {...bitLab.controls[0]},
    { key:'fault',label:'Physical error',initial:'Z1',options:faults.map(value => ({
      value,label:value==='none'?'No error':value.length===4?value[0]+' on q0 and q1':value[0]+' on q'+value[1],
    })) },
  ],
  run: ({mode,start,fault}) => {
    const r = repeatCode(mode as Mode,start as Start,fault as Fault);
    const basis = mode === 'phase' ? '+/−' : '0/1';
    return [
      {label:'Logical input',value:ket(r.input,'bit')},
      {label:'Encoded state in '+basis+' basis',value:ket(r.frame,mode as Mode)},
      {label:'Damaged state in '+basis+' basis',value:ket(r.damagedFrame,mode as Mode)},
      {label:'Ideal syndrome',value:r.syndrome.toString(2).padStart(2,'0')},
      {label:'Physical correction',value:r.repair===null?'None':(mode==='phase'?'Z':'X')+' on q'+r.repair},
      {label:'Decoded logical state',value:ket(r.output,'bit')},
      {label:'Squared fidelity with input',value:'≈ '+r.fidelity.toFixed(6)},
      {label:'Selected state restored?',value:Math.abs(r.fidelity-1)<tolerance?'Yes':'No'},
      {label:'Numerical precision',value:'Six decimals shown. Absolute tolerance 10⁻¹⁰ for probability and fidelity comparisons.'},
    ];
  },
};

const choices = ['None','X on q1','Z on q1'] as const;
const result = runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Physical correction')?.value;
export const guess = makeGuess({
  question:'Use the phase-flip repetition code, then apply Z to the middle physical qubit. Which correction does it choose?',
  choices,
  answer:choices.findIndex(x=>x===result),
  why:'In the phase-flip code, Z changes + to − or − to +. The two checks identify q1, so the correction is Z on q1.',
});
