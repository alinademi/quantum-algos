// Same one-qubit gate on every qubit of one code block, tested on the exact code space.
// State vectors use q0 as the most significant bit. Leakage and logical matrices come from overlaps
// with the two logical basis states, so each number is exact up to floating-point rounding.
import { makeGuess } from '../guess.ts';
import { abs2, add, c, conj, dagger, apply1, inner, matMul, mul, H, I, S, T, X, Y, Z, type C, type Matrix, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';
import { codeBasis, generators as five, logicalX as fiveX, n5 } from './five-qubit-code.ts';
import { generators as steaneGens, logicalX as steaneX, n7 } from './steane-code.ts';
import { checkStrings } from './css-codes.ts';

const tolerance = 1e-9;

export type CodeId = 'five' | 'steane' | 'rm15';
export type GateId = 'X' | 'Z' | 'H' | 'S' | 'Sdg' | 'F' | 'Fdg' | 'T' | 'Tdg';
export const codeIds: CodeId[] = ['five', 'steane', 'rm15'];
export const gateIds: GateId[] = ['X', 'Z', 'H', 'S', 'Sdg', 'F', 'Fdg', 'T', 'Tdg'];

const rm = checkStrings('rm15');
export const codeInfo: Record<CodeId, { label: string; n: number; gens: readonly string[]; logicalX: string }> = {
  five: { label: 'Five-qubit code [[5,1,3]]', n: n5, gens: five, logicalX: fiveX },
  steane: { label: 'Steane code [[7,1,3]]', n: n7, gens: steaneGens, logicalX: steaneX },
  rm15: { label: 'Reed-Muller code [[15,1,3]]', n: 15, gens: [...rm.zChecks, ...rm.xChecks], logicalX: 'X'.repeat(15) },
};
// F = S H: apply H first, then S. It permutes X, Y, Z in a 3-cycle (order three, up to a phase).
export const gateMatrix: Record<GateId, Matrix> = { X, Z, H, S, Sdg: dagger(S), F: matMul(S, H), Fdg: dagger(matMul(S, H)), T, Tdg: dagger(T) };
export const gateLabel: Record<GateId, string> = { X: 'X', Z: 'Z', H: 'H (Hadamard)', S: 'S (phase, i)', Sdg: 'S† (inverse phase)', F: 'SH (H first, then S)', Fdg: '(SH)† (S† first, then H)', T: 'T (phase, e^(iπ/4))', Tdg: 'T† (inverse T)' };
const shortName: Record<GateId, string> = { X: 'X', Z: 'Z', H: 'H', S: 'S', Sdg: 'S†', F: 'SH', Fdg: '(SH)†', T: 'T', Tdg: 'T†' };

const named: [string, Matrix][] = [['I', I], ['X', X], ['Y', Y], ['Z', Z], ['H', H], ['S', S], ['S†', dagger(S)], ['SH', matMul(S, H)], ['(SH)†', dagger(matMul(S, H))], ['S†H', matMul(dagger(S), H)], ['HS', matMul(H, S)], ['T', T], ['T†', dagger(T)]];
/** Name of a 2x2 unitary up to a global phase, from |tr(V† M)|/2 = 1, or null. */
export function nameUpToPhase(m: Matrix): string | null {
  for (const [name, v] of named) {
    let tr = c(0);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) tr = add(tr, mul(conj(v[i][j]), m[i][j]));
    if (Math.abs(Math.sqrt(abs2(tr)) / 2 - 1) < tolerance) return name;
  }
  return null;
}

const basisCache = new Map<CodeId, [State, State]>();
function basisOf(id: CodeId): [State, State] {
  let b = basisCache.get(id);
  if (!b) { b = codeBasis(codeInfo[id].gens, codeInfo[id].logicalX); basisCache.set(id, b); }
  return b;
}

type Result = { codeId: CodeId; gateId: GateId; m: Matrix; leakage: number[]; preserved: boolean; logical: string | null };
function compute(codeId: CodeId, gateId: GateId): Result {
  const { n } = codeInfo[codeId], u = gateMatrix[gateId], [zero, one] = basisOf(codeId);
  const images = [zero, one].map(v => { let s = v; for (let q = 0; q < n; q++) s = apply1(s, u, q, n); return s; });
  // m[i][j] = <i_L| U^(x n) |j_L>
  const m: Matrix = [0, 1].map(i => [0, 1].map(j => inner(basisOf(codeId)[i], images[j])));
  const leakage = images.map((_, j) => Math.max(0, 1 - abs2(m[0][j]) - abs2(m[1][j])));
  const preserved = leakage.every(l => l < tolerance);
  return { codeId, gateId, m, leakage, preserved, logical: preserved ? nameUpToPhase(m) : null };
}
/** Live calculation on the full state vectors. The Reed-Muller code has 2^15 amplitudes and takes about a second, so the page uses the table below. The tests compare the two. */
export function transversalLive(codeId: CodeId, gateId: GateId): Result {
  if (!codeIds.includes(codeId) || !gateIds.includes(gateId)) throw new InputError('Choose a listed code and gate.');
  return compute(codeId, gateId);
}

