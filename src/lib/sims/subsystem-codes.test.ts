import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, matMul, kron, apply1, normalize, inner, type Matrix, type State } from '../quantum.ts';
import { mathLab, guess, code, inspect, distance, anticommute, weight, inGauge, rankMasks, errorPauli, errorChoices, sizes, type Pauli } from './subsystem-codes.ts';
import { checkStrings } from './css-codes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));

// Independent tool 1: dense matrices from quantum.ts (qubit 0 leftmost), for 4 qubits.
const letter = (p: Pauli, i: number): Matrix => { const x = (p.x >> i) & 1, z = (p.z >> i) & 1; return x ? (z ? Y : X) : (z ? Z : I); };
const dense = (p: Pauli, n: number): Matrix => { let m = letter(p, 0); for (let i = 1; i < n; i++) m = kron(m, letter(p, i)); return m; };
const same = (a: Matrix, b: Matrix, sign: number) => a.every((row, i) => row.every((x, j) => Math.abs(x.re - sign * b[i][j].re) < 1e-12 && Math.abs(x.im - sign * b[i][j].im) < 1e-12));

// Independent tool 2: act on a fixed state with apply1 and compare AB|psi> with +-BA|psi>, for up to 16 qubits.
const applyPauli = (s: State, p: Pauli, n: number): State => {
  let out = s;
  for (let i = 0; i < n; i++) { const L = letter(p, i); if (L !== I) out = apply1(out, L, i, n); }
  return out;
};
const randomState = (n: number): State => { let t = 12345; const r = () => (t = (t * 1103515245 + 12345) % 2147483648) / 2147483648; return normalize(Array.from({ length: 2 ** n }, () => c(r() - 0.5, r() - 0.5))); };
const relation = (a: Pauli, b: Pauli, n: number, psi: State): number => { // +1 commute, -1 anticommute
  const ab = applyPauli(applyPauli(psi, b, n), a, n), ba = applyPauli(applyPauli(psi, a, n), b, n);
  const o = inner(ab, ba); // = +1 if they agree, -1 if opposite, up to rounding
  assert.ok(Math.abs(Math.abs(o.re) - 1) < 1e-9 && Math.abs(o.im) < 1e-9, 'not a plain commute or anticommute');
  return Math.sign(o.re);
};

test('m = 2, dense 16 x 16 matrices: stabilizers commute with gauge, and X-gauge anticommutes with Z-gauge on 4 pairs', () => {
  const k = code(2);
  for (const s of [...k.stabX, ...k.stabZ]) for (const g of [...k.gaugeX, ...k.gaugeZ]) {
    const a = dense(s, 4), b = dense(g, 4);
    assert.ok(same(matMul(a, b), matMul(b, a), 1));
  }
  let anti = 0;
  for (const a of k.gaugeX) for (const b of k.gaugeZ) if (same(matMul(dense(a, 4), dense(b, 4)), matMul(dense(b, 4), dense(a, 4)), -1)) anti++;
  assert.equal(anti, 4);
  // Two overlapping gauge generators have group commutator -I, a central scalar, not a stabilizer.
  const a = dense(k.gaugeX[0], 4), b = dense(k.gaugeZ[0], 4);
  const ab = matMul(a, b), minusOne = matMul(ab, ab);
  assert.ok(same(minusOne, dense({ x: 0, z: 0 }, 4), -1));
  assert.ok(same(matMul(dense(k.logicalZ, 4), dense(k.logicalX, 4)), matMul(dense(k.logicalX, 4), dense(k.logicalZ, 4)), -1));
});

test('m = 2, 3: stabilizers commute with every gauge generator; anticommuting gauge pairs number 4 (m - 1)^2 (state-vector check); m = 4 pair count from the lab', () => {
  assert.equal(inspect('4', 'x00').pairs, 4 * 3 ** 2);
  for (const m of [2, 3]) {
    const k = code(m), n = m * m, psi = randomState(n);
    for (const s of [...k.stabX, ...k.stabZ]) for (const g of [...k.gaugeX, ...k.gaugeZ]) assert.equal(relation(s, g, n, psi), 1);
    let anti = 0;
    for (const a of k.gaugeX) for (const b of k.gaugeZ) if (relation(a, b, n, psi) === -1) anti++;
    assert.equal(anti, 4 * (m - 1) ** 2);
    assert.equal(inspect(String(m), 'x00').pairs, 4 * (m - 1) ** 2);
  }
});

