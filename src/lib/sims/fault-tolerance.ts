// Single faults in one syndrome measurement of the Steane [[7,1,3]] code.
// Data qubits q1..q7 (index 0..6), syndrome ancilla a (index 7), flag qubit f (index 8).
// The measured check is Z on q4 q5 q6 q7. The ancilla starts in |0> and is the target of CNOTs
// from the data qubits. The flag starts in |+>, is measured in the X basis and is the control of two CNOTs
// onto the ancilla. A single Pauli fault is inserted after a gate and propagated with the CNOT rules
//   X_c -> X_c X_t, Z_t -> Z_c Z_t   (control c, target t).
// Recovery is ideal and uses the three-bit syndrome of the data afterwards plus the flag outcome.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const DATA = 7, ANC = 7, FLAG = 8, QUBITS = 9;
export type Circuit = 'plain' | 'flag';
export type Gate = [control: number, target: number];
export const circuits: Record<Circuit, Gate[]> = {
  plain: [[3, ANC], [4, ANC], [5, ANC], [6, ANC]],
  flag: [[3, ANC], [FLAG, ANC], [4, ANC], [5, ANC], [FLAG, ANC], [6, ANC]],
};
/** Supports of the three X-type and the three Z-type generators (the Hamming code rows), index 0..6. */
export const supports = [[3, 4, 5, 6], [1, 2, 5, 6], [0, 2, 4, 6]];
const maskOf = (qs: number[]) => qs.reduce((m, q) => m | (1 << (DATA - 1 - q)), 0);
const generatorMasks = supports.map(maskOf);
const span = (gens: number[]) => { let s = [0]; for (const g of gens) s = s.concat(s.map(w => w ^ g)); return s; };
const spanSet = new Set(span(generatorMasks));
const parity = (x: number) => { let p = 0; while (x) { p ^= x & 1; x >>= 1; } return p; };
const popcount = (x: number) => { let n = 0; while (x) { n += x & 1; x >>= 1; } return n; };

export type Pauli = { x: number[]; z: number[] };
export const blank = (): Pauli => ({ x: Array(QUBITS).fill(0), z: Array(QUBITS).fill(0) });
export function propagate(circuit: Circuit, slot: number, qubit: number, kind: 'X' | 'Y' | 'Z'): Pauli {
  const gates = circuits[circuit];
  if (!Number.isInteger(slot) || slot < 0 || slot > gates.length) throw new InputError('This circuit has slots 0 to ' + gates.length + '.');
  const p = blank();
  if (kind !== 'Z') p.x[qubit] = 1;
  if (kind !== 'X') p.z[qubit] = 1;
  for (let g = slot; g < gates.length; g++) {
    const [c, t] = gates[g];
    p.x[t] ^= p.x[c];
    p.z[c] ^= p.z[t];
  }
  return p;
}
const maskFrom = (bits: number[]) => bits.slice(0, DATA).reduce((m, b, q) => m | (b << (DATA - 1 - q)), 0);
const letters = (xm: number, zm: number) => Array.from({ length: DATA }, (_, q) => {
  const b = 1 << (DATA - 1 - q), x = xm & b, z = zm & b;
  return x && z ? 'Y' : x ? 'X' : z ? 'Z' : 'I';
}).join('');
const weightOf = (xm: number, zm: number) => popcount(xm | zm);
/** Three-bit syndromes: Z errors are seen by X-type checks, X errors by Z-type checks. Bit order: checks 1, 2, 3. */
const syndromeBits = (m: number) => generatorMasks.map(g => parity(g & m));
const syndromeNumber = (m: number) => syndromeBits(m).reduce((n, b) => n * 2 + b, 0);
const minCosetWeight = (xm: number, zm: number) => {
  const s = span(generatorMasks);
  let best = DATA;
  for (const a of s) for (const b of s) best = Math.min(best, weightOf(xm ^ a, zm ^ b));
  return best;
};

