import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, add, mul as cmul, kron, matMul, I, X, Y, Z, apply1, inner, norm2, normalize, scale, type Matrix, type State } from '../quantum.ts';
import { pauli, mul, anticommute, signOf, rectChecks, layout, surgery, mathLab, guess, inputs, type Pauli, type Kind } from './lattice-surgery.ts';
import { runMathLab, defaults, InputError } from './math-lab.ts';

const pop = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

// ---------- Pauli algebra against explicit matrices ----------
// Qubit j is bit j of the basis index, so qubit n-1 is the leftmost tensor factor.
const letterOf = (p: Pauli, j: number) => { const x = (p.x >> j) & 1, z = (p.z >> j) & 1; return x ? (z ? 'Y' : 'X') : z ? 'Z' : 'I'; };
const letterMatrix: Record<string, Matrix> = { I, X, Y, Z };
function matrixOf(p: Pauli, n: number): Matrix {
  let m: Matrix = [[c(1)]];
  for (let j = n - 1; j >= 0; j--) m = kron(m, letterMatrix[letterOf(p, j)]);
  const s = signOf(p);
  return m.map(row => row.map(z => c(z.re * s, z.im * s)));
}
const close = (a: Matrix, b: Matrix) => a.forEach((row, i) => row.forEach((z, j) => { near(z.re, b[i][j].re); near(z.im, b[i][j].im); }));

test('Pauli product, sign and commutation agree with explicit 3-qubit matrices', () => {
  const n = 3, all: Pauli[] = [];
  for (let x = 0; x < 8; x++) for (let z = 0; z < 8; z++) for (const s of [1, -1] as const) all.push(pauli(x, z, s));
  for (const a of all.filter((_, i) => i % 3 === 0)) for (const b of all) {
    const ma = matrixOf(a, n), mb = matrixOf(b, n), ab = matMul(ma, mb), ba = matMul(mb, ma);
    const commute = ab.every((row, i) => row.every((z, j) => Math.abs(z.re - ba[i][j].re) < 1e-9 && Math.abs(z.im - ba[i][j].im) < 1e-9));
    assert.equal(anticommute(a, b), !commute);
    if (commute) close(matrixOf(mul(a, b), n), ab); // the product of commuting Hermitian strings is Hermitian
  }
});

// ---------- Geometry against the surface-code lesson and by brute force ----------
const qubitsOf = (m: number) => { const q: number[] = []; for (let b = 0; m >> b; b++) if ((m >> b) & 1) q.push(b); return q; };
const asLists = (ps: Pauli[], f: 'x' | 'z') => ps.map(p => qubitsOf(p[f]).join(',')).sort();

test('the 3 by 3 patch equals the surface-code lesson patch', () => {
  const { x, z } = rectChecks({ r0: 0, r1: 3, c0: 0, c1: 3 }, 3);
  assert.deepEqual(asLists(x, 'x'), [[0, 1, 3, 4], [4, 5, 7, 8], [1, 2], [6, 7]].map(l => l.join(',')).sort());
  assert.deepEqual(asLists(z, 'z'), [[1, 2, 4, 5], [3, 4, 6, 7], [0, 3], [5, 8]].map(l => l.join(',')).sort());
});

// Independent rank over GF(2) of the symplectic vectors (x, z) of a list.
function rank(ps: Pauli[], n: number) {
  const basis: bigint[] = [];
  for (const p of ps) {
    let v = (BigInt(p.x) << BigInt(n)) | BigInt(p.z);
    for (const b of basis) if ((v ^ b) < v) v ^= b;
    if (v) basis.push(v);
  }
  return basis.length;
}
function minLogicalWeight(n: number, checks: Pauli[], kind: 'x' | 'z') {
  // x-type operator v (letters X) commutes with the checks when every Z-check overlaps it evenly; it is a stabilizer if it lies in the span of the X checks.
  const opposite = checks.filter(p => (kind === 'x' ? p.z !== 0 : p.x !== 0)).map(p => (kind === 'x' ? p.z : p.x));
  const same = checks.filter(p => (kind === 'x' ? p.x !== 0 : p.z !== 0)).map(p => (kind === 'x' ? p.x : p.z));
  const span = new Set<number>([0]);
  for (const g of same) for (const w of [...span]) span.add(w ^ g);
  let best = n + 1;
  for (let v = 1; v < 1 << n; v++) {
    const w = pop(v);
    if (w >= best || span.has(v)) continue;
    if (opposite.every(o => pop(o & v) % 2 === 0)) best = w;
  }
  return best;
}