test('counts: s = 2(m - 1), g = (m - 1)^2, k = 1, gauge generators 2m(m - 1) independent', () => {
  for (const m of [2, 3, 4, 5]) {
    const k = code(m);
    assert.equal(rankMasks([...k.stabX.map(s => s.x)]), m - 1);
    assert.equal(rankMasks([...k.stabZ.map(s => s.z)]), m - 1);
    assert.equal(rankMasks(k.gaugeX.map(s => s.x)), m * (m - 1));
    assert.equal(rankMasks(k.gaugeZ.map(s => s.z)), m * (m - 1));
    const r = inspect(String(m), 'x00');
    assert.equal(r.s, 2 * (m - 1)); assert.equal(r.g, (m - 1) ** 2); assert.equal(r.k, 1);
    assert.equal(r.gaugeCount, 2 * m * (m - 1));
    // k + g + s = n  with 2g + s = number of independent gauge generators
    assert.equal(2 * r.g + r.s, r.gaugeCount);
    assert.equal(r.k + r.g + r.s, m * m);
  }
});

test('the stabilizers span the phase-free center of the gauge group (m = 3): enumerate all 4096 bit masks and keep those commuting with all gauge generators', () => {
  const k = code(3), gens = [...k.gaugeX, ...k.gaugeZ];
  const center: Pauli[] = [];
  for (let a = 0; a < 64; a++) for (let b = 0; b < 64; b++) {
    let x = 0, z = 0;
    k.gaugeX.forEach((g, i) => { if ((a >> i) & 1) x ^= g.x; });
    k.gaugeZ.forEach((g, i) => { if ((b >> i) & 1) z ^= g.z; });
    const p = { x, z };
    if (gens.every(g => !anticommute(g, p))) center.push(p);
  }
  const keys = new Set(center.map(p => p.x + ',' + p.z));
  assert.equal(keys.size, 16); // 2^4: four independent stabilizers
  const stabs = [...k.stabX, ...k.stabZ];
  const span = new Set<string>();
  for (let t = 0; t < 16; t++) { let x = 0, z = 0; stabs.forEach((s, i) => { if ((t >> i) & 1) { x ^= s.x; z ^= s.z; } }); span.add(x + ',' + z); }
  assert.deepEqual([...span].sort(), [...keys].sort());
});

test('logical operators: commute with every stabilizer, outside the gauge group, anticommute with each other, weight m', () => {
  for (const m of [2, 3, 4, 5]) {
    const k = code(m);
    for (const L of [k.logicalX, k.logicalZ]) {
      for (const s of [...k.stabX, ...k.stabZ]) assert.equal(anticommute(L, s), 0);
      assert.equal(inGauge(m, L), false);
      assert.equal(weight(L), m);
    }
    assert.equal(anticommute(k.logicalX, k.logicalZ), 1);
    // moving the logical Z to another row changes it only by a stabilizer
    let other = 0; for (let i = 0; i < m; i++) other |= 1 << (m + i);
    assert.equal(inGauge(m, { x: 0, z: k.logicalZ.z ^ other }), true);
  }
});

test('distance m: full brute force over all 4^n Paulis for m = 2 and 3, with the gauge group enumerated element by element', () => {
  for (const m of [2, 3]) {
    const k = code(m), n = m * m, gens = [...k.gaugeX, ...k.gaugeZ];
    const G = new Set<string>();
    for (let a = 0; a < 1 << k.gaugeX.length; a++) for (let b = 0; b < 1 << k.gaugeZ.length; b++) {
      let x = 0, z = 0;
      k.gaugeX.forEach((g, i) => { if ((a >> i) & 1) x ^= g.x; });
      k.gaugeZ.forEach((g, i) => { if ((b >> i) & 1) z ^= g.z; });
      G.add(x + ',' + z);
    }
    let best = Infinity;
    for (let x = 0; x < 1 << n; x++) for (let z = 0; z < 1 << n; z++) {
      const p = { x, z }, w = weight(p);
      if (w === 0 || w >= best) continue;
      if ([...k.stabX, ...k.stabZ].every(s => !anticommute(s, p)) && !G.has(x + ',' + z)) best = w;
    }
    assert.equal(best, m);
    assert.equal(distance(m), m);
    void gens;
  }
});

