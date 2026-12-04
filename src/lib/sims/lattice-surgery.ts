// Lattice surgery on two rotated distance-three surface-code patches, in the stabilizer formalism (Horsman et al. 2012).
// Everything is exact: Pauli measurements on a stabilizer state, with signs tracked. No shots are drawn.
//
// Geometry. Data qubits sit on a grid. A plaquette (i, j) has the corners (i-1, j-1), (i-1, j), (i, j-1), (i, j) that lie
// inside the patch. It is an X check when i + j is even and a Z check when i + j is odd. Weight-four plaquettes are
// kept. Weight-two plaquettes are kept on the top and bottom edges when they are X checks and on the left and right
// edges when they are Z checks. This gives the 3x3 patch of the surface-code lesson. Z chains end on the left and
// right edges, X chains end on the top and bottom edges. Logical Z is a row of Z, logical X a column of X.
//
// X merge (Horsman's "rough merge"): patches side by side with a column of seam qubits in |0>. Measuring the new
// checks measures X_L X_L. Z merge ("smooth merge"): patches one above the other, seam row in |+>, measures Z_L Z_L.
// Split: measure the seam qubits one by one in the basis they started in.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const pop = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };

/** i^k X^x Z^z, X applied after Z. A Hermitian Pauli string has k = (number of Y) for sign +1 and k + 2 for sign -1. */
export type Pauli = { x: number; z: number; k: number };
export const pauli = (x: number, z: number, sign: 1 | -1 = 1): Pauli => ({ x, z, k: (pop(x & z) + (sign < 0 ? 2 : 0)) & 3 });
export const mul = (a: Pauli, b: Pauli): Pauli => ({ x: a.x ^ b.x, z: a.z ^ b.z, k: (a.k + b.k + 2 * pop(a.z & b.x)) & 3 });
export const anticommute = (a: Pauli, b: Pauli) => ((pop(a.x & b.z) + pop(a.z & b.x)) & 1) === 1;
const same = (a: Pauli, b: Pauli) => a.x === b.x && a.z === b.z;
/** Sign of a Hermitian Pauli string. */
export const signOf = (p: Pauli): 1 | -1 => {
  const s = (p.k - pop(p.x & p.z) + 8) & 3;
  if (s === 0) return 1;
  if (s === 2) return -1;
  throw new Error('Not a Hermitian Pauli string.');
};
const bitOf = (p: Pauli, b: number, n: number) => (b < n ? (p.x >> b) & 1 : (p.z >> (b - n)) & 1);

/** Eigenvalue of op on the stabilizer state with these n independent generators: +1, -1, or 0 if it is random. */
export function eigen(gens: Pauli[], op: Pauli, n: number): 1 | -1 | 0 {
  if (gens.some(g => anticommute(g, op))) return 0;
  const basis: { p: Pauli; pivot: number }[] = [];
  for (const g of gens) {
    let q = g;
    for (const b of basis) if (bitOf(q, b.pivot, n)) q = mul(q, b.p);
    let pivot = -1;
    for (let b = 0; b < 2 * n; b++) if (bitOf(q, b, n)) { pivot = b; break; }
    if (pivot >= 0) basis.push({ p: q, pivot });
  }
  let q = op;
  for (const b of basis) if (bitOf(q, b.pivot, n)) q = mul(q, b.p);
  if (q.x !== 0 || q.z !== 0) throw new Error('Expected the operator to lie in the stabilizer group.');
  if (q.k === 0) return 1;
  if (q.k === 2) return -1;
  throw new Error('Inconsistent phase.');
}

/** Measure the Hermitian Pauli op (sign +1) and keep the branch with result `want`. Returns null if that has chance 0.
 * `random` is true when both results had chance 1/2. */
export function measure(gens: Pauli[], op: Pauli, want: 1 | -1, n: number): { gens: Pauli[]; random: boolean } | null {
  const e = eigen(gens, op, n);
  if (e !== 0) return e === want ? { gens: gens.slice(), random: false } : null;
  const i0 = gens.findIndex(g => anticommute(g, op));
  const g0 = gens[i0];
  const next = gens.map((g, i) => (i === i0 ? { ...op, k: (op.k + (want < 0 ? 2 : 0)) & 3 } : anticommute(g, op) ? mul(g, g0) : g));
  return { gens: next, random: true };
}

// ---------- Patch geometry ----------
export type Rect = { r0: number; r1: number; c0: number; c1: number }; // rows r0..r1-1, columns c0..c1-1

