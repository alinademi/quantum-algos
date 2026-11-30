// Pauli twirling of a coherent gate error, on one qubit.
// The ideal gate is "do nothing". The noisy gate applies a small unitary U = cos(t/2) I - i sin(t/2) (n.sigma), an over-rotation by t about n.
// The Pauli twirl averages P . N(P rho P) . P over the four Paulis P (the ideal gate is the identity, so the partner Pauli is P itself;
// for a Clifford gate G the partner is G P G^dagger and the twirled noise is the same, Wallman and Emerson 2016, Dankert et al. 2009).
// Repeating the same noisy gate L times, the coherent channel is U^L . U^(-L); the twirled channel is the L-fold composition of the
// twirled gate, because each gate gets its own independent random Pauli (Wallman and Emerson 2016, Theorem 1).
// Pauli transfer matrix: R_ij = tr(sigma_i N(sigma_j))/2. Process fidelity F = (1 + R_xx + R_yy + R_zz)/4. Average gate infidelity r = (2/3)(1 - F).
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, X, Y, Z, I, matMul, dagger, type Matrix } from '../quantum.ts';

export type Axis = 'x' | 'tilt';
export type Channel = (rho: Matrix) => Matrix;
const S2 = Math.SQRT1_2;

export const axes: { value: Axis; label: string; n: [number, number, number] }[] = [
  { value: 'x', label: 'Over-rotation about X', n: [1, 0, 0] },
  { value: 'tilt', label: 'Over-rotation about an axis halfway between X and Z', n: [S2, 0, S2] },
];
export const angleOptions = ['0.02', '0.05', '0.1', '0.2'] as const; // radians
export const layerOptions = ['1', '2', '5', '10', '20', '50', '100'] as const;

const zero = (): Matrix => [[c(0), c(0)], [c(0), c(0)]];
const combine = (terms: [number, Matrix][]): Matrix =>
  terms.reduce((acc, [k, m]) => acc.map((row, i) => row.map((x, j) => c(x.re + k * m[i][j].re, x.im + k * m[i][j].im))), zero());
const sandwich = (u: Matrix, rho: Matrix) => matMul(matMul(u, rho), dagger(u));
const trace = (m: Matrix) => m[0][0].re + m[1][1].re;
const sigmas = [X, Y, Z];
const clean = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x);

/** U = cos(t/2) I - i sin(t/2) (nx X + ny Y + nz Z). */
export function unitary(n: readonly number[], t: number): Matrix {
  const k = Math.cos(t / 2), s = Math.sin(t / 2);
  return [
    [c(k, -s * n[2]), c(-s * n[1], -s * n[0])],
    [c(s * n[1], -s * n[0]), c(k, s * n[2])],
  ];
}

/** The coherent channel rho -> U rho U^dagger. */
export const coherent = (u: Matrix): Channel => rho => sandwich(u, rho);

/** The Pauli twirl of a channel: (1/4) sum over P of P N(P rho P) P. */
export const twirl = (ch: Channel): Channel => rho =>
  combine([I, X, Y, Z].map(P => [0.25, sandwich(P, ch(sandwich(P, rho)))] as [number, Matrix]));

/** Apply a channel k times. */
export const power = (ch: Channel, k: number): Channel => rho => { let r = rho; for (let i = 0; i < k; i++) r = ch(r); return r; };

/** The 3x3 unital block of the Pauli transfer matrix. */
export function ptm(ch: Channel): number[][] {
  return sigmas.map(si => sigmas.map(sj => clean(trace(matMul(si, ch(sj))) / 2)));
}
export const processFidelity = (r: number[][]) => (1 + r[0][0] + r[1][1] + r[2][2]) / 4;
export const averageInfidelity = (r: number[][]) => (2 / 3) * (1 - processFidelity(r));
export const maxOffDiagonal = (r: number[][]) => Math.max(...r.flatMap((row, i) => row.filter((_, j) => i !== j).map(Math.abs)));
/** Chance that a start state |0> is read as 1. */
export const wrongChance = (ch: Channel) => ch([[c(1), c(0)], [c(0), c(0)]])[1][1].re;

/** The twirled gate is a Pauli channel with chances |tr(P U)/2|^2 for P = I, X, Y, Z. */
export const pauliChances = (u: Matrix): [number, number, number, number] =>
  [I, X, Y, Z].map(P => { const t = matMul(P, u); const re = (t[0][0].re + t[1][1].re) / 2, im = (t[0][0].im + t[1][1].im) / 2; return re * re + im * im; }) as [number, number, number, number];

