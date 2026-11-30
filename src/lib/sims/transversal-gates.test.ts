import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, add, basis, cnot, conj, dagger, expi, inner, kron, matMul, matVec, mul as cmul, norm2, H, S, T, X, Z, Y, type C, type Matrix, type State } from '../quantum.ts';
import { transversal, transversalLive, precomputed, codeInfo, codeIds, gateIds, gateMatrix, nameUpToPhase, mathLab, guess, type CodeId, type GateId } from './transversal-gates.ts';
import { codeBasis, generators as five, logicalX as fiveX } from './five-qubit-code.ts';
import { generators as steaneGens, logicalX as steaneX, codewords as steaneWords } from './steane-code.ts';
import { checkStrings, pairs } from './css-codes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const anti = (a: string, b: string) => [...a].filter((x, i) => x !== 'I' && b[i] !== 'I' && x !== b[i]).length % 2 === 1;
const pm = (a: string, b: string) => [...a].map((x, i) => { const y = b[i]; if (x === 'I') return y; if (y === 'I') return x; return x === y ? 'I' : 'XYZ'.replace(x, '').replace(y, ''); }).join('');
const popc = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };

// ---- Independent description of the codes as sets of classical words ----
const steaneEven = ['0000000', '1010101', '0110011', '0001111', '1100110', '1011010', '0111100', '1101001'].map(s => parseInt(s, 2));
const bitsOfPosition = (j: number) => parseInt(Array.from({ length: 15 }, (_, i) => ((i + 1) >> j) & 1).join(''), 2);
const simplex15 = (() => { let w = [0]; for (let j = 0; j < 4; j++) w = [...w, ...w.map(x => x ^ bitsOfPosition(j))]; return w; })();
const weightCount = (words: number[]) => { const m: Record<number, number> = {}; words.forEach(w => { m[popc(w)] = (m[popc(w)] ?? 0) + 1; }); return m; };
/** overlap of D^(x n) with the code words, for D = diag(1, e^{i phi}) and the classical word set of |j_L>. */
const diagOverlap = (words: number[], phi: number): C => words.reduce((t, w) => add(t, expi(phi * popc(w))), c(0));
const scaleC = (z: C, k: number): C => c(z.re * k, z.im * k);

test('independent descriptions of the three codes: word sets and weight counts', () => {
  assert.equal(steaneEven.length, 8);
  assert.deepEqual(weightCount(steaneEven), { 0: 1, 4: 7 });
  assert.deepEqual(weightCount(steaneEven.map(w => 127 ^ w)), { 7: 1, 3: 7 });
  assert.equal(simplex15.length, 16);
  assert.deepEqual(weightCount(simplex15), { 0: 1, 8: 15 });
  assert.deepEqual(weightCount(simplex15.map(w => 32767 ^ w)), { 15: 1, 7: 15 });
});

test('Reed-Muller [[15,1,3]]: checks commute, 14 independent, k = 1, logical operators, X distance 7 and Z distance 3', () => {
  const rmZ = [0, 1, 2, 3].map(j => bitsOfPosition(j)), pairRows: number[] = [];
  for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) pairRows.push(bitsOfPosition(a) & bitsOfPosition(b));
  const str = (w: number, letter: string) => Array.from({ length: 15 }, (_, i) => ((w >> (14 - i)) & 1 ? letter : 'I')).join('');
  const zs = [...rmZ, ...pairRows].map(w => str(w, 'Z')), xs = rmZ.map(w => str(w, 'X'));
  assert.deepEqual(codeInfo.rm15.gens, [...zs, ...xs]);
  for (const a of codeInfo.rm15.gens) for (const b of codeInfo.rm15.gens) assert.equal(anti(a, b), false);
  let group = ['I'.repeat(15)];
  for (const g of codeInfo.rm15.gens) group = [...group, ...group.map(h => pm(h, g))];
  assert.equal(new Set(group).size, 2 ** 14);              // 14 independent generators, so k = 15 - 14 = 1
  assert.equal(codeInfo.rm15.logicalX, 'X'.repeat(15));
  const lz = 'Z'.repeat(15);
  codeInfo.rm15.gens.forEach(g => { assert.equal(anti(g, 'X'.repeat(15)), false); assert.equal(anti(g, lz), false); });
  assert.equal(anti('X'.repeat(15), lz), true);
  const inGroup = new Set(group);
  const best = { X: 99, Z: 99 };
  for (let w = 1; w < 2 ** 15; w++) for (const L of ['X', 'Z'] as const) {
    const s = str(w, L);
    if (codeInfo.rm15.gens.every(g => !anti(g, s)) && !inGroup.has(s)) best[L] = Math.min(best[L], popc(w));
  }
  assert.deepEqual(best, { X: 7, Z: 3 });
});

