// Ideal three-qubit bit-flip encoding, Pauli faults, and syndrome recovery.
// State vectors use q0 as the most significant bit. No shots are drawn.
import { makeGuess } from '../guess.ts';
import { c, abs2, mul, inner, type State, type C } from '../quantum.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const starts = ['0','1','plus','minus','plus-i','biased'] as const;
export type Start = typeof starts[number];
export const errors = ['none','X0','X1','X2','Y0','Y1','Y2','Z0','Z1','Z2','X0X1'] as const;
export type Fault = typeof errors[number];
const tolerance = 1e-10;

export function initialState(start: Start): State {
  const h = Math.SQRT1_2;
  switch (start) {
    case '0': return [c(1), c(0)];
    case '1': return [c(0), c(1)];
    case 'plus': return [c(h), c(h)];
    case 'minus': return [c(h), c(-h)];
    case 'plus-i': return [c(h), c(0,h)];
    case 'biased': return [c(3/5), c(0,4/5)];
  }
}

function syndromeAt(i: number) {
  const a = i >> 2, b = (i >> 1) & 1, d = i & 1;
  return 2 * (a ^ b) + (b ^ d);
}
function applyFault(state: State, error: Fault): State {
  if (error === 'none') return state.slice();
  if (error === 'X0X1') return state.map((_, i) => state[i ^ 6]);
  const mask = 1 << (2 - Number(error[1]));
  const next = state.map(() => c(0));
  state.forEach((a,i) => {
    const bit = (i & mask) !== 0;
    const gate = error[0];
    next[gate === 'Z' ? i : i ^ mask] =
      gate === 'Z' ? mul(a, c(bit ? -1 : 1)) : gate === 'Y' ? mul(a, c(0, bit ? -1 : 1)) : a;
  });
  return next;
}

export function protect(start: Start, error: Fault) {
  const input = initialState(start);
  const encoded = Array.from({length: 8}, (_, i) => i === 0 ? input[0] : i === 7 ? input[1] : c(0));
  const damaged = applyFault(encoded, error);
  const probabilities = [0,0,0,0];
  damaged.forEach((a,i) => { probabilities[syndromeAt(i)] += abs2(a); });
  // Every selected fault has a definite syndrome. Its ideal projector
  // leaves both components of that branch intact.
  const syndrome = probabilities.findIndex(p => Math.abs(p - 1) <= tolerance);
  if (syndrome < 0) throw new Error('Expected a definite syndrome for this fault.');
  const projected = damaged.map((a,i) => syndromeAt(i) === syndrome ? a : c(0));
  const mask = [0,1,4,2][syndrome];
  const corrected = projected.map((_,i) => projected[i ^ mask]);
  const output = [corrected[0], corrected[7]];
  const fidelity = abs2(inner(input, output));
  return { input, encoded, damaged, probabilities, syndrome, mask, corrected, output, fidelity };
}

const written = (v: number) => v.toFixed(6);
function ketText(state: State): string {
  const terms: string[] = [];
  state.forEach((z: C, i) => {
    if (abs2(z) <= tolerance * tolerance) return;
    let amp = '';
    if (Math.abs(z.re) > tolerance) amp += written(z.re);
    if (Math.abs(z.im) > tolerance) amp += (amp && z.im >= 0 ? '+' : '') + written(z.im) + 'i';
    terms.push('(' + amp + ')|' + i.toString(2).padStart(Math.log2(state.length),'0') + '⟩');
  });
  return '≈ ' + terms.join(' + ');
}

export const mathLab: MathLab = {
  controls: [
    { key: 'start', label: 'Logical input state', initial: 'plus', options: [
      { value: '0', label: '|0⟩' }, { value: '1', label: '|1⟩' },
      { value: 'plus', label: '|+⟩ = (|0⟩ + |1⟩)/√2' },
      { value: 'minus', label: '|−⟩ = (|0⟩ − |1⟩)/√2' },
      { value: 'plus-i', label: '(|0⟩ + i|1⟩)/√2' },
      { value: 'biased', label: '(3|0⟩ + 4i|1⟩)/5' },
    ]},
    { key: 'error', label: 'Fault on encoded qubits', initial: 'X1', options: errors.map(value => ({
      value, label: value === 'none' ? 'No fault' : value === 'X0X1' ? 'Two bit flips (q0 and q1)' : value[0] + ' on q' + value[1],
    }))},
  ],
  run: ({start,error}) => {
    if (!starts.includes(start as Start) || !errors.includes(error as Fault)) throw new InputError('Choose a listed input and fault.');
    const r = protect(start as Start, error as Fault);
    return [
      { label: 'Starting qubit', value: ketText(r.input) },
      { label: 'Encoded qubits', value: ketText(r.encoded) },
      { label: 'After the selected fault', value: ketText(r.damaged) },
      { label: 'Ideal parity-check bits (q0⊕q1, q1⊕q2)', value: r.syndrome.toString(2).padStart(2,'0') },
      { label: 'Bit-flip decoder applies', value: r.mask ? 'X on q' + (2 - Math.log2(r.mask)) : 'No flip' },
      { label: 'Recovered encoded state', value: ketText(r.corrected) },
      { label: 'Decoded logical qubit', value: ketText(r.output) },
      { label: 'Squared fidelity with input', value: '≈ ' + written(r.fidelity) },
      { label: 'Ideal state restored? (Global phase ignored)', value: Math.abs(r.fidelity - 1) <= tolerance ? 'Yes' : 'No' },
      { label: 'Numerical precision', value: 'Six decimals shown; fidelity and syndrome tests use absolute tolerance 10⁻¹⁰.' },
    ];
  },
};
const choices = ['00','01','10','11'] as const;
const answer = runMathLab(mathLab, defaults(mathLab)).find(r => r.label.startsWith('Ideal parity-check bits'))?.value;
export const guess = makeGuess({
  question: 'Encode |+⟩, then flip only the middle qubit q1. What do the two ideal checks return?',
  choices,
  answer: choices.findIndex(v => v === answer),
  why: 'Use the starting |+⟩ input and X on q1. Both adjacent pairs disagree, so the two checks say 11 without telling whether the logical value is 0 or 1.',
});
