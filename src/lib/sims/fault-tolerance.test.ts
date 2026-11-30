import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, H, apply1, cnot, controlled, tensor, probOne, inner, norm2, type State, type Matrix } from '../quantum.ts';
import { mathLab, guess, circuits, allFaults, summary, runFault, asString, supports, info, type Run } from './fault-tolerance.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));

// ---- The code, built independently as binary symplectic vectors (x bits then z bits, qubit 0 first) ----
const hammingRows = [[0, 0, 0, 1, 1, 1, 1], [0, 1, 1, 0, 0, 1, 1], [1, 0, 1, 0, 1, 0, 1]]; // column j is the binary number j+1
const gens: { x: number[]; z: number[] }[] = [
  ...hammingRows.map(r => ({ x: r, z: Array(7).fill(0) })),
  ...hammingRows.map(r => ({ x: Array(7).fill(0), z: r })),
];
const symp = (a: { x: number[]; z: number[] }, b: { x: number[]; z: number[] }) =>
  a.x.reduce((s, v, i) => s + v * b.z[i] + a.z[i] * b.x[i], 0) % 2;

test('the six generators are the Hamming rows, commute, are independent, and match the sim supports', () => {
  for (const a of gens) for (const b of gens) assert.equal(symp(a, b), 0);
  // GF(2) rank of the 6 x 14 matrix
  const rows = gens.map(g => [...g.x, ...g.z]);
  let rank = 0;
  for (let col = 0; col < 14; col++) {
    const p = rows.findIndex((r, i) => i >= rank && r[col] === 1);
    if (p < 0) continue;
    [rows[rank], rows[p]] = [rows[p], rows[rank]];
    for (let i = 0; i < rows.length; i++) if (i !== rank && rows[i][col]) rows[i] = rows[i].map((v, j) => v ^ rows[rank][j]);
    rank++;
  }
  assert.equal(rank, 6);
  hammingRows.forEach((r, i) => assert.deepEqual(supports[i], r.flatMap((v, j) => (v ? [j] : []))));
  assert.deepEqual(info.generators.slice(0, 3), hammingRows.map(r => r.map(v => (v ? 'X' : 'I')).join('')));
  assert.deepEqual(info.generators.slice(3), hammingRows.map(r => r.map(v => (v ? 'Z' : 'I')).join('')));
  // CSS: the dual of the Hamming code sits inside the Hamming code (every row has even overlap with every row)
  for (const a of hammingRows) for (const b of hammingRows) assert.equal(a.reduce((s, v, i) => s + v * b[i], 0) % 2, 0);
});

test('logical operators X^7 and Z^7 commute with the checks, anticommute with each other; distance is 3', () => {
  const LX = { x: Array(7).fill(1), z: Array(7).fill(0) }, LZ = { x: Array(7).fill(0), z: Array(7).fill(1) };
  for (const g of gens) { assert.equal(symp(LX, g), 0); assert.equal(symp(LZ, g), 0); }
  assert.equal(symp(LX, LZ), 1);
  // brute force over all 4^7 Paulis: smallest weight that commutes with every generator and is not in the group
  const inGroup = (x: number[], z: number[]) => {
    const xs = new Set<number>(), zs = new Set<number>();
    const toNum = (b: number[]) => b.reduce((n, v) => n * 2 + v, 0);
    let a = [0], b = [0];
    for (const r of hammingRows) { a = a.concat(a.map(w => w ^ toNum(r))); b = b.concat(b.map(w => w ^ toNum(r))); }
    a.forEach(v => xs.add(v)); b.forEach(v => zs.add(v));
    return xs.has(toNum(x)) && zs.has(toNum(z));
  };
  let best = 8, countAt3 = 0;
  for (let code = 1; code < 4 ** 7; code++) {
    const x: number[] = [], z: number[] = [];
    for (let q = 0; q < 7; q++) { const d = Math.floor(code / 4 ** q) % 4; x.push(d & 1); z.push(d >> 1); }
    const w = x.reduce((s, v, i) => s + (v | z[i]), 0);
    if (w > 3) continue;
    const e = { x, z };
    if (gens.some(g => symp(e, g)) || inGroup(x, z)) continue;
    if (w < best) { best = w; countAt3 = 0; }
    if (w === best) countAt3++;
  }
  assert.equal(best, 3);
  assert.ok(countAt3 > 0);
});