test('code bases: equal superpositions of the independent word sets', () => {
  const sets: [CodeId, number[], number][] = [['steane', steaneEven, 7], ['rm15', simplex15, 15]];
  for (const [id, words, n] of sets) {
    const [zero, one] = codeBasis(codeInfo[id].gens, codeInfo[id].logicalX), amp = 1 / Math.sqrt(words.length);
    const ez = basis(n, 0).map(() => c(0)), eo = basis(n, 0).map(() => c(0));
    words.forEach(w => { ez[w] = c(amp); eo[(2 ** n - 1) ^ w] = c(amp); });
    zero.forEach((z, i) => { near(z.re, ez[i].re); near(z.im, ez[i].im); });
    one.forEach((z, i) => { near(z.re, eo[i].re); near(z.im, eo[i].im); });
  }
});

test('diagonal gates on Steane and Reed-Muller: leakage and logical action from the closed-form phase sums', () => {
  const cases: [CodeId, number[], number][] = [['steane', steaneEven, 7], ['rm15', simplex15, 15]];
  const gatePhase: Record<string, number> = { Z: Math.PI, S: Math.PI / 2, Sdg: -Math.PI / 2, T: Math.PI / 4, Tdg: -Math.PI / 4 };
  for (const [id, words, n] of cases) for (const g of Object.keys(gatePhase)) {
    const phi = gatePhase[g], full = 2 ** n - 1;
    const r = transversal(id, g as GateId);
    // <0_L|D|0_L> and <1_L|D|1_L>; D is diagonal and the two supports are disjoint, so there is no cross term
    const a = scaleC(diagOverlap(words, phi), 1 / words.length), b = scaleC(diagOverlap(words.map(w => full ^ w), phi), 1 / words.length);
    near(r.leakage[0], 1 - abs2(a)); near(r.leakage[1], 1 - abs2(b));
    near(abs2(r.m[0][0]), abs2(a)); near(abs2(r.m[1][1]), abs2(b)); near(abs2(r.m[0][1]), 0); near(abs2(r.m[1][0]), 0);
    if (r.preserved) {
      // relative phase of the logical |1_L> against |0_L>
      const rel = cmul(b, conj(a));
      near(abs2(rel), 1);
    }
  }
  // the numbers quoted on the page
  near(transversal('steane', 'T').leakage[0], 7 / 16);
  near(transversal('steane', 'T').leakage[1], 7 / 16);
  const sRel = cmul(scaleC(diagOverlap(steaneEven.map(w => 127 ^ w), Math.PI / 2), 1 / 8), conj(scaleC(diagOverlap(steaneEven, Math.PI / 2), 1 / 8)));
  near(sRel.re, 0); near(sRel.im, -1);                                  // S^(x7) gives -i on |1_L>: logical S-dagger
  const tRel = cmul(scaleC(diagOverlap(simplex15.map(w => 32767 ^ w), Math.PI / 4), 1 / 16), conj(scaleC(diagOverlap(simplex15, Math.PI / 4), 1 / 16)));
  near(tRel.re, Math.cos(-Math.PI / 4)); near(tRel.im, Math.sin(-Math.PI / 4)); // T^(x15) gives e^{-i pi/4}: logical T-dagger
  assert.equal(transversal('steane', 'S').logical, 'S†');
  assert.equal(transversal('steane', 'Sdg').logical, 'S');
  assert.equal(transversal('rm15', 'T').logical, 'T†');
  assert.equal(transversal('rm15', 'Tdg').logical, 'T');
  assert.equal(transversal('rm15', 'S').logical, 'S†');
});

/** Walsh-Hadamard transform of an amplitude list: amplitude x = 2^(-n/2) sum_y (-1)^(x.y) psi_y. */
function walsh(psi: State, n: number): State {
  const out: State = [];
  for (let x = 0; x < 2 ** n; x++) {
    let re = 0, im = 0;
    for (let y = 0; y < 2 ** n; y++) { if (psi[y].re === 0 && psi[y].im === 0) continue; const s = popc(x & y) % 2 ? -1 : 1; re += s * psi[y].re; im += s * psi[y].im; }
    out.push(c(re / 2 ** (n / 2), im / 2 ** (n / 2)));
  }
  return out;
}

