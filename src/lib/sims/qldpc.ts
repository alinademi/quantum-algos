// Bivariate bicycle (BB) codes, Bravyi et al. 2024 (Nature 627, 778), Section 4.
// Let x = S_l (x) I_m and y = I_l (x) S_m, with S_j the cyclic shift matrix; x^l = y^m = 1 and xy = yx.
// A and B are sums of three distinct monomials in x and y. The code has n = 2 l m qubits and
//   H_X = [A | B], H_Z = [B^T | A^T]  (each n/2 rows), so H_X H_Z^T = AB + BA = 0 mod 2.
// k = n - rank H_X - rank H_Z, which the paper writes as k = 2 dim(ker A and ker B).
// The lab computes n, k, check weights and column weights exactly. The distance is quoted from Table 1 of the paper (it needs
// an optimization over logical operators; this lab does not recompute it). One syndrome cycle uses n ancilla (check) qubits,
// so a code [[n, k, d]] takes 2n physical qubits (paper, Table 1 caption).
// Comparison: a rotated surface code of distance d uses d^2 data qubits and d^2 - 1 check qubits, 2d^2 - 1 in total, for one logical qubit.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Mono = [number, number]; // x^a y^b
export type BBCode = { id: string; label: string; l: number; m: number; A: Mono[]; B: Mono[]; d: number; dSource: string };

export const codes: BBCode[] = [
  { id: 'bb72', label: '[[72, 12, 6]] bivariate bicycle', l: 6, m: 6, A: [[3, 0], [0, 1], [0, 2]], B: [[0, 3], [1, 0], [2, 0]], d: 6, dSource: 'Bravyi et al. 2024, Table 1' },
  { id: 'bb90', label: '[[90, 8, 10]] bivariate bicycle', l: 15, m: 3, A: [[9, 0], [0, 1], [0, 2]], B: [[0, 0], [2, 0], [7, 0]], d: 10, dSource: 'Bravyi et al. 2024, Table 1' },
  { id: 'bb108', label: '[[108, 8, 10]] bivariate bicycle', l: 9, m: 6, A: [[3, 0], [0, 1], [0, 2]], B: [[0, 3], [1, 0], [2, 0]], d: 10, dSource: 'Bravyi et al. 2024, Table 1' },
  { id: 'gross', label: '[[144, 12, 12]] bivariate bicycle (the gross code)', l: 12, m: 6, A: [[3, 0], [0, 1], [0, 2]], B: [[0, 3], [1, 0], [2, 0]], d: 12, dSource: 'Bravyi et al. 2024, Table 1' },
  { id: 'bb288', label: '[[288, 12, 18]] bivariate bicycle (the two-gross code)', l: 12, m: 12, A: [[3, 0], [0, 2], [0, 7]], B: [[0, 3], [1, 0], [2, 0]], d: 18, dSource: 'Bravyi et al. 2024, Table 1' },
  { id: 'toric', label: '[[72, 2, 6]] toric code on a 6 × 6 torus (A = 1 + x, B = 1 + y)', l: 6, m: 6, A: [[0, 0], [1, 0]], B: [[0, 0], [0, 1]], d: 6, dSource: 'Kitaev 2003 (toric code distance is the shorter side of the torus)' },
];

const toBig = (bits: number[]) => bits.reduce((v, b, i) => v | (BigInt(b) << BigInt(i)), 0n);
const popcount = (v: bigint) => { let k = 0; for (; v; v &= v - 1n) k++; return k; };

/** Matrix of A = sum of x^a y^b as rows of bits: row (i, j) has a 1 at column (i + a mod l, j + b mod m) for each monomial. */
export function polyMatrix(l: number, m: number, poly: Mono[]): number[][] {
  const N = l * m;
  const M = Array.from({ length: N }, () => new Array<number>(N).fill(0));
  for (let i = 0; i < l; i++) for (let j = 0; j < m; j++) for (const [a, b] of poly) M[i * m + j][((i + a) % l) * m + ((j + b) % m)] ^= 1;
  return M;
}
const transpose = (M: number[][]) => M[0].map((_, j) => M.map(r => r[j]));

export function checkMatrices(code: BBCode) {
  const A = polyMatrix(code.l, code.m, code.A), B = polyMatrix(code.l, code.m, code.B);
  const AT = transpose(A), BT = transpose(B);
  const hx = A.map((r, i) => [...r, ...B[i]]);
  const hz = BT.map((r, i) => [...r, ...AT[i]]);
  return { hx, hz };
}