// Results of transversalLive for every code and gate, rounded to 12 decimals. m[i][j] = [re, im] of <i_L| U^(x n) |j_L>.
// Regenerate with the tests if a gate or code definition changes: the test "precomputed table equals the live calculation" fails otherwise.
type Row = { m: [number, number][][]; leakage: number[]; preserved: boolean; logical: string | null };
export const precomputed: Record<string, Row> = {
  'five:X': { m: [[[0,0],[1,0]],[[1,0],[0,0]]], leakage: [0,0], preserved: true, logical: "X" },
  'five:Z': { m: [[[1,0],[0,0]],[[0,0],[-1,0]]], leakage: [0,0], preserved: true, logical: "Z" },
  'five:H': { m: [[[0.176776695297,0],[0.176776695297,0]],[[0.176776695297,0],[-0.176776695297,0]]], leakage: [0.9375,0.9375], preserved: false, logical: null },
  'five:S': { m: [[[-0.25,0],[0,0]],[[0,0],[0,-0.25]]], leakage: [0.9375,0.9375], preserved: false, logical: null },
  'five:Sdg': { m: [[[-0.25,0],[0,0]],[[0,0],[0,0.25]]], leakage: [0.9375,0.9375], preserved: false, logical: null },
  'five:F': { m: [[[-0.707106781187,0],[-0.707106781187,0]],[[0,-0.707106781187],[0,0.707106781187]]], leakage: [0,0], preserved: true, logical: "SH" },
  'five:Fdg': { m: [[[-0.707106781187,0],[0,0.707106781187]],[[-0.707106781187,0],[0,-0.707106781187]]], leakage: [0,0], preserved: true, logical: "(SH)†" },
  'five:T': { m: [[[-0.25,0.625],[0,0]],[[0,0],[-0.265165042945,0.618718433538]]], leakage: [0.546875,0.546875], preserved: false, logical: null },
  'five:Tdg': { m: [[[-0.25,-0.625],[0,0]],[[0,0],[-0.265165042945,-0.618718433538]]], leakage: [0.546875,0.546875], preserved: false, logical: null },
  'steane:X': { m: [[[0,0],[1,0]],[[1,0],[0,0]]], leakage: [0,0], preserved: true, logical: "X" },
  'steane:Z': { m: [[[1,0],[0,0]],[[0,0],[-1,0]]], leakage: [0,0], preserved: true, logical: "Z" },
  'steane:H': { m: [[[0.707106781187,0],[0.707106781187,0]],[[0.707106781187,0],[-0.707106781187,0]]], leakage: [0,0], preserved: true, logical: "H" },
  'steane:S': { m: [[[1,0],[0,0]],[[0,0],[0,-1]]], leakage: [0,0], preserved: true, logical: "S†" },
  'steane:Sdg': { m: [[[1,0],[0,0]],[[0,0],[0,1]]], leakage: [0,0], preserved: true, logical: "S" },
  'steane:F': { m: [[[0.707106781187,0],[0.707106781187,0]],[[0,-0.707106781187],[0,0.707106781187]]], leakage: [0,0], preserved: true, logical: "S†H" },
  'steane:Fdg': { m: [[[0.707106781187,0],[0,0.707106781187]],[[0.707106781187,0],[0,-0.707106781187]]], leakage: [0,0], preserved: true, logical: "HS" },
  'steane:T': { m: [[[-0.75,0],[0,0]],[[0,0],[-0.53033008589,0.53033008589]]], leakage: [0.4375,0.4375], preserved: false, logical: null },
  'steane:Tdg': { m: [[[-0.75,0],[0,0]],[[0,0],[-0.53033008589,-0.53033008589]]], leakage: [0.4375,0.4375], preserved: false, logical: null },
  'rm15:X': { m: [[[0,0],[1,0]],[[1,0],[0,0]]], leakage: [0,0], preserved: true, logical: "X" },
  'rm15:Z': { m: [[[1,0],[0,0]],[[0,0],[-1,0]]], leakage: [0,0], preserved: true, logical: "Z" },
  'rm15:H': { m: [[[0.088388347648,0],[0.088388347648,0]],[[0.088388347648,0],[-0.088388347648,0]]], leakage: [0.984375,0.984375], preserved: false, logical: null },
  'rm15:S': { m: [[[1,0],[0,0]],[[0,0],[0,-1]]], leakage: [0,0], preserved: true, logical: "S†" },
  'rm15:Sdg': { m: [[[1,0],[0,0]],[[0,0],[0,1]]], leakage: [0,0], preserved: true, logical: "S" },
  'rm15:F': { m: [[[0.088388347648,0],[0.088388347648,0]],[[0,-0.088388347648],[0,0.088388347648]]], leakage: [0.984375,0.984375], preserved: false, logical: null },
  'rm15:Fdg': { m: [[[0.088388347648,0],[0,0.088388347648]],[[0.088388347648,0],[0,-0.088388347648]]], leakage: [0.984375,0.984375], preserved: false, logical: null },
  'rm15:T': { m: [[[1,0],[0,0]],[[0,0],[0.707106781187,-0.707106781187]]], leakage: [0,0], preserved: true, logical: "T†" },
  'rm15:Tdg': { m: [[[1,0],[0,0]],[[0,0],[0.707106781187,0.707106781187]]], leakage: [0,0], preserved: true, logical: "T" },
};