// ---- State-vector simulation of the circuits with quantum.ts gates ----
const words = (rows: number[][]) => { let s = [0]; for (const r of rows) { const n = r.reduce((m, v) => m * 2 + v, 0); s = s.concat(s.map(w => w ^ n)); } return s; };
function logical(kind: '0' | '+'): State {
  const v: State = Array.from({ length: 128 }, () => c(0));
  for (const w of words(hammingRows)) v[w] = c(1 / Math.sqrt(8));
  if (kind === '0') return v;
  const flipped = v.map((_, i) => v[i ^ 127]);
  return v.map((a, i) => c((a.re + flipped[i].re) / Math.SQRT2, 0));
}
const pauli: Record<string, Matrix | null> = { I: null, X, Y, Z };
const applyString = (s: State, str: string, n: number) => str.split('').reduce((t, ch, q) => (pauli[ch] ? apply1(t, pauli[ch]!, q, n) : t), s);
const overlap = (a: State, b: State) => { const z = inner(a, b); return z.re * z.re + z.im * z.im; };

test('logical states are +1 eigenstates of all six generators; logical X^7 and Z^7 act as expected', () => {
  for (const kind of ['0', '+'] as const) {
    const s = logical(kind);
    near(norm2(s), 1);
    for (const g of info.generators) near(inner(s, applyString(s, g, 7)).re, 1);
  }
  near(overlap(logical('+'), applyString(logical('+'), 'ZZZZZZZ', 7)), 0); // Z^7 sends |+_L> to |-_L>
  // A gadget could pass the residual-error criterion even with s=0, yet perform the wrong logical action.
  const flipped = applyString(logical('0'), 'XXXXXXX', 7);
  for (const g of info.generators) near(inner(flipped, applyString(flipped, g, 7)).re, 1); // valid codeword
  near(overlap(logical('0'), flipped), 0); // X^7 sends |0_L> to |1_L>
});

test('cat-controlled Z gates and X-basis readout project onto parity without revealing data bits', () => {
  const cat: State = Array.from({ length: 16 }, (_, i) => c(i === 0 || i === 15 ? Math.SQRT1_2 : 0));
  // Coherent superposition of two even-parity words and an odd one, with a relative phase.
  const data: State = Array.from({ length: 16 }, (_, i) => c(i === 0 || i === 1 ? 1 / Math.sqrt(3) : 0, i === 12 ? 1 / Math.sqrt(3) : 0));
  let joint = tensor(cat, data);
  for (let q = 0; q < 4; q++) joint = controlled(joint, Z, [q], q + 4, 8);
  for (let q = 0; q < 4; q++) joint = apply1(joint, H, q, 8);
  const parity = (i: number) => i.toString(2).split('').filter(b => b === '1').length % 2;
  for (let a = 0; a < 16; a++) {
    const branch = joint.slice(a * 16, (a + 1) * 16);
    // Each of the eight outcomes for a given parity has the same unnormalized projector.
    for (let d = 0; d < 16; d++) {
      const factor = parity(a) === parity(d) ? 1 / Math.sqrt(8) : 0;
      near(branch[d].re, factor * data[d].re);
      near(branch[d].im, factor * data[d].im);
    }
    near(norm2(branch), (parity(a) === 0 ? 2 / 3 : 1 / 3) / 8);
  }
});

function simulate(run: Run, kind: '0' | '+') {
  const gates = circuits[run.circuit];
  let s = tensor(tensor(logical(kind), [c(1), c(0)]), [c(1), c(0)]);
  s = apply1(s, H, 8, 9); // flag in |+>
  const faultQubit = run.fault.endsWith('ancilla') ? 7 : 8, name = run.fault[0];
  gates.forEach(([ctl, tgt], g) => {
    if (g === run.slot) s = apply1(s, pauli[name]!, faultQubit, 9);
    s = cnot(s, ctl, tgt, 9);
  });
  if (run.slot === gates.length) s = apply1(s, pauli[name]!, faultQubit, 9);
  s = apply1(s, H, 8, 9); // measure the flag in the X basis
  const pa = probOne(s, 7, 9), pf = probOne(s, 8, 9);
  assert.ok(Math.min(pa, 1 - pa) < 1e-9 && Math.min(pf, 1 - pf) < 1e-9, 'outcomes must be definite');
  const a = pa > 0.5 ? 1 : 0, f = pf > 0.5 ? 1 : 0;
  const data: State = Array.from({ length: 128 }, (_, d) => s[d * 4 + a * 2 + f]);
  return { data, a, f };
}