test('merged patches: commuting, independent, one logical qubit, distance equals the shorter side', () => {
  for (const kind of ['X', 'Z'] as Kind[]) {
    const L = layout(kind), n = L.n;
    const merged = rectChecks(L.merged, L.cols), all = [...merged.x, ...merged.z];
    for (const a of all) for (const b of all) assert.equal(anticommute(a, b), false);
    assert.equal(all.length, n - 1);
    assert.equal(rank(all, n), n - 1);
    assert.equal(minLogicalWeight(n, all, 'x'), kind === 'X' ? 3 : 7);
    assert.equal(minLogicalWeight(n, all, 'z'), kind === 'X' ? 7 : 3);
    assert.equal(Math.min(minLogicalWeight(n, all, 'x'), minLogicalWeight(n, all, 'z')), 3);
    // the two patches are copies of the 3 by 3 patch: 8 checks each, and together with the merged patch's checks they overlap in 12
    const ca = rectChecks(L.a, L.cols), cb = rectChecks(L.b, L.cols);
    assert.equal(ca.x.length + ca.z.length, 8); assert.equal(cb.x.length + cb.z.length, 8);
    const key = (p: Pauli) => p.x + ':' + p.z;
    const inMerged = new Set(all.map(key));
    const old = [...ca.x, ...ca.z, ...cb.x, ...cb.z];
    // 16 old checks: 14 stay in the merged patch, the 2 weight-two Z (or X) boundary checks at the seam are replaced by weight-four ones
    assert.equal(old.filter(p => inMerged.has(key(p))).length, 14);
  }
  // distances: X-type logical operators of the 3 by 7 patch have weight 3 (a column), Z-type weight 7 (a row)
  const L = layout('X'), m = rectChecks(L.merged, L.cols), all = [...m.x, ...m.z];
  assert.equal(minLogicalWeight(L.n, all, 'x'), 3);
  assert.equal(minLogicalWeight(L.n, all, 'z'), 7);
});

// ---------- Exact state-vector check at 21 qubits ----------
// Every operator here is a product of X and Z letters, so all amplitudes stay real. States are stored sparsely
// (basis index -> amplitude, qubit j is bit j): they have at most a few thousand nonzero amplitudes, so this runs in milliseconds.
type SV = Map<number, number>;
const maskOf = (letters: string[], l: string) => letters.reduce((m, x, j) => (x === l ? m | (1 << j) : m), 0);
/** Apply a string of X and Z letters directly: Z gives (-1)^(b.z), X flips the bits. No shared algebra. */
function applyLetters(sv: SV, letters: string[]): SV {
  const flip = maskOf(letters, 'X'), zmask = maskOf(letters, 'Z'), out: SV = new Map();
  for (const [b, a] of sv) out.set(b ^ flip, pop(b & zmask) % 2 ? -a : a);
  return out;
}
function project(sv: SV, letters: string[], s: 1 | -1): SV {
  const t = applyLetters(sv, letters), out: SV = new Map();
  for (const [b, a] of sv) out.set(b, (out.get(b) ?? 0) + a / 2);
  for (const [b, a] of t) out.set(b, (out.get(b) ?? 0) + (s * a) / 2);
  for (const [b, a] of [...out]) if (Math.abs(a) < 1e-12) out.delete(b);
  return out;
}
const normSq = (sv: SV) => { let t = 0; for (const a of sv.values()) t += a * a; return t; };
function expectation(sv: SV, letters: string[]) {
  const t = applyLetters(sv, letters); let num = 0;
  for (const [b, a] of sv) num += a * (t.get(b) ?? 0);
  return num / normSq(sv);
}
const lettersFromQubits = (n: number, qs: number[], l: string) => Array.from({ length: n }, (_, j) => (qs.includes(j) ? l : 'I'));