/** Hook table of a circuit: data-side Z errors that come from a single Z fault on the ancilla and raise the flag. */
function flaggedHooks(circuit: Circuit): number[] {
  const out = new Set<number>([0]); // a false alarm leaves no data error
  for (let slot = 0; slot <= circuits[circuit].length; slot++) {
    const p = propagate(circuit, slot, ANC, 'Z');
    if (p.z[FLAG]) out.add(maskFrom(p.z));
  }
  return [...out];
}
export interface Run {
  circuit: Circuit; slot: number; fault: string;
  xErr: number; zErr: number;
  flagRaised: boolean; ancFlipped: boolean;
  zSyndrome: number[]; xSyndrome: number[];
  rule: string; xCorr: number; zCorr: number;
  residualX: number; residualZ: number;
  verdict: 'Corrected' | 'Logical error' | 'Detected only';
}
export function runFault(circuit: Circuit, slot: number, qubitName: 'a' | 'f', kind: 'X' | 'Y' | 'Z'): Run {
  if (!(circuit in circuits)) throw new InputError('Choose a listed circuit.');
  if (qubitName === 'f' && circuit === 'plain') throw new InputError('The plain circuit has no flag qubit.');
  const p = propagate(circuit, slot, qubitName === 'a' ? ANC : FLAG, kind);
  const xErr = maskFrom(p.x), zErr = maskFrom(p.z);
  const flagRaised = p.z[FLAG] === 1;
  const zv = syndromeNumber(zErr), xv = syndromeNumber(xErr);
  const single = (v: number) => (v === 0 ? 0 : 1 << (DATA - v)); // syndrome number v names qubit q_v (1-based)
  let zCorr = single(zv), rule = 'Standard table: one error, found from the syndrome';
  if (flagRaised && circuit === 'flag') {
    const fits = flaggedHooks(circuit).filter(h => syndromeNumber(h) === zv).sort((a, b) => popcount(a) - popcount(b));
    if (fits.length) { zCorr = fits[0]; rule = 'Flag table: an ancilla fault can have spread the error'; }
  }
  const xCorr = single(xv);
  const residualX = xErr ^ xCorr, residualZ = zErr ^ zCorr;
  const seen = syndromeNumber(residualX) !== 0 || syndromeNumber(residualZ) !== 0;
  const verdict = seen ? 'Detected only' : spanSet.has(residualX) && spanSet.has(residualZ) ? 'Corrected' : 'Logical error';
  return {
    circuit, slot, fault: kind + ' on ' + (qubitName === 'a' ? 'ancilla' : 'flag'),
    xErr, zErr, flagRaised, ancFlipped: p.x[ANC] === 1,
    zSyndrome: syndromeBits(zErr), xSyndrome: syndromeBits(xErr), rule, xCorr, zCorr, residualX, residualZ, verdict,
  };
}
export const faultKinds = ['X', 'Y', 'Z'] as const;
/** Every single Pauli fault on the ancilla (and flag) at every slot. Data, CNOT, preparation and measurement faults are not tried. */
export function allFaults(circuit: Circuit): Run[] {
  const runs: Run[] = [];
  for (let slot = 0; slot <= circuits[circuit].length; slot++)
    for (const q of circuit === 'flag' ? ['a', 'f'] as const : ['a'] as const)
      for (const k of faultKinds) runs.push(runFault(circuit, slot, q, k));
  return runs;
}
export const summary = (circuit: Circuit) => {
  const runs = allFaults(circuit);
  return { total: runs.length, logical: runs.filter(r => r.verdict === 'Logical error').length, spread: runs.filter(r => weightOf(r.xErr, r.zErr) >= 2).length, flagged: runs.filter(r => r.flagRaised).length };
};
export const asString = (xm: number, zm: number) => letters(xm, zm);
export const info = {
  generators: [...generatorMasks.map(m => asString(m, 0)), ...generatorMasks.map(m => asString(0, m))],
  weightOfDataError: (r: Run) => weightOf(r.xErr, r.zErr),
  cosetWeight: (r: Run) => minCosetWeight(r.xErr, r.zErr),
};

