import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, codes, analyse, polyMatrix, checkMatrices, rankGF2, type BBCode } from './qldpc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));

// Published values, Bravyi et al. 2024, Table 1 and Table 3 (read from the paper): [[n, k, d]] with polynomials.
const published: Record<string, [number, number, number]> = { bb72: [72, 12, 6], bb90: [90, 8, 10], bb108: [108, 8, 10], gross: [144, 12, 12], bb288: [288, 12, 18] };

test('n and k computed from the check matrices match the published table', () => {
  for (const [id, [n, k, d]] of Object.entries(published)) {
    const r = analyse(id);
    assert.equal(r.n, n); assert.equal(r.k, k); assert.equal(r.d, d);
  }
  const t = analyse('toric'); assert.equal(t.n, 72); assert.equal(t.k, 2); assert.equal(t.d, 6);
});

test('k also equals 2 dim(ker A and ker B) (Lemma 1 of the paper), computed from the stacked matrix A over B', () => {
  for (const c of codes) {
    const N = c.l * c.m, A = polyMatrix(c.l, c.m, c.A), B = polyMatrix(c.l, c.m, c.B);
    // A and B as maps act on column vectors; the kernel of both is the kernel of the vertical stack.
    const common = N - rankGF2([...A, ...B]);
    assert.equal(2 * common, analyse(c.id).k, c.id);
  }
});

test('every X check commutes with every Z check; checks have weight 6 (4 for the toric code); every qubit is in 6 (4) checks', () => {
  for (const c of codes) {
    const r = analyse(c.id), w = c.id === 'toric' ? 4 : 6;
    assert.equal(r.commute, true);
    assert.equal(r.minWeight, w); assert.equal(r.maxWeight, w);
    assert.equal(r.colDegree, w); assert.equal(r.colDegreeMin, w);
    const { hx, hz } = checkMatrices(c);
    assert.equal(hx.length, r.n / 2); assert.equal(hz.length, r.n / 2);
  }
});

test('polyMatrix: x and y are the cyclic shifts and commute; x^l = 1; A is invertible-sum of three shifts', () => {
  const l = 4, m = 3, N = l * m;
  const x = polyMatrix(l, m, [[1, 0]]), y = polyMatrix(l, m, [[0, 1]]);
  const mul = (P: number[][], Q: number[][]) => P.map(r => Q[0].map((_, j) => r.reduce((t, v, k) => t ^ (v & Q[k][j]), 0)));
  assert.deepEqual(mul(x, y), mul(y, x));
  let p = x; for (let i = 1; i < l; i++) p = mul(p, x);
  assert.deepEqual(p, polyMatrix(l, m, [[0, 0]]));
  let q = y; for (let i = 1; i < m; i++) q = mul(q, y);
  assert.deepEqual(q, polyMatrix(l, m, [[0, 0]]));
  // S_l (x) I_m by definition: row i has its one at column i + 1 (mod l)
  for (let i = 0; i < l; i++) for (let j = 0; j < m; j++) assert.equal(x[i * m + j][((i + 1) % l) * m + j], 1);
  const A = polyMatrix(l, m, [[1, 0], [0, 1], [2, 0]]);
  A.forEach(r => assert.equal(r.reduce((t, v) => t + v, 0), 3));
  for (let j = 0; j < N; j++) assert.equal(A.reduce((t, r) => t + r[j], 0), 3);
});

// Independent distance check on small toric codes, with the definition d = min |v|, v in ker H_X minus rowspace(H_Z) (paper Eq. 3).
function bruteDistance(l: number, m: number): { n: number; k: number; d: number } {
  const c: BBCode = { id: 't', label: 't', l, m, A: [[0, 0], [1, 0]], B: [[0, 0], [0, 1]], d: 0, dSource: '' };
  const { hx, hz } = checkMatrices(c), n = 2 * l * m;
  const rows = hx.map(r => r.reduce((v, b, i) => v | (b << i), 0));
  const zrows = hz.map(r => r.reduce((v, b, i) => v | (b << i), 0));
  const span = new Set<number>([0]);
  for (const r of zrows) for (const s of [...span]) span.add(s ^ r);
  const par = (v: number) => { let p = 0; for (; v; v &= v - 1) p ^= 1; return p; };
  let d = Infinity;
  for (let v = 1; v < 1 << n; v++) {
    if (rows.some(r => par(r & v))) continue; // not in ker H_X
    if (span.has(v)) continue;
    let w = 0, t = v; for (; t; t &= t - 1) w++;
    if (w < d) d = w;
  }
  return { n, k: n - rankGF2(hx) - rankGF2(hz), d };
}
test('toric code on small tori: brute-force distance is the shorter side, k = 2', () => {
  assert.deepEqual(bruteDistance(3, 3), { n: 18, k: 2, d: 3 });
  assert.deepEqual(bruteDistance(2, 3), { n: 12, k: 2, d: 2 });
});

test('physical qubits and the surface code comparison, recomputed by hand', () => {
  const g = analyse('gross');
  assert.equal(g.total, 288); assert.equal(g.perLogical, 24); assert.equal(g.netRate, 1 / 24);
  assert.equal(g.surfaceOne, 287); assert.equal(g.surfaceAll, 3444);
  assert.ok(Math.abs(g.ratio - 3444 / 288) < 1e-12);
  // rotated surface code of distance 3: 9 data qubits plus 8 check qubits
  assert.equal(2 * 3 ** 2 - 1, 17);
  assert.equal(analyse('bb72').surfaceAll, 12 * 71);
  assert.equal(analyse('bb90').surfaceAll, 8 * 199);
  assert.equal(analyse('bb288').surfaceAll, 12 * 647);
  assert.equal(analyse('toric').perLogical, 72);
});

test('lab output for the gross code, guess and errors', () => {
  const o = out(defaults(mathLab));
  assert.equal(o['Physical qubits per logical qubit'], '24');
  assert.equal(o['Physical qubits with one check qubit per check, 2n'], '288');
  assert.equal(o['Logical qubits k = n − rank H_X − rank H_Z'], '12 (ranks 66 and 66)');
  assert.equal(guess.answer, 1);
  assert.throws(() => analyse('nope'), InputError);
  for (const c of codes) assert.ok(!Object.values(out({ code: c.id })).some(v => v.includes('NaN')));
});