// Independent plaquette rule, written with explicit coordinates.
function checksByRule(rect: { r0: number; r1: number; c0: number; c1: number }, cols: number, n: number) {
  const xs: string[][] = [], zs: string[][] = [];
  for (let i = rect.r0; i <= rect.r1; i++) for (let j = rect.c0; j <= rect.c1; j++) {
    const qs: number[] = [];
    for (const [a, b] of [[i - 1, j - 1], [i - 1, j], [i, j - 1], [i, j]]) if (a >= rect.r0 && a < rect.r1 && b >= rect.c0 && b < rect.c1) qs.push(a * cols + b);
    const typeX = (i + j) % 2 === 0;
    const onTopOrBottom = i === rect.r0 || i === rect.r1, onSide = j === rect.c0 || j === rect.c1;
    if (qs.length === 4 || (qs.length === 2 && ((typeX && onTopOrBottom) || (!typeX && onSide)))) (typeX ? xs : zs).push(lettersFromQubits(n, qs, typeX ? 'X' : 'Z'));
  }
  return { xs, zs };
}

const span = (gens: number[]) => { let s = [0]; for (const g of gens) s = [...s, ...s.map(v => v ^ g)]; return s; };
function viaStateVector(kind: Kind, input: string, joint: 1 | -1) {
  const L = layout(kind), n = L.n;
  const qs = (r: { r0: number; r1: number; c0: number; c1: number }) => { const out: number[] = []; for (let i = r.r0; i < r.r1; i++) for (let j = r.c0; j < r.c1; j++) out.push(i * L.cols + j); return out; };
  const A = qs(L.a), B = qs(L.b), S = qs(L.seam);
  const ca = checksByRule(L.a, L.cols, n), cb = checksByRule(L.b, L.cols, n), cm = checksByRule(L.merged, L.cols, n);
  const old = [...ca.xs, ...ca.zs, ...cb.xs, ...cb.zs];
  const logicalZ = (r: typeof L.a) => lettersFromQubits(n, Array.from({ length: r.c1 - r.c0 }, (_, k) => r.r0 * L.cols + r.c0 + k), 'Z');
  const logicalX = (r: typeof L.a) => lettersFromQubits(n, Array.from({ length: r.r1 - r.r0 }, (_, k) => (r.r0 + k) * L.cols + r.c0), 'X');
  // Build the code state directly. |0bar> is the sum over the span of the X checks; |+bar> adds the logical X to that span.
  // The seam is |0> (one term) or |+> (sum over all seam bit strings).
  const patch = (r: typeof L.a, c: { xs: string[][] }, k: string) => span([...c.xs.map(g => maskOf(g, 'X')), ...(k === '+' ? [maskOf(logicalX(r), 'X')] : [])]);
  const pa = patch(L.a, ca, input[0]), pb = patch(L.b, cb, input[1]);
  const ps = kind === 'X' ? [0] : span(S.map(q => 1 << q));
  let sv: SV = new Map();
  const amp = 1 / Math.sqrt(pa.length * pb.length * ps.length);
  for (const a of pa) for (const b of pb) for (const s of ps) sv.set(a | b | s, amp);
  assert.ok(A.length === 9 && B.length === 9 && S.length === 3);
  // The built state must sit in the code space of both patches with the stated logical value.
  for (const g of old) near(expectation(sv, g), 1, 1e-12);
  near(expectation(sv, input[0] === '0' ? logicalZ(L.a) : logicalX(L.a)), 1, 1e-12);
  near(expectation(sv, input[1] === '0' ? logicalZ(L.b) : logicalX(L.b)), 1, 1e-12);

  const ops = (v: SV) => ({
    'X̄_A': expectation(v, logicalX(L.a)), 'Z̄_A': expectation(v, logicalZ(L.a)), 'X̄_B': expectation(v, logicalX(L.b)), 'Z̄_B': expectation(v, logicalZ(L.b)),
    'X̄_A X̄_B': expectation(v, logicalX(L.a).map((l, j) => (l === 'I' ? logicalX(L.b)[j] : l))), 'Z̄_A Z̄_B': expectation(v, logicalZ(L.a).map((l, j) => (l === 'I' ? logicalZ(L.b)[j] : l))),
  });
  const before = ops(sv);
  const key = (g: string[]) => g.join('');
  const oldKeys = new Set(old.map(key));
  const newChecks = (kind === 'X' ? cm.xs : cm.zs).filter(g => !oldKeys.has(key(g)));
  const others = (kind === 'X' ? cm.zs : cm.xs).filter(g => !oldKeys.has(key(g)));
  // chance of the joint outcome: project the product of the new checks
  const productLetters = Array.from({ length: n }, (_, j) => (newChecks.reduce((t, g) => t + (g[j] === 'I' ? 0 : 1), 0) % 2 ? (kind === 'X' ? 'X' : 'Z') : 'I'));
  const chance = normSq(project(sv, productLetters, joint));
  const followed: 1 | -1 = chance < 1e-9 ? (joint === 1 ? -1 : 1) : joint;
  // pick the same assignment as the lab states: first code (bit i set means -1) with product = followed and nonzero chance
  const m = newChecks.length;
  let merged: SV | null = null;
  for (let code = 0; code < 1 << m && !merged; code++) {
    const w = Array.from({ length: m }, (_, i) => ((code >> i) & 1 ? -1 : 1) as 1 | -1);
    if (w.reduce<number>((t, v) => t * v, 1) !== followed) continue;
    let cur = sv, ok = true;
    for (let i = 0; i < m && ok; i++) { const nx = project(cur, newChecks[i], w[i]); if (normSq(nx) < 1e-9 * normSq(cur)) ok = false; else cur = normalizeSV(nx); }
    if (ok) merged = cur;
  }
  assert.ok(merged, 'no consistent outcome vector found');
  for (const g of others) { const nx = project(merged!, g, 1); assert.ok(normSq(nx) > 0.999 * normSq(merged!), 'other new check must be certain +1'); merged = normalizeSV(nx); }
  const during = ops(merged!);
  const mergedLogicalLetters = kind === 'X' ? lettersFromQubits(n, Array.from({ length: L.cols }, (_, j) => j), 'Z') : lettersFromQubits(n, Array.from({ length: L.rows }, (_, i) => i * L.cols), 'X');
  const mergedLogical = expectation(merged!, mergedLogicalLetters);
  let split = merged!;
  for (const q of S) {
    const letters = lettersFromQubits(n, [q], kind === 'X' ? 'Z' : 'X');
    let nx = project(split, letters, 1);
    if (normSq(nx) < 1e-9 * normSq(split)) nx = project(split, letters, -1);
    split = normalizeSV(nx);
  }
  const after = ops(split);
  const checksBack = old.filter(g => Math.abs(expectation(split, g) - 1) < 1e-9).length;
  return { chance, followed, before, during, after, mergedLogical, checksBack, newCount: m };
}
function normalizeSV(sv: SV): SV { const k = 1 / Math.sqrt(normSq(sv)); return new Map([...sv].map(([b, a]) => [b, a * k])); }