/** U on every qubit of the block: does it map the code space to itself, and what does it do there? */
export function transversal(codeId: CodeId, gateId: GateId): Result {
  if (!codeIds.includes(codeId) || !gateIds.includes(gateId)) throw new InputError('Choose a listed code and gate.');
  const row = precomputed[codeId + ':' + gateId];
  return { codeId, gateId, m: row.m.map(r => r.map(([re, im]) => c(re, im))), leakage: row.leakage, preserved: row.preserved, logical: row.logical };
}

const num = (z: C) => {
  const f = (x: number) => (Math.abs(x) < 5e-5 ? '0' : x.toFixed(4).replace(/0+$/, '').replace(/\.$/, '')).replace('-', '−');
  if (Math.abs(z.im) < 5e-5) return f(z.re);
  if (Math.abs(z.re) < 5e-5) return f(z.im) + 'i';
  return f(z.re) + (z.im < 0 ? '−' : '+') + f(Math.abs(z.im)) + 'i';
};
/** Matrix with its global phase fixed so the largest-magnitude first-column entry is real and positive. */
function matrixText(m: Matrix) {
  const lead = abs2(m[0][0]) >= abs2(m[1][0]) ? m[0][0] : m[1][0], mag = Math.sqrt(abs2(lead));
  const phase = c(lead.re / mag, -lead.im / mag);
  const q = m.map(row => row.map(z => mul(z, phase)));
  return '[[' + num(q[0][0]) + ', ' + num(q[0][1]) + '], [' + num(q[1][0]) + ', ' + num(q[1][1]) + ']]';
}
const fix = (x: number) => (x < 5e-7 ? '0' : x.toFixed(6));

export const mathLab: MathLab = {
  controls: [
    { key: 'code', label: 'Code', initial: 'steane', options: codeIds.map(id => ({ value: id, label: codeInfo[id].label })) },
    { key: 'gate', label: 'Gate applied to every qubit of one block', initial: 'T', options: gateIds.map(id => ({ value: id, label: gateLabel[id] })) },
  ],
  run: ({ code, gate }) => {
    const r = transversal(code as CodeId, gate as GateId), info = codeInfo[r.codeId];
    const all = gateIds.map(g => transversal(r.codeId, g));
    const ok = all.filter(x => x.preserved).map(x => shortName[x.gateId] + ' → logical ' + x.logical);
    const no = all.filter(x => !x.preserved).map(x => shortName[x.gateId]);
    return [
      { label: 'Code', value: info.label + ', ' + info.n + ' physical qubits, one block' },
      { label: 'Gate on each qubit', value: gateLabel[r.gateId] + ' applied to all ' + info.n + ' qubits' },
      { label: 'Probability outside the code space after the gate, from |0_L⟩ and from |1_L⟩', value: fix(r.leakage[0]) + ' and ' + fix(r.leakage[1]) },
      { label: 'Does the gate map the code space onto itself?', value: r.preserved ? 'Yes' : 'No: part of the state leaves the code space, so it is not a logical gate' },
      { label: 'Logical action (up to a global phase)', value: r.preserved ? (r.logical ? r.logical + ' (matrix in the |0_L⟩, |1_L⟩ basis: ' + matrixText(r.m) + ')' : 'A logical unitary: ' + matrixText(r.m)) : 'None' },
      { label: 'Same gate on every qubit: gates that work on this code', value: ok.length ? ok.join('; ') : 'none' },
      { label: 'Same gate on every qubit: gates that leave the code space', value: no.length ? no.join(', ') : 'none' },
      { label: 'Precision', value: 'Overlaps are exact up to rounding; "inside the code" uses absolute tolerance 10⁻⁹. In a product such as SH the right-hand gate acts first. Not shown: gates that differ from qubit to qubit, or act on two blocks.' },
    ];
  },
};

const choices = ['A logical T gate', 'A logical T† gate', 'The state leaves the code space'] as const;
const first = transversal('steane', 'T');
export const guess = makeGuess({
  question: 'Apply the T gate to each of the 7 qubits of one Steane-code block. What does the block do?',
  choices,
  answer: !first.preserved ? 2 : first.logical === 'T' ? 0 : 1,
  why: 'Run the lab with Steane and T. About ' + Math.round(first.leakage[0] * 100) + ' percent of the probability leaves the code space. The Steane code does H, S, X and Z this way, but not T.',
});