export function twirling(axis: string, angle: string, layers: string) {
  const ax = axes.find(a => a.value === axis);
  if (!ax || !angleOptions.some(a => a === angle) || !layerOptions.some(l => l === layers))
    throw new InputError('Choose a listed axis, angle and number of gates.');
  const t = Number(angle), L = Number(layers);
  const u = unitary(ax.n, t), gate = coherent(u), tw = twirl(gate);
  const r1c = ptm(gate), r1t = ptm(tw);
  const blockC = power(gate, L), blockT = power(tw, L);
  const rLc = ptm(blockC), rLt = ptm(blockT);
  const fc = processFidelity(r1c), ft = processFidelity(r1t);
  return {
    t, L, chances: pauliChances(u),
    fidelity: [fc, ft] as [number, number],
    infidelity: [averageInfidelity(r1c), averageInfidelity(r1t)] as [number, number],
    offDiagonal: [maxOffDiagonal(r1c), maxOffDiagonal(r1t)] as [number, number],
    // worst case = half the diamond distance from the identity. Unitary rotation: sqrt(1 - F). Pauli channel: 1 - p_I = 1 - F.
    worst: [Math.sqrt(1 - fc), 1 - ft] as [number, number],
    blockInfidelity: [averageInfidelity(rLc), averageInfidelity(rLt)] as [number, number],
    blockWrong: [wrongChance(blockC), wrongChance(blockT)] as [number, number],
  };
}

const f6 = (x: number) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(6);
const f3 = (x: number) => x.toFixed(3);
const pair = (a: number, b: number) => f6(a) + ' and ' + f6(b);

export const mathLab: MathLab = {
  controls: [
    { key: 'axis', label: 'Gate error', initial: 'x', options: axes.map(a => ({ value: a.value, label: a.label })) },
    { key: 'angle', label: 'Over-rotation angle θ (radians)', initial: '0.05', options: angleOptions.map(a => ({ value: a, label: a })) },
    { key: 'layers', label: 'Number of gates L in a row', initial: '20', options: layerOptions.map(l => ({ value: l, label: l })) },
  ],
  run: ({ axis, angle, layers }) => {
    const r = twirling(axis, angle, layers);
    return [
      { label: 'Setting', value: 'The ideal gate does nothing. Each use also rotates the qubit by θ = ' + angle + ' rad about the chosen axis. Twirled means averaged over random Pauli gates around each use.' },
      { label: 'Process fidelity of one gate, before and after twirling', value: pair(...r.fidelity) },
      { label: 'Average gate infidelity of one gate, before and after twirling', value: pair(...r.infidelity) },
      { label: 'Largest off-diagonal Pauli-transfer-matrix entry, before and after', value: pair(...r.offDiagonal) },
      { label: 'Worst-case error of one gate (half the diamond distance), before and after', value: pair(...r.worst) },
      { label: 'Twirled Pauli error chances p_X, p_Y, p_Z', value: r.chances.slice(1).map(f6).join(', ') },
      { label: 'After L gates: average gate infidelity, coherent and twirled', value: pair(...r.blockInfidelity) },
      { label: 'After L gates: infidelity ratio, coherent over twirled', value: f3(r.blockInfidelity[0] / r.blockInfidelity[1]) },
      { label: 'After L gates: chance of reading 1 from start |0⟩, coherent and twirled', value: pair(...r.blockWrong) },
      { label: 'Precision', value: 'Exact expected values, rounded to six decimal places. Twirled numbers are exact averages over all random Pauli choices, not sampled runs.' },
    ];
  },
};

const nominal = [1, 2, 20, 400];
const choices = ['No change, because twirling keeps the average infidelity of one gate', 'About 2 times', 'About 20 times', 'About 400 times'] as const;
const t0 = twirling('x', '0.05', '20');
const ratio = t0.blockInfidelity[0] / t0.blockInfidelity[1];
const nearest = nominal.reduce((best, v, i) => (Math.abs(Math.log(ratio / v)) < Math.abs(Math.log(ratio / nominal[best])) ? i : best), 0);
export const guess = makeGuess({
  question: 'A gate rotates the qubit a little too far, by 0.05 rad about X each time. Twirling turns this into random Pauli flips with the same average gate infidelity for one gate. You apply the gate 20 times in a row. By what factor is the average gate infidelity of the 20-gate block lower after twirling?',
  choices, answer: nearest,
  why: 'Set X axis, angle 0.05 and L = 20. For small total angles, the coherent infidelity grows approximately with L squared and the twirled one with L. The average gate infidelities are equal at L = 1. At L = 20 the coherent angle is 1 rad and the exact infidelity ratio is about 19.',
});

export { defaults, runMathLab };