test('distance m for m = 4 and 5: no Pauli of weight below m lies in C(S) minus G, and a weight-m one exists', () => {
  for (const m of [4, 5]) {
    const k = code(m), n = m * m, stabs = [...k.stabX, ...k.stabZ];
    let found = 0;
    const rec = (start: number, left: number, p: Pauli) => {
      if (left === 0) { if (stabs.every(s => !anticommute(s, p)) && !inGauge(m, p)) found++; return; }
      for (let i = start; i < n; i++) for (const [dx, dz] of [[1, 0], [0, 1], [1, 1]]) rec(i + 1, left - 1, { x: p.x | (dx << i), z: p.z | (dz << i) });
    };
    for (let w = 1; w < m; w++) rec(0, w, { x: 0, z: 0 });
    assert.equal(found, 0);
    assert.equal(distance(m), m);
  }
});

test('Shor code: fixing the six vertical ZZ gauge operators as stabilizers gives the css-codes Shor code, with columns as blocks', () => {
  const k = code(3), shor = checkStrings('shor');
  const toMask = (s: string, rowMajor: boolean) => { let v = 0; [...s].forEach((ch, i) => { if (ch !== 'I') { const col = Math.floor(i / 3), row = i % 3; v |= 1 << (rowMajor ? row * 3 + col : i); } }); return v; };
  const mineZ = k.gaugeZ.map(g => g.z).sort((a, b) => a - b);
  const theirsZ = shor.zChecks.map(s => toMask(s, true)).sort((a, b) => a - b);
  assert.deepEqual(mineZ, theirsZ);
  const mineX = k.stabX.map(g => g.x).sort((a, b) => a - b);
  const theirsX = shor.xChecks.map(s => toMask(s, true)).sort((a, b) => a - b);
  assert.deepEqual(mineX, theirsX);
  // the eight Shor generators commute and are independent
  const all = [...k.gaugeZ, ...k.stabX];
  for (const a of all) for (const b of all) assert.equal(anticommute(a, b), 0);
  assert.equal(rankMasks(k.gaugeZ.map(g => g.z)) + rankMasks(k.stabX.map(g => g.x)), 8);
  // the Z-type Shor checks are gauge elements of the Bacon-Shor code, so they flip nothing there
  for (const g of k.gaugeZ) assert.ok(inGauge(3, g));
});

test('lab verdicts match direct classification for every size and error', () => {
  for (const sz of sizes) for (const e of errorChoices) {
    const m = Number(sz), k = code(m), p = errorPauli(m, e.value);
    const r = inspect(sz, e.value);
    const flips = [...k.stabX, ...k.stabZ].filter(s => anticommute(s, p)).length;
    assert.equal(r.flipped.length, flips);
    assert.equal(r.verdict, flips ? 'detected' : (inGauge(m, p) ? 'gauge' : 'logical'));
  }
  // known cases by hand: m = 3
  assert.equal(inspect('3', 'xxh').verdict, 'gauge');
  assert.equal(inspect('3', 'zzv').verdict, 'gauge');
  assert.equal(inspect('3', 'x00').verdict, 'detected');
  assert.equal(inspect('3', 'zzh').verdict, 'detected');
  for (const sz of sizes) { assert.equal(inspect(sz, 'zrow').verdict, 'logical'); assert.equal(inspect(sz, 'xcol').verdict, 'logical'); }
  // m = 2: Z Z side by side in a row is the logical Z of the [[4,1,2]] code
  assert.equal(inspect('2', 'zzh').verdict, 'logical');
});

test('syndrome of a single X: it flips exactly the Z-type checks on the rows it touches (corner: one check)', () => {
  const r = inspect('3', 'x00');
  assert.deepEqual(r.flipped, ['Z-type check on rows 1 and 2']);
  assert.deepEqual(inspect('3', 'z00').flipped, ['X-type check on columns 1 and 2']);
});

test('printed values, defaults, guess, errors', () => {
  const o = out(defaults(mathLab));
  assert.equal(o['Code'], 'Bacon-Shor on a 3 × 3 grid, [[9,1,3]] as a subsystem code');
  assert.equal(o['Independent stabilizer generators (weight 6)'], '4');
  assert.equal(o['Gauge qubits g = (m − 1)²'], '4');
  assert.equal(o['Gauge generators (weight 2) and how many pairs of them anticommute'], '12 and 16');
  assert.equal(guess.answer, 1);
  assert.throws(() => inspect('9', 'x00'), InputError);
  assert.throws(() => inspect('3', 'nope'), InputError);
  near(1, 1);
});