test('Hadamard on every qubit: Walsh-Hadamard formula against the lab', () => {
  for (const id of ['five', 'steane'] as CodeId[]) {
    const n = codeInfo[id].n, [zero, one] = codeBasis(codeInfo[id].gens, codeInfo[id].logicalX);
    const img = walsh(zero, n);
    const a = inner(zero, img), b = inner(one, img);
    const r = transversal(id, 'H');
    near(r.leakage[0], 1 - abs2(a) - abs2(b));
    if (id === 'steane') {
      // H^(x7)|0_L> = |+_L> = (|0_L> + |1_L>)/sqrt 2
      near(a.re, Math.SQRT1_2); near(b.re, Math.SQRT1_2); near(r.leakage[0], 0);
    } else near(r.leakage[0], 15 / 16);
  }
  // Reed-Muller: H^(x15) sends the sum over the 16 simplex words to 2^-5.5 times the sum over all 2048 Hamming words.
  // That meets the code space in the 32 words of the simplex code and its complement coset.
  const amp = 2 ** -5.5, overlap = 16 * 0.25 * amp;
  near(transversal('rm15', 'H').leakage[0], 1 - 2 * overlap ** 2);
  near(transversal('rm15', 'H').leakage[0], 63 / 64);
});

/** U on every qubit as an explicit matrix built with kron, applied with matVec. */
const power = (u: Matrix, n: number): Matrix => { let m = u; for (let i = 1; i < n; i++) m = kron(m, u); return m; };

test('all nine gates on the five-qubit and Steane codes: the lab equals an explicit kron matrix', () => {
  for (const id of ['five', 'steane'] as CodeId[]) {
    const n = codeInfo[id].n, bas = id === 'five' ? codeBasis(five, fiveX) : steaneWords;
    for (const g of gateIds) {
      const U = power(gateMatrix[g], n), r = transversal(id, g);
      const images = bas.map(v => matVec(U, v));
      [0, 1].forEach(j => {
        const m0 = inner(bas[0], images[j]), m1 = inner(bas[1], images[j]);
        near(m0.re, r.m[0][j].re); near(m0.im, r.m[0][j].im); near(m1.re, r.m[1][j].re); near(m1.im, r.m[1][j].im);
        near(r.leakage[j], 1 - abs2(m0) - abs2(m1));
      });
    }
  }
});

test('which same-gate transversal operations work on each code', () => {
  const works = (id: CodeId) => gateIds.filter(g => transversal(id, g).preserved);
  assert.deepEqual(works('five'), ['X', 'Z', 'F', 'Fdg']);
  assert.deepEqual(works('steane'), ['X', 'Z', 'H', 'S', 'Sdg', 'F', 'Fdg']);
  assert.deepEqual(works('rm15'), ['X', 'Z', 'S', 'Sdg', 'T', 'Tdg']);
  assert.equal(transversal('five', 'F').logical, 'SH');
  assert.equal(transversal('five', 'Fdg').logical, '(SH)†');
  assert.equal(transversal('steane', 'F').logical, 'S†H');
  assert.equal(transversal('steane', 'H').logical, 'H');
  // no code in the table has all of H and T
  for (const id of codeIds) assert.ok(!(transversal(id, 'H').preserved && transversal(id, 'T').preserved));
  // gate names, and the conjugation rule behind the five-qubit result: SH sends X, Z, Y around a 3-cycle
  const F = matMul(S, H), conjugate = (p: Matrix) => matMul(matMul(F, p), dagger(F));
  const eq = (a: Matrix, b: Matrix) => a.every((row, i) => row.every((z, j) => Math.abs(z.re - b[i][j].re) < 1e-12 && Math.abs(z.im - b[i][j].im) < 1e-12));
  assert.ok(eq(conjugate(X), Z)); assert.ok(eq(conjugate(Z), Y)); assert.ok(eq(conjugate(Y), X));
  // SH has order three up to a global phase: (SH)^3 is a multiple of the identity
  const F3 = matMul(F, matMul(F, F));
  near(abs2(F3[0][1]), 0); near(abs2(F3[1][0]), 0); near(abs2(F3[0][0]), 1); near(abs2(F3[1][1]), 1);
  near(F3[0][0].re, F3[1][1].re); near(F3[0][0].im, F3[1][1].im);
  assert.equal(nameUpToPhase(T), 'T');
  assert.equal(nameUpToPhase(matMul(Z, H)), null);
});