test('every single fault, both circuits: propagation, readings, syndromes and verdicts match the state-vector simulation', () => {
  let flaggedSeen = 0, logicalSeen = 0;
  for (const circuit of ['plain', 'flag'] as const) {
    for (const run of allFaults(circuit)) {
      let logicalHere = false;
      for (const kind of ['0', '+'] as const) {
        const ideal = logical(kind);
        const { data, a, f } = simulate(run, kind);
        near(norm2(data), 1, 1e-9);
        // (1) data error the sim reports equals the error in the real evolution
        near(overlap(applyString(ideal, asString(run.xErr, run.zErr), 7), data), 1);
        // (2) readings
        assert.equal(run.ancFlipped, a === 1);
        assert.equal(run.flagRaised, f === 1);
        // (3) syndromes: X-type generator eigenvalue -1 means bit 1 (Z error seen), and vice versa
        info.generators.forEach((g, i) => {
          const e = inner(data, applyString(data, g, 7)).re;
          near(Math.abs(e), 1);
          const bit = e < 0 ? 1 : 0;
          assert.equal(bit, i < 3 ? run.zSyndrome[i] : run.xSyndrome[i - 3]);
        });
        // (4) verdict: apply the recovery the sim chose
        const fixed = applyString(data, asString(run.xCorr, run.zCorr), 7);
        const f1 = overlap(ideal, fixed);
        if (run.verdict === 'Corrected') near(f1, 1);
        else { assert.equal(run.verdict, 'Logical error'); if (f1 < 1 - 1e-9) logicalHere = true; }
      }
      assert.equal(run.verdict === 'Logical error', logicalHere, circuit + ' slot ' + run.slot + ' ' + run.fault);
      if (run.flagRaised) flaggedSeen++;
      if (logicalHere) logicalSeen++;
    }
  }
  assert.equal(logicalSeen, 2);
  assert.equal(flaggedSeen, summary('flag').flagged);
});

test('plain circuit: exactly the Z and Y faults on the ancilla after gate 2 are logical errors; flag circuit has none', () => {
  const bad = allFaults('plain').filter(r => r.verdict === 'Logical error');
  assert.deepEqual(bad.map(r => [r.slot, r.fault]), [[2, 'Y on ancilla'], [2, 'Z on ancilla']]);
  assert.equal(summary('plain').total, 15);
  assert.equal(summary('flag').total, 42);
  assert.equal(summary('flag').logical, 0);
  assert.equal(guess.choices[guess.answer], 'Yes');
});

test('the recovery depends only on what is observed: flag outcome and syndromes', () => {
  for (const circuit of ['plain', 'flag'] as const) {
    const seen = new Map<string, string>();
    for (const r of allFaults(circuit)) {
      const key = [r.flagRaised, r.zSyndrome.join(''), r.xSyndrome.join('')].join('|');
      const val = asString(r.xCorr, r.zCorr);
      if (seen.has(key)) assert.equal(seen.get(key), val, circuit + ' ' + key); else seen.set(key, val);
    }
  }
});

test('the flag is what makes recovery work: ignoring it in the flag circuit gives a logical error', () => {
  const run = runFault('flag', 3, 'a', 'Z');
  assert.equal(run.flagRaised, true);
  assert.equal(run.verdict, 'Corrected');
  // The plain-table correction for the same syndrome (001 -> q1) leaves q1 q6 q7, which is a weight-3 logical Z.
  const ideal = logical('+');
  const { data } = simulate(run, '+');
  near(overlap(ideal, applyString(data, 'ZIIIIII', 7)), 0);
  near(overlap(ideal, applyString(data, asString(run.xCorr, run.zCorr), 7)), 1);
});

test('weight-3 hook errors are equivalent to a single error modulo a stabilizer, so the unflagged slot 1 is safe', () => {
  const r = runFault('flag', 1, 'a', 'Z');
  assert.equal(r.flagRaised, false);
  assert.equal(asString(r.xErr, r.zErr), 'IIIIZZZ');
  assert.equal(info.weightOfDataError(r), 3);
  assert.equal(info.cosetWeight(r), 1);
  assert.equal(r.verdict, 'Corrected');
});

test('lab rows for every setting', () => {
  for (const circuit of ['plain', 'flag']) for (const fault of ['aX', 'aY', 'aZ', 'fX', 'fY', 'fZ']) for (let slot = 0; slot <= 6; slot++) {
    const r = out({ circuit, fault, slot: String(slot) });
    assert.ok(r['Result'] && r['All single Pauli faults on the ancilla or flag in this circuit']);
    if (circuit === 'plain' && fault[0] === 'f') assert.ok(r['Result'].startsWith('The plain circuit has no flag'));
    else if (slot > circuits[circuit as 'plain' | 'flag'].length) assert.ok(r['Result'].startsWith('This circuit has'));
    else assert.ok(['Corrected', 'Logical error', 'Detected'].some(w => r['Result'].startsWith(w)));
  }
  const bad = out({ circuit: 'plain', fault: 'aZ', slot: '2' });
  assert.equal(bad['Error left on data q1 to q7'], 'IIIIIZZ');
  assert.equal(bad['Error left after recovery'], 'ZIIIIZZ');
  assert.ok(bad['Result'].startsWith('Logical error'));
  assert.equal(bad['All single Pauli faults on the ancilla or flag in this circuit'], '15 tried; 2 leave a logical error after ideal recovery');
  assert.equal(out({ circuit: 'flag', fault: 'aZ', slot: '3' })['Flag outcome'], 'Raised (measured −1)');
});

test('rejects settings outside the listed options', () => {
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'invalid' }), InputError);
});