test('the stabilizer simulation agrees with a 21-qubit state-vector simulation for both merge types', () => {
  const scenarios: [Kind, string, 1 | -1][] = [['X', '00', 1], ['Z', '+0', -1]];
  for (const [kind, input, joint] of scenarios) {
    const r = surgery(kind, input, joint);
    const sv = viaStateVector(kind, input, joint);
    near(sv.chance, r.chance, 1e-9); // probability of the joint outcome that was asked for
    assert.equal(sv.followed, r.followed);
    for (const name of Object.keys(r.before)) {
      near(sv.before[name as keyof typeof sv.before], r.before[name], 1e-8);
      near(sv.during[name as keyof typeof sv.during], r.during[name], 1e-8);
      near(sv.after[name as keyof typeof sv.after], r.after[name], 1e-8);
    }
    near(sv.mergedLogical, r.mergedLogical, 1e-8);
    assert.equal(sv.checksBack, 16);
    assert.equal(r.checksBack, 16);
    assert.equal(sv.newCount, 4);
  }
});

// ---------- Lab behavior ----------
test('lab: every setting runs and keeps the invariants', () => {
  for (const kind of ['X', 'Z'] as Kind[]) for (const input of inputs) for (const joint of [1, -1] as const) {
    const r = surgery(kind, input, joint);
    assert.equal(r.checksBack, 16);
    assert.equal(r.productHolds, true);
    assert.equal(r.logicalBefore, 2);
    assert.equal(r.logicalMerged, 1);
    assert.equal(r.dataQubits, 21);
    assert.ok([0, 0.5, 1].includes(r.chance));
    const jointName = kind === 'X' ? 'X̄_A X̄_B' : 'Z̄_A Z̄_B';
    assert.equal(r.during[jointName], r.followed);
    assert.equal(r.after[jointName], r.followed);
    // the other logical qubit-level operators of the patches are never both certain
    assert.ok(Math.abs(r.after['X̄_A']) + Math.abs(r.after['Z̄_A']) <= 1);
    const rows = runMathLab(mathLab, { kind, input, joint: String(joint) });
    assert.ok(rows.length >= 10);
  }
  // facts quoted on the page
  assert.equal(surgery('X', '00', 1).chance, 0.5);
  assert.equal(surgery('X', '++', 1).chance, 1);
  assert.equal(surgery('X', '++', -1).chance, 0);
  assert.equal(surgery('Z', '00', 1).chance, 1);
  assert.equal(surgery('Z', '++', 1).chance, 0.5);
  const bell = surgery('X', '00', 1);
  assert.deepEqual([bell.after['X̄_A'], bell.after['Z̄_A'], bell.after['X̄_B'], bell.after['Z̄_B'], bell.after['X̄_A X̄_B'], bell.after['Z̄_A Z̄_B']], [0, 0, 0, 0, 1, 1]);
  assert.equal(bell.randomChecks, 4);
  assert.equal(surgery('X', '++', 1).randomChecks, 3);
  assert.equal(guess.choices[guess.answer].startsWith('An entangled pair'), true);
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'x' }), InputError);
});