/** Checks of a rotated patch on the rectangle, as Pauli operators on a grid with `cols` columns (qubit = row * cols + column). */
export function rectChecks(rect: Rect, cols: number): { x: Pauli[]; z: Pauli[] } {
  const out = { x: [] as Pauli[], z: [] as Pauli[] };
  for (let i = rect.r0; i <= rect.r1; i++) for (let j = rect.c0; j <= rect.c1; j++) {
    const corners = [[i - 1, j - 1], [i - 1, j], [i, j - 1], [i, j]].filter(([a, b]) => a >= rect.r0 && a < rect.r1 && b >= rect.c0 && b < rect.c1);
    const isX = (i + j) % 2 === 0;
    const edgeTB = i === rect.r0 || i === rect.r1, edgeLR = j === rect.c0 || j === rect.c1;
    const keep = corners.length === 4 || (corners.length === 2 && ((edgeTB && isX) || (edgeLR && !isX)));
    if (!keep) continue;
    const m = corners.reduce((t, [a, b]) => t | (1 << (a * cols + b)), 0);
    (isX ? out.x : out.z).push(isX ? pauli(m, 0) : pauli(0, m));
  }
  return out;
}
const rowMask = (r: number, c0: number, c1: number, cols: number) => { let m = 0; for (let j = c0; j < c1; j++) m |= 1 << (r * cols + j); return m; };
const colMask = (c: number, r0: number, r1: number, cols: number) => { let m = 0; for (let i = r0; i < r1; i++) m |= 1 << (i * cols + c); return m; };
const logicalZ = (rect: Rect, cols: number) => pauli(0, rowMask(rect.r0, rect.c0, rect.c1, cols));
const logicalX = (rect: Rect, cols: number) => pauli(colMask(rect.c0, rect.r0, rect.r1, cols), 0);

export type Kind = 'X' | 'Z';
export type Input = '0' | '+';
export const inputs = ['00', '++', '0+', '+0'] as const;

/** Layout of a merge: grid size, the two patches, the seam rectangle, and the seam's starting state. */
export function layout(kind: Kind) {
  const d = 3;
  const horizontal = kind === 'X';
  const rows = horizontal ? d : 2 * d + 1, cols = horizontal ? 2 * d + 1 : d;
  const a: Rect = { r0: 0, r1: d, c0: 0, c1: d };
  const b: Rect = horizontal ? { r0: 0, r1: d, c0: d + 1, c1: cols } : { r0: d + 1, r1: rows, c0: 0, c1: d };
  const seam: Rect = horizontal ? { r0: 0, r1: d, c0: d, c1: d + 1 } : { r0: d, r1: d + 1, c0: 0, c1: d };
  const merged: Rect = { r0: 0, r1: rows, c0: 0, c1: cols };
  return { rows, cols, n: rows * cols, a, b, seam, merged, seamPauli: kind === 'X' ? 'Z' : 'X' };
}

const seamQubits = (s: Rect, cols: number) => { const q: number[] = []; for (let i = s.r0; i < s.r1; i++) for (let j = s.c0; j < s.c1; j++) q.push(i * cols + j); return q; };