/** Rank over GF(2) of a list of 0/1 rows. */
export function rankGF2(rows: number[][]): number {
  const basis = new Map<number, bigint>(); // leading bit -> row
  let r = 0;
  for (const row of rows) {
    let v = toBig(row);
    while (v) {
      const top = v.toString(2).length - 1;
      const b = basis.get(top);
      if (b === undefined) { basis.set(top, v); r++; break; }
      v ^= b;
    }
  }
  return r;
}

export function analyse(id: string) {
  const code = codes.find(c => c.id === id);
  if (!code) throw new InputError('Choose a listed code.');
  const { hx, hz } = checkMatrices(code);
  const n = 2 * code.l * code.m;
  const rx = rankGF2(hx), rz = rankGF2(hz);
  const k = n - rx - rz;
  // every X check overlaps every Z check on an even number of qubits
  const rowsZ = hz.map(toBig);
  const commute = hx.every(r => { const v = toBig(r); return rowsZ.every(w => popcount(v & w) % 2 === 0); });
  const weights = [...hx, ...hz].map(r => r.reduce((t, b) => t + b, 0));
  const colX = Array.from({ length: n }, (_, j) => hx.reduce((t, r) => t + r[j], 0));
  const colZ = Array.from({ length: n }, (_, j) => hz.reduce((t, r) => t + r[j], 0));
  const total = 2 * n;
  const surfaceOne = 2 * code.d ** 2 - 1;
  return {
    code, n, k, d: code.d, rx, rz, commute,
    minWeight: Math.min(...weights), maxWeight: Math.max(...weights),
    colDegree: Math.max(...colX.map((v, j) => v + colZ[j])), colDegreeMin: Math.min(...colX.map((v, j) => v + colZ[j])),
    total, perLogical: total / k, rate: k / n, netRate: k / total,
    surfaceOne, surfaceAll: k * surfaceOne, ratio: (k * surfaceOne) / total,
  };
}

const f = (x: number) => String(Number(x.toFixed(2)));
export const mathLab: MathLab = {
  controls: [{ key: 'code', label: 'Code', initial: 'gross', options: codes.map(c => ({ value: c.id, label: c.label })) }],
  run: ({ code }) => {
    const r = analyse(code);
    return [
      { label: 'Qubits n = 2 l m, with l = ' + r.code.l + ' and m = ' + r.code.m, value: String(r.n) },
      { label: 'Logical qubits k = n − rank H_X − rank H_Z', value: String(r.k) + ' (ranks ' + r.rx + ' and ' + r.rz + ')' },
      { label: 'All X checks commute with all Z checks', value: r.commute ? 'yes' : 'no' },
      { label: 'Check weight (smallest and largest)', value: r.minWeight + ' and ' + r.maxWeight },
      { label: 'Number of checks each qubit is in', value: r.colDegreeMin === r.colDegree ? String(r.colDegree) : r.colDegreeMin + ' to ' + r.colDegree },
      { label: 'Distance d (published; not recomputed here)', value: r.d + ' (' + r.code.dSource + ')' },
      { label: 'Physical qubits with one check qubit per check, 2n', value: String(r.total) },
      { label: 'Physical qubits per logical qubit', value: f(r.perLogical) },
      { label: 'Rotated surface code of the same distance, one patch per logical qubit: 2d² − 1 each, total', value: r.surfaceOne + ' each, ' + r.surfaceAll + ' in total' },
      { label: 'Surface code qubits divided by this code\'s qubits, at equal distance', value: f(r.ratio) },
      { label: 'Precision', value: 'Exact arithmetic over the two-element field. Equal distance is not equal logical error rate. These are memory qubits only, with no logical gates.' },
    ];
  },
};

const choices = ['About 287 qubits (one distance-12 surface code patch)', 'About 288 qubits (data and check qubits for all 12)', 'About 3444 qubits (12 surface code patches)', 'About 144 qubits (data qubits only)'] as const;
const start = analyse('gross');
const answerIndex = start.total === 288 ? 1 : start.total === 3444 ? 2 : start.total === 287 ? 0 : 3;
export const guess = makeGuess({
  question: 'The [[144, 12, 12]] bivariate bicycle code keeps 12 logical qubits at distance 12. How many physical qubits does one syndrome cycle use, data and check qubits together?',
  choices, answer: answerIndex,
  why: 'Choose "the gross code" in the lab. It has 144 data qubits and one check qubit per check, 144 of them, so 288 in all, or 24 per logical qubit. Twelve separate distance-12 surface code patches would take 12 × 287 = 3444.',
});

export { defaults, runMathLab } from './math-lab.ts';