// ---------- The CNOT recipe at the level of logical operators ----------
test('CNOT from two merges and a measurement: Z_c Z_a, X_a X_t, then Z_a, with the Pauli corrections stated on the page', () => {
  const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
  // qubits: 0 = control, 1 = ancilla (starts in |+>), 2 = target. State index = 4 c + 2 a + t.
  const amp = () => c(rnd() - 0.5, rnd() - 0.5);
  const cs = normalize([amp(), amp()]), ts = normalize([amp(), amp()]);
  const projectPair = (s: State, qa: number, qb: number, letter: 'Z' | 'X', sign: 1 | -1): State => {
    const t = s.map((_, i) => c(0));
    const m = (i: number) => {
      const bit = (q: number) => (i >> (2 - q)) & 1;
      return letter === 'Z' ? { j: i, f: bit(qa) ^ bit(qb) ? -1 : 1 } : { j: i ^ (1 << (2 - qa)) ^ (1 << (2 - qb)), f: 1 };
    };
    s.forEach((a, i) => { const { j, f } = m(i); t[j] = add(t[j], scale(a, f)); });
    return s.map((a, i) => scale(add(a, scale(t[i], sign)), 0.5));
  };
  const projectZ = (s: State, q: number, outcome: 0 | 1): State => s.map((a, i) => (((i >> (2 - q)) & 1) === outcome ? a : c(0)));
  const plus: State = [c(Math.SQRT1_2), c(Math.SQRT1_2)];
  const start: State = [];
  for (const a of cs) for (const b of plus) for (const d of ts) start.push(cmul(cmul(a, b), d));
  const ideal: State = []; // CNOT(c -> t) |cs>|ts>, ancilla in |m3> filled in below
  for (const m1 of [0, 1]) for (const m2 of [0, 1]) for (const m3 of [0, 1]) {
    let s = projectPair(start, 0, 1, 'Z', m1 ? -1 : 1);
    s = projectPair(s, 1, 2, 'X', m2 ? -1 : 1);
    s = projectZ(s, 1, m3 as 0 | 1);
    const p = norm2(s);
    near(p, 0.125, 1e-12);
    s = normalize(s);
    // corrections: X on the target when m1 xor m3 is 1, Z on the control when m2 is 1
    if (m1 ^ m3) s = apply1(s, X, 2, 3);
    if (m2) s = apply1(s, Z, 0, 3);
    // ideal: CNOT on control and target, ancilla in |m3>
    const want: State = Array(8).fill(c(0));
    for (let a = 0; a < 2; a++) for (let t = 0; t < 2; t++) want[4 * a + 2 * m3 + (t ^ a)] = add(want[4 * a + 2 * m3 + (t ^ a)], cmul(cs[a], ts[t]));
    near(abs2(inner(want, s)), 1, 1e-12);
  }
  void ideal;
});