export function surgery(kind: Kind, input: string, joint: 1 | -1) {
  if (kind !== 'X' && kind !== 'Z') throw new InputError('Choose a listed merge type.');
  if (!(inputs as readonly string[]).includes(input)) throw new InputError('Choose a listed pair of input states.');
  const L = layout(kind), n = L.n;
  const ca = rectChecks(L.a, L.cols), cb = rectChecks(L.b, L.cols), cm = rectChecks(L.merged, L.cols);
  const patchChecks = [...ca.x, ...ca.z, ...cb.x, ...cb.z];
  const logical = (rect: Rect, s: string) => (s === '0' ? logicalZ(rect, L.cols) : logicalX(rect, L.cols));
  const seamGens = seamQubits(L.seam, L.cols).map(q => (kind === 'X' ? pauli(0, 1 << q) : pauli(1 << q, 0)));
  const start = [...patchChecks, logical(L.a, input[0]), logical(L.b, input[1]), ...seamGens];
  if (start.length !== n) throw new Error('Expected a full set of generators.');

  const opsFor = (g: Pauli[]) => {
    const za = logicalZ(L.a, L.cols), zb = logicalZ(L.b, L.cols), xa = logicalX(L.a, L.cols), xb = logicalX(L.b, L.cols);
    return {
      'X̄_A': xa, 'Z̄_A': za, 'X̄_B': xb, 'Z̄_B': zb, 'X̄_A X̄_B': mul(xa, xb), 'Z̄_A Z̄_B': mul(za, zb),
    } as Record<string, Pauli>;
  };
  const value = (g: Pauli[], op: Pauli) => eigen(g, op, n);

  // New checks: those of the merged patch that are not already checks of A or B.
  const isOld = (p: Pauli) => patchChecks.some(q => same(p, q));
  const newX = cm.x.filter(p => !isOld(p)), newZ = cm.z.filter(p => !isOld(p));
  const measured = kind === 'X' ? newX : newZ; // the seam checks whose product is the joint logical operator
  const other = kind === 'X' ? newZ : newX;
  const product = measured.reduce((t, p) => mul(t, p), pauli(0, 0));
  // The product of the new seam checks is the joint operator on the two columns (or rows) that touch the seam.
  const jointNear = kind === 'X'
    ? pauli(colMask(L.a.c1 - 1, L.a.r0, L.a.r1, L.cols) | colMask(L.b.c0, L.b.r0, L.b.r1, L.cols), 0)
    : pauli(0, rowMask(L.a.r1 - 1, L.a.c0, L.a.c1, L.cols) | rowMask(L.b.r0, L.b.c0, L.b.c1, L.cols));
  const e0 = value(start, product);
  const chance = e0 === 0 ? 0.5 : e0 === joint ? 1 : 0;
  const followed: 1 | -1 = chance === 0 ? (joint === 1 ? -1 : 1) : joint;

  // Choose the individual outcomes of the new seam checks: the first assignment (preferring +1) whose product is the
  // followed joint outcome and which has nonzero chance.
  const m = measured.length;
  let g = start, randomChecks = 0, found = false;
  for (let code = 0; code < 1 << m && !found; code++) {
    const w = Array.from({ length: m }, (_, i) => ((code >> i) & 1 ? -1 : 1) as 1 | -1);
    if (w.reduce<number>((t, v) => t * v, 1) !== followed) continue;
    let cur = start, count = 0, ok = true;
    for (let i = 0; i < m && ok; i++) {
      const r = measure(cur, measured[i], w[i], n);
      if (!r) ok = false; else { if (r.random) count++; cur = r.gens; }
    }
    if (ok) { g = cur; randomChecks = count; found = true; }
  }
  if (!found) throw new Error('No consistent outcomes for the new checks.');
  let otherRandom = 0;
  for (const p of other) { const r = measure(g, p, 1, n); if (!r) throw new Error('Expected a certain +1 from this check.'); if (r.random) otherRandom++; g = r.gens; }
  const merged = g;

  // Split: measure the seam qubits one by one in their starting basis.
  let s = merged, seamRandom = 0;
  for (const q of seamQubits(L.seam, L.cols)) {
    const op = kind === 'X' ? pauli(0, 1 << q) : pauli(1 << q, 0);
    const r = measure(s, op, 1, n) ?? measure(s, op, -1, n)!;
    if (r.random) seamRandom++;
    s = r.gens;
  }
  const ops = opsFor(s);
  const mergedZ = kind === 'X' ? pauli(0, rowMask(0, 0, L.cols, L.cols)) : pauli(colMask(0, 0, L.rows, L.cols), 0);
  const after: Record<string, number> = Object.fromEntries(Object.entries(ops).map(([name, op]) => [name, value(s, op)]));
  const before: Record<string, number> = Object.fromEntries(Object.entries(opsFor(start)).map(([name, op]) => [name, value(start, op)]));
  const during: Record<string, number> = Object.fromEntries(Object.entries(opsFor(merged)).map(([name, op]) => [name, value(merged, op)]));
  const checksBack = patchChecks.filter(p => eigen(s, p, n) === 1).length;
  const productHolds = same(product, jointNear);
  const mergedLogical = value(merged, mergedZ);
  return {
    kind, input, joint, followed, chance, n, seamCount: seamQubits(L.seam, L.cols).length, newMeasured: measured.length, newOther: other.length,
    randomChecks, otherRandom, seamRandom, before, during, after, checksBack, checkCount: patchChecks.length, productHolds, mergedChecks: cm.x.length + cm.z.length,
    mergedLogical, mergedLogicalName: kind === 'X' ? 'Z̄_m (row across both patches and the seam)' : 'X̄_m (column through both patches and the seam)',
    rows: L.rows, cols: L.cols, distance: Math.min(L.rows, L.cols), logicalBefore: 2 * 9 - patchChecks.length,
    logicalMerged: L.n - (cm.x.length + cm.z.length), dataQubits: L.n,
  };
}

const fmt = (v: number) => (v === 0 ? '0 (random)' : v > 0 ? '+1' : '−1');
const inputText: Record<string, string> = { '00': '|0⟩ and |0⟩', '++': '|+⟩ and |+⟩', '0+': '|0⟩ and |+⟩', '+0': '|+⟩ and |0⟩' };