const circuitOptions = [{ value: 'plain', label: 'Plain: one ancilla' }, { value: 'flag', label: 'With a flag qubit' }];
const faultOptions = ['aX', 'aY', 'aZ', 'fX', 'fY', 'fZ'].map(v => ({ value: v, label: v[1] + ' error on the ' + (v[0] === 'a' ? 'ancilla' : 'flag qubit') }));
const slotOptions = [0, 1, 2, 3, 4, 5, 6].map(n => ({ value: String(n), label: n === 0 ? 'Before the first gate' : 'After gate ' + n }));
const names = (c: Circuit) => circuits[c].map(([a, b]) => (a === FLAG ? 'f' : 'q' + (a + 1)) + '→' + (b === ANC ? 'a' : 'q' + (b + 1))).join(', ');
const bitsText = (b: number[]) => b.join('');

export const mathLab: MathLab = {
  controls: [
    { key: 'circuit', label: 'Measurement circuit', initial: 'plain', options: circuitOptions },
    { key: 'fault', label: 'Single fault', initial: 'aZ', options: faultOptions },
    { key: 'slot', label: 'When the fault happens', initial: '2', options: slotOptions },
  ],
  run: ({ circuit, fault, slot }) => {
    const c = circuit as Circuit, s = summary(c);
    const head = [
      { label: 'Check measured', value: 'Z on q4 q5 q6 q7 in the Steane code, start state any logical state with all checks +1' },
      { label: 'CNOT gates in order (control→target)', value: names(c) },
    ];
    const tail = [
      { label: 'All single Pauli faults on the ancilla or flag in this circuit', value: s.total + ' tried; ' + s.logical + ' leave a logical error after ideal recovery' },
      { label: 'Precision', value: 'Exact Pauli propagation. Not a probability: one fault is placed by hand.' },
    ];
    if (fault[0] === 'f' && c === 'plain') return [...head, { label: 'Result', value: 'The plain circuit has no flag qubit. Choose the ancilla or the flag circuit.' }, ...tail];
    if (Number(slot) > circuits[c].length) return [...head, { label: 'Result', value: 'This circuit has ' + circuits[c].length + ' gates. Choose a slot from 0 to ' + circuits[c].length + '.' }, ...tail];
    const r = runFault(c, Number(slot), fault[0] as 'a' | 'f', fault[1] as 'X' | 'Y' | 'Z');
    return [
      ...head,
      { label: 'Fault', value: r.fault + (r.slot === 0 ? ', before the first gate' : ', after gate ' + r.slot) },
      { label: 'Error left on data q1 to q7', value: asString(r.xErr, r.zErr) },
      { label: 'Data error weight', value: String(weightOf(r.xErr, r.zErr)) + ' (smallest after removing stabilizers: ' + info.cosetWeight(r) + ')' },
      { label: 'Flag outcome', value: c === 'flag' ? (r.flagRaised ? 'Raised (measured −1)' : 'Not raised (measured +1)') : 'No flag in this circuit' },
      { label: 'Ancilla reading', value: r.ancFlipped ? 'Wrong (flipped)' : 'Correct' },
      { label: 'Syndrome of Z errors (checks 1 2 3)', value: bitsText(r.zSyndrome) },
      { label: 'Recovery rule', value: r.rule },
      { label: 'Recovery applied', value: asString(r.xCorr, r.zCorr) },
      { label: 'Error left after recovery', value: asString(r.residualX, r.residualZ) },
      { label: 'Result', value: r.verdict === 'Corrected' ? 'Corrected: what is left is a product of stabilizers' : r.verdict === 'Logical error' ? 'Logical error: a single fault changed the stored qubit' : 'Detected but not corrected' },
      ...tail,
    ];
  },
};

const choices = ['No', 'Yes'] as const;
export const guess = makeGuess({
  question: 'The plain circuit measures a weight-4 check of a distance-3 code with one ancilla. Can one fault in that circuit cause a logical error?',
  choices, answer: summary('plain').logical > 0 ? 1 : 0,
  why: 'Set the circuit to plain, the fault to a Z error on the ancilla and the slot to after gate 2. The fault spreads to q6 and q7. Recovery then picks the wrong single qubit, and what remains is a logical operator.',
});
export { defaults, runMathLab };