test('transversal CNOT between two blocks: a logical CNOT on Steane, not preserved on the five-qubit code', () => {
  // Steane: 14 qubits, CNOT from qubit j of block 1 to qubit j of block 2
  const [z, o] = steaneWords, logical = [z, o];
  const pair = (a: State, b: State): State => a.flatMap(x => b.map(y => cmul(x, y)));
  for (const i of [0, 1]) for (const j of [0, 1]) {
    let s = pair(logical[i], logical[j]);
    for (let q = 0; q < 7; q++) s = cnot(s, q, q + 7, 14);
    const want = pair(logical[i], logical[i ^ j]);
    s.forEach((v, k) => { near(v.re, want[k].re); near(v.im, want[k].im); });
  }
  // five-qubit code: part of the state leaves code space (x) code space
  const [a0, a1] = codeBasis(five, fiveX), bas = [a0, a1];
  const two = (i: number, j: number) => pair(bas[i], bas[j]);
  let worst = 0;
  for (const i of [0, 1]) for (const j of [0, 1]) {
    let s = two(i, j);
    for (let q = 0; q < 5; q++) s = cnot(s, q, q + 5, 10);
    let inside = 0;
    for (const p of [0, 1]) for (const q of [0, 1]) { const o2 = inner(two(p, q), s); inside += abs2(o2); }
    worst = Math.max(worst, 1 - inside);
  }
  assert.ok(worst > 0.1, 'leakage ' + worst);
  // algebra behind it: CNOT^(x n) copies X parts forward and Z parts backward
  const cx = (a: string, b: string) => ({ a: [...a].map((p, q) => ('ZY'.includes(b[q]) ? pm(p, 'Z') : p)).join(''), b: [...b].map((p, q) => ('XY'.includes(a[q]) ? pm(p, 'X') : p)).join('') });
  const x1 = cx('X', 'I'), z2 = cx('I', 'Z'), z1 = cx('Z', 'I'), x2 = cx('I', 'X');
  assert.deepEqual([x1.a, x1.b, z2.a, z2.b, z1.a, z1.b, x2.a, x2.b], ['X', 'X', 'Z', 'Z', 'Z', 'I', 'I', 'X']);
  // five-qubit check XZZXI on block 1 would put XIIXI (weight 2, not in S) on block 2
  const img = cx('XZZXI', 'IIIII');
  assert.equal(img.b, 'XIIXI');
  let group = ['IIIII'];
  for (const g of five) group = [...group, ...group.map(h => pm(h, g))];
  assert.equal(group.includes(img.b), false);
  // CSS codes: both kinds of generator map back into S x S, so the rule above holds for every valid pair with k = 1
  for (const p of pairs.filter(q => q.id !== 'rep-both' && q.id !== 'four-two-two')) {
    const { zChecks, xChecks } = checkStrings(p.id);
    for (const g of xChecks) { const m = cx(g, 'I'.repeat(p.n)); assert.equal(m.a, g); assert.equal(m.b, g); }
    for (const g of zChecks) { const m = cx('I'.repeat(p.n), g); assert.equal(m.a, g); assert.equal(m.b, g); }
    for (const g of zChecks) { const m = cx(g, 'I'.repeat(p.n)); assert.equal(m.a, g); assert.equal(m.b, 'I'.repeat(p.n)); }
    for (const g of xChecks) { const m = cx('I'.repeat(p.n), g); assert.equal(m.b, g); assert.equal(m.a, 'I'.repeat(p.n)); }
  }
});

test('lab rows, guess and input checks', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const get = (label: string) => rows.find(r => r.label.startsWith(label))?.value ?? '';
  assert.equal(get('Probability outside'), '0.437500 and 0.437500');
  assert.match(get('Does the gate map'), /^No/);
  assert.equal(get('Same gate on every qubit: gates that leave'), 'T, T†');
  assert.match(get('Same gate on every qubit: gates that work'), /X → logical X; Z → logical Z; H → logical H; S → logical S†; S† → logical S; SH → logical S†H/);
  assert.equal(guess.choices[guess.answer], 'The state leaves the code space');
  const rm = runMathLab(mathLab, { code: 'rm15', gate: 'T' });
  assert.match(rm.find(r => r.label.startsWith('Logical action'))!.value, /^T†/);
  const st = runMathLab(mathLab, { code: 'steane', gate: 'H' });
  assert.match(st.find(r => r.label.startsWith('Logical action'))!.value, /^H /);
  for (const e of [{ code: 'x', gate: 'T' }, { code: 'steane', gate: 'x' }, { code: 'steane' }, { code: 'steane', gate: 'T', extra: '1' }])
    assert.throws(() => runMathLab(mathLab, e as Record<string, string>), InputError);
  assert.throws(() => transversal('x' as CodeId, 'T'), InputError);
  near(norm2(steaneWords[0]), 1);
});

test('precomputed table equals the live calculation for every code and gate', () => {
  assert.equal(Object.keys(precomputed).length, codeIds.length * gateIds.length);
  for (const id of codeIds) for (const g of gateIds) {
    const a = transversal(id, g), b = transversalLive(id, g);
    assert.equal(a.preserved, b.preserved, id + g);
    assert.equal(a.logical, b.logical, id + g);
    for (let j = 0; j < 2; j++) near(a.leakage[j], b.leakage[j], 1e-9);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { near(a.m[i][j].re, b.m[i][j].re, 1e-9); near(a.m[i][j].im, b.m[i][j].im, 1e-9); }
  }
});
