// The triangular 2D color code on the hexagonal (6.6.6) lattice, distances 3, 5 and 7: [[(3d^2+1)/4, 1, d]].
// Every face carries an X check and a Z check on the same qubits. Qubit numbers are labels only: they run from the top
// of the triangle downward, left to right. The face lists come from a honeycomb lattice cut by three lines; the tests
// check that they commute, have the right counts and distances, are three-colourable and that the honeycomb sublattice
// split satisfies the sign rule used for the S gate. Everything here is exact; no sampling.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Dist = 3 | 5 | 7;
type Data = { faces: number[][]; colors: number[]; sublattice: string };
const data: Record<Dist, Data> = {
  3: {
    faces: [[0, 1, 3, 4], [1, 2, 4, 5], [3, 4, 5, 6]],
    colors: [0, 1, 2], sublattice: '0101010',
  },
  5: {
    faces: [[0, 1, 5, 6], [1, 2, 6, 7, 9, 10], [2, 3, 7, 8], [3, 4, 8, 11], [5, 6, 9, 12], [7, 8, 10, 11, 13, 14], [9, 10, 12, 13, 15, 16], [13, 14, 16, 17], [15, 16, 17, 18]],
    colors: [0, 1, 0, 1, 2, 2, 0, 1, 2], sublattice: '0101010101010101010',
  },
  7: {
    faces: [[0, 1, 7, 8], [1, 2, 8, 9, 13, 14], [2, 3, 9, 10], [3, 4, 10, 11, 15, 16], [4, 5, 11, 12], [5, 6, 12, 17], [7, 8, 13, 18], [9, 10, 14, 15, 19, 20], [11, 12, 16, 17, 21, 22], [13, 14, 18, 19, 23, 24], [15, 16, 20, 21, 25, 26], [19, 20, 24, 25, 27, 28], [21, 22, 26, 29], [23, 24, 27, 30], [25, 26, 28, 29, 31, 32], [27, 28, 30, 31, 33, 34], [31, 32, 34, 35], [33, 34, 35, 36]],
    colors: [0, 1, 0, 1, 0, 1, 2, 2, 2, 0, 0, 1, 1, 2, 2, 0, 1, 2], sublattice: '0101010101010101010101010101010101010',
  },
};
export const dists: Dist[] = [3, 5, 7];
export const colorNames = ['red', 'green', 'blue'];
export const sizeOf = (d: Dist) => (3 * d * d + 1) / 4;

// ---------- Qubit sets as two 31-bit halves, so that 37 qubits fit ----------
type Mask = [number, number];
const pop = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const toMask = (qs: number[]): Mask => { let lo = 0, hi = 0; for (const q of qs) { if (q < 31) lo |= 1 << q; else hi |= 1 << (q - 31); } return [lo, hi]; };
const xor = (a: Mask, b: Mask): Mask => [a[0] ^ b[0], a[1] ^ b[1]];
const and = (a: Mask, b: Mask): Mask => [a[0] & b[0], a[1] & b[1]];
const weight = (a: Mask) => pop(a[0]) + pop(a[1]);
const toBig = (a: Mask) => (BigInt(a[1]) << 31n) | BigInt(a[0]);
const fromBig = (b: bigint): Mask => [Number(b & 0x7fffffffn), Number(b >> 31n)];

/** Row-reduce the faces over GF(2): an independent basis of their span, each element reduced against the earlier ones. */
function reduceBasis(faces: Mask[]): bigint[] {
  const basis: bigint[] = [];
  for (const f of faces) {
    let v = toBig(f);
    for (const b of basis) if ((v ^ b) < v) v ^= b;
    if (v) basis.push(v);
  }
  return basis;
}
/** Is v in the span? (Same reduction; 0 means yes.) */
const inSpan = (basis: bigint[], v: bigint) => { for (const b of basis) if ((v ^ b) < v) v ^= b; return v === 0n; };

/** A nonzero word that commutes with every face and is not in their span: a logical operator. It is found from the
 * nullspace of the face-incidence matrix: one kernel vector per free column of the reduced matrix. */
function someLogical(n: number, faces: Mask[], basis: bigint[]): Mask {
  const rows = faces.map(f => { const big = toBig(f); return Array.from({ length: n }, (_, j) => Number((big >> BigInt(j)) & 1n)); });
  const pivots: number[] = [];
  let r = 0;
  for (let col = 0; col < n && r < rows.length; col++) {
    const p = rows.findIndex((row, i) => i >= r && row[col] === 1);
    if (p < 0) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    for (let i = 0; i < rows.length; i++) if (i !== r && rows[i][col] === 1) rows[i] = rows[i].map((v, j) => v ^ rows[r][j]);
    pivots.push(col); r++;
  }
  for (let free = 0; free < n; free++) {
    if (pivots.includes(free)) continue;
    let v = 1n << BigInt(free);
    pivots.forEach((pc, i) => { if (rows[i][free] === 1) v |= 1n << BigInt(pc); });
    if (!inSpan(basis, v)) return fromBig(v);
  }
  throw new Error('No logical operator found.');
}