export const mathLab: MathLab = {
  controls: [
    { key: 'kind', label: 'Merge type', initial: 'X', options: [{ value: 'X', label: 'X merge: patches side by side, measures X̄X̄ (seam in |0⟩)' }, { value: 'Z', label: 'Z merge: patches one above the other, measures Z̄Z̄ (seam in |+⟩)' }] },
    { key: 'input', label: 'Logical states of patch A and patch B', initial: '00', options: inputs.map(v => ({ value: v, label: inputText[v] })) },
    { key: 'joint', label: 'Joint outcome to follow', initial: '1', options: [{ value: '1', label: '+1' }, { value: '-1', label: '−1' }] },
  ],
  run: ({ kind, input, joint }) => {
    const r = surgery(kind as Kind, input, joint === '1' ? 1 : -1);
    const jointName = r.kind === 'X' ? 'X̄_A X̄_B' : 'Z̄_A Z̄_B';
    const other = r.kind === 'X' ? 'Z̄_A Z̄_B' : 'X̄_A X̄_B';
    return [
      { label: 'Start', value: 'Two distance-3 patches (9 data qubits, 8 checks each) in ' + inputText[r.input] + ', and ' + r.seamCount + ' seam qubits in ' + (r.kind === 'X' ? '|0⟩' : '|+⟩') + '. Logical qubits stored: ' + r.logicalBefore + '.' },
      { label: 'Merge: new checks (ideal measurements)', value: r.newMeasured + ' new ' + r.kind + '-type checks across the seam, and ' + r.newOther + ' other new checks. The product of the ' + r.newMeasured + ' equals ' + jointName + ': ' + (r.productHolds ? 'yes' : 'no') + '.' },
      { label: 'Merged patch', value: r.dataQubits + ' data qubits, ' + r.mergedChecks + ' checks, ' + r.logicalMerged + ' logical qubit, distance ' + r.distance + ' (the shorter side of a ' + r.rows + ' by ' + r.cols + ' patch)' },
      { label: 'Before the merge: ⟨' + jointName + '⟩', value: fmt(r.before[jointName]) },
      { label: 'Chance of joint outcome ' + (r.joint === 1 ? '+1' : '−1'), value: r.chance === 0.5 ? '1/2' : String(r.chance) + (r.chance === 0 ? ' (impossible for these inputs; the other outcome is followed)' : '') },
      { label: 'Results of the individual new ' + r.kind + ' checks (ideal)', value: r.randomChecks + ' of ' + r.newMeasured + ' had chance 1/2 for each result (the lab picks +1 where free). Only their product is the joint result ' + jointName + ' = ' + (r.followed === 1 ? '+1' : '−1') + '.' },
      { label: 'After the merge: ⟨' + jointName + '⟩, and ' + r.mergedLogicalName, value: fmt(r.during[jointName]) + ' and ' + fmt(r.mergedLogical) },
      { label: 'After the split: ⟨X̄_A⟩, ⟨Z̄_A⟩, ⟨X̄_B⟩, ⟨Z̄_B⟩', value: [r.after['X̄_A'], r.after['Z̄_A'], r.after['X̄_B'], r.after['Z̄_B']].map(fmt).join(', ') },
      { label: 'After the split: ⟨' + jointName + '⟩ and ⟨' + other + '⟩', value: fmt(r.after[jointName]) + ' and ' + fmt(r.after[other]) },
      { label: 'After the split: patch checks back at +1', value: r.checksBack + ' of ' + r.checkCount + ' (seam qubits read out one by one in ' + (r.kind === 'X' ? 'Z' : 'X') + ' by ideal measurements, ' + r.seamRandom + ' of ' + r.seamCount + ' with chance 1/2 for each result)' },
      { label: 'Precision', value: 'Exact: Pauli measurements on a stabilizer state, with signs tracked. No shots, no noise, no tolerance. Where a result has chance 1/2 the lab sets it to +1.' },
    ];
  },
};

const choices = [
  'Two unchanged |0⟩ qubits',
  'An entangled pair: X̄X̄ is fixed by the outcome, Z̄Z̄ stays +1, and each qubit alone is random',
  'One logical qubit is lost for good',
] as const;
const first = surgery('X', '00', 1);
export const guess = makeGuess({
  question: 'Two patches both hold logical |0⟩. Merge them along their facing edges to measure X̄X̄, then split them again. What do the two logical qubits hold?',
  choices,
  answer: first.after['Z̄_A'] !== 0 ? 0 : first.after['Z̄_A Z̄_B'] !== 0 && first.after['X̄_A X̄_B'] !== 0 && first.after['X̄_A'] === 0 ? 1 : 2,
  why: 'Run the lab with the X merge and |0⟩, |0⟩. X̄X̄ is random before the merge, so the merge itself decides it. The split leaves both patches with all their checks, but each one has random X̄ and Z̄. Only the pair values X̄X̄ and Z̄Z̄ are fixed.',
});