/** Run through every word of the span of the faces (Gray code), calling visit(word) once for each. */
function eachSpanWord(basis: Mask[], visit: (w: Mask) => void) {
  let cur: Mask = [0, 0];
  visit(cur);
  const total = 1 << basis.length;
  for (let i = 1; i < total; i++) {
    const k = 31 - Math.clz32(i & -i); // index of the lowest set bit of i
    cur = xor(cur, basis[k]);
    visit(cur);
  }
}

export function build(d: Dist) {
  if (!dists.includes(d)) throw new InputError('Choose a listed distance.');
  const { faces, colors, sublattice } = data[d];
  const n = sizeOf(d);
  const masks = faces.map(toMask);
  const basisBig = reduceBasis(masks), basis = basisBig.map(fromBig);
  const logicalRep = someLogical(n, masks, basisBig);
  // distance: the smallest weight in the coset logicalRep + span (every nontrivial logical word lies in it)
  let minWeight = n + 1;
  eachSpanWord(basis, w => { const x = weight(xor(logicalRep, w)); if (x < minWeight) minWeight = x; });
  const weights = faces.map(f => f.length);
  const perQubit = Array.from({ length: n }, (_, q) => faces.filter(f => f.includes(q)).length);
  const commute = masks.every(a => masks.every(b => (weight(and(a, b)) & 1) === 0));
  const faceAdjacent = (i: number, j: number) => faces[i].some(q => faces[j].includes(q));
  const coloured = faces.every((_, i) => faces.every((_, j) => i === j || !faceAdjacent(i, j) || colors[i] !== colors[j]));
  const sub = [...sublattice].map(Number);
  const subMask = toMask(sub.flatMap((b, q) => (b === 1 ? [q] : [])));
  return { d, n, faces, masks, basis, logicalRep, distance: minWeight, weights, perQubit, commute, coloured, colors, subMask, k: n - 2 * basis.length, spanSize: 2 ** basis.length };
}

export type Gate = 'H' | 'S' | 'SS' | 'T';
export const gates: Gate[] = ['H', 'S', 'SS', 'T'];
const gateName: Record<Gate, string> = {
  H: 'H on every qubit',
  S: 'S on every qubit',
  SS: 'S on one sublattice, S† on the other',
  T: 'T on every qubit',
};
const ratioName = ['identity', 'T', 'S', 'S T (a phase of 3π/4)', 'Z', 'Z T (a phase of 5π/4)', 'S†', 'T†'];

/** Phase-multiples, in units of π/4, of the diagonal gate on each qubit. */
function multiples(g: Gate, n: number, sub: number[]): number[] {
  if (g === 'S') return Array(n).fill(2);
  if (g === 'T') return Array(n).fill(1);
  if (g === 'SS') return sub.map(b => (b === 0 ? 2 : -2));
  throw new Error('Not a diagonal gate.');
}

export function transversal(d: Dist, g: Gate) {
  if (!gates.includes(g)) throw new InputError('Choose a listed gate.');
  const b = build(d), n = b.n;
  if (g === 'H') {
    // H on every qubit turns X^f into Z^f and Z^f into X^f. Each face has both checks on the same qubits, so the set of checks
    // is unchanged. X^v goes to Z^v: if v is a logical word it is a logical Z, so the action is the Hadamard.
    return { b, preserved: true, leak: [0, 0], logical: 'H', detail: 'every X check becomes the Z check on the same qubits, and the other way round' };
  }
  const sub = [...data[d].sublattice].map(Number);
  const mult = multiples(g, n, sub);
  // group the qubits by their phase multiple
  const groups = new Map<number, Mask>();
  mult.forEach((m, q) => groups.set(m, xor(groups.get(m) ?? [0, 0], toMask([q]))));
  const phase = (w: Mask) => { let t = 0; groups.forEach((mk, m) => { t += m * weight(and(w, mk)); }); return ((t % 8) + 8) % 8; };
  // |0_L> = uniform sum over the span, |1_L> = the same shifted by a logical word. U is diagonal, so
  // <j_L|U|j_L> = average of e^(i pi M / 4), and the cross terms vanish.
  const hist = [Array(8).fill(0), Array(8).fill(0)];
  eachSpanWord(b.basis, w => { hist[0][phase(w)]++; hist[1][phase(xor(w, b.logicalRep))]++; });
  const avg = hist.map(h => {
    let re = 0, im = 0;
    h.forEach((cnt, m) => { re += cnt * Math.cos((Math.PI * m) / 4); im += cnt * Math.sin((Math.PI * m) / 4); });
    return { re: re / b.spanSize, im: im / b.spanSize };
  });
  const leak = avg.map(a => Math.max(0, 1 - (a.re * a.re + a.im * a.im)));
  const preserved = leak.every(l => l < 1e-9);
  let logical: string | null = null;
  if (preserved) {
    const m0 = hist[0].findIndex(c => c > 0), m1 = hist[1].findIndex(c => c > 0);
    logical = ratioName[(((m1 - m0) % 8) + 8) % 8];
  }
  return { b, preserved, leak, logical, detail: '' };
}

const fix = (x: number) => (x < 5e-10 ? '0' : x.toFixed(6));

export const mathLab: MathLab = {
  controls: [
    { key: 'd', label: 'Code distance', initial: '5', options: dists.map(v => ({ value: String(v), label: String(v) })) },
    { key: 'gate', label: 'Gate applied to every qubit of one block', initial: 'S', options: gates.map(g => ({ value: g, label: gateName[g] })) },
  ],
  run: ({ d, gate }) => {
    const r = transversal(Number(d) as Dist, gate as Gate), b = r.b;
    const hex = b.weights.filter(w => w === 6).length, sq = b.weights.filter(w => w === 4).length;
    const colorCounts = [0, 1, 2].map(c => b.colors.filter(x => x === c).length);
    const surface = b.d * b.d;
    return [
      { label: 'Code', value: '[[' + b.n + ', ' + b.k + ', ' + b.distance + ']] on ' + b.n + ' data qubits (a rotated surface code of the same distance has ' + surface + ')' },
      { label: 'Faces', value: b.faces.length + ' faces: ' + sq + ' squares of weight 4 and ' + hex + ' hexagons of weight 6. Each carries an X check and a Z check on the same qubits, so ' + 2 * b.faces.length + ' checks.' },
      { label: 'Face colours', value: colorNames.map((c, i) => colorCounts[i] + ' ' + c).join(', ') + '. Faces that share a qubit differ in colour: ' + (b.coloured ? 'yes' : 'no') },
      { label: 'Checks commute, independent, logical qubits', value: (b.commute ? 'All commute' : 'Some anticommute') + '; ' + b.basis.length + ' independent faces; k = ' + b.n + ' − 2 × ' + b.basis.length + ' = ' + b.k },
      { label: 'Smallest logical operator (distance)', value: b.distance + ' qubits, found from the ' + b.spanSize + ' words of the face span (X̄ and Z̄ can use the same qubits)' },
      { label: 'Gate', value: gateName[gate as Gate] },
      { label: 'Probability outside the code space after the gate, from |0_L⟩ and from |1_L⟩', value: gate === 'H' ? '0 and 0 (' + r.detail + ')' : fix(r.leak[0]) + ' and ' + fix(r.leak[1]) },
      { label: 'Does the gate map the code space onto itself?', value: r.preserved ? 'Yes' : 'No: part of the state leaves the code space, so it is not a logical gate' },
      { label: 'Logical action (up to a global phase)', value: r.preserved ? 'Logical ' + r.logical : 'None' },
      { label: 'Precision', value: gate === 'H' ? 'Exact: a check-by-check argument, no numbers.' : 'Overlaps are exact sums over the ' + b.spanSize + ' words, to rounding; "inside the code" uses absolute tolerance 10⁻⁹. Not shown: gates between two blocks, noise, and the other gates in the family.' },
    ];
  },
};

const choices = ['Yes: S works on a color code of any size', 'No: the hexagons (weight 6) break it, and S on one sublattice with S† on the other is needed', 'No: no 2D color code has any transversal gate'] as const;
const first = transversal(5, 'S'), second = transversal(5, 'SS');
export const guess = makeGuess({
  question: 'On the distance-5 color code (19 qubits), apply S to every qubit. Does the block stay in the code space?',
  choices,
  answer: first.preserved ? 0 : second.preserved ? 1 : 2,
  why: 'Run the lab with distance 5 and S. A weight-6 face gives the phase i⁶ = −1 on its X check, so the code space is not kept. Distance 3 has only weight-4 faces and S works there. At distance 5, S on one honeycomb sublattice and S† on the other works.',
});
