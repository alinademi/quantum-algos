import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, plan, logicalError, dataAndMeasureQubits, pOptions, targets, smallestDistance, pth } from './physical-vs-logical.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const near = (a: number, b: number, rel = 1e-9) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), a + ' != ' + b);

test('distance from a separate logarithmic solve: d_e = ceil(ln(target/0.03)/ln(p/p_th)), d = 2 d_e - 1', () => {
  for (const pc of pOptions) for (const tg of targets) {
    const p = Number(pc) / 100, t = Number(tg);
    const r = plan(pc, tg);
    if (p >= pth) { assert.equal(r.d, null); continue; }
    const de = Math.ceil(Math.log(t / 0.03) / Math.log(p / pth) - 1e-12);
    const expected = Math.max(3, 2 * de - 1);
    assert.equal(r.d, expected, pc + ' ' + tg);
    assert.equal(r.qubits, (2 * expected - 1) ** 2);
    // minimality: the next smaller odd distance misses the target (checked by repeated multiplication)
    let prev = 0.03; for (let k = 0; k < (expected - 2 + 1) / 2; k++) prev *= p / pth;
    assert.ok(prev > t || expected === 3);
    let at = 0.03; for (let k = 0; k < (expected + 1) / 2; k++) at *= p / pth;
    assert.ok(at <= t);
  }
});

test('hand-computed anchor: p = 0.1%, target 1e-12 needs d = 27 and 53^2 = 2809 qubits', () => {
  const r = plan('0.1', '1e-12');
  assert.equal(r.d, 27); assert.equal(r.qubits, 2809);
  const ratio = 0.001 / 0.0057;
  near(logicalError(27, 0.001), 0.03 * ratio ** 14);
  assert.ok(0.03 * ratio ** 14 <= 1e-12 && 0.03 * ratio ** 13 > 1e-12);
  assert.equal(guess.choices[guess.answer], 'About 3,000');
});

test('numbers quoted from Fowler et al.: 10^3 to 10^4 qubits at p about 10^-3 for 10^-14 to 10^-15', () => {
  for (const t of [1e-14, 1e-15]) {
    const d = smallestDistance(0.001, t)!;
    const n = dataAndMeasureQubits(d);
    assert.ok(n >= 1e3 && n <= 1e4, String(n));
  }
  assert.equal(dataAndMeasureQubits(3), 25);
  assert.equal(dataAndMeasureQubits(5), 81);
});

test('below threshold more qubits help, above threshold the lab gives no plan', () => {
  for (const pc of ['0.05', '0.3', '0.5']) {
    const p = Number(pc) / 100;
    for (let d = 3; d < 61; d += 2) assert.ok(logicalError(d + 2, p) < logicalError(d, p));
  }
  assert.equal(plan('0.7', '1e-6').d, null);
  const r = out({ p: '0.7', target: '1e-6' });
  assert.ok(r['Result'].startsWith('In this model, above the threshold'));
  assert.ok(!('Smallest odd distance d' in r));
});

test('more demanding targets and higher noise always cost more qubits', () => {
  for (const pc of pOptions.filter(x => Number(x) < 0.57)) {
    let prev = 0;
    for (const tg of targets) { const q = plan(pc, tg).qubits!; assert.ok(q > prev); prev = q; }
  }
  for (const tg of targets) {
    let prev = 0;
    for (const pc of pOptions.filter(x => Number(x) < 0.57)) { const q = plan(pc, tg).qubits!; assert.ok(q > prev); prev = q; }
  }
});

test('lab rows match the plan and the packing counts for every setting', () => {
  for (const pc of pOptions) for (const tg of targets) {
    const r = out({ p: pc, target: tg }), q = plan(pc, tg);
    assert.equal(r['Ratio p / p_th'], (Number(pc) / 100 / 0.0057).toFixed(3));
    if (q.qubits === null) continue;
    assert.equal(r['Physical qubits for one logical qubit'], String(q.qubits));
    assert.equal(r['Logical qubits that fit in 1,000 physical qubits'], String(Math.floor(1000 / q.qubits)));
    assert.equal(r['Logical qubits that fit in 1,000,000 physical qubits'], String(Math.floor(1000000 / q.qubits)));
    assert.ok(Number(r['Logical X error per cycle at that d'].replace(' × 10^', 'e')) <= Number(tg) * 1.005);
  }
  assert.equal(out({ p: '0.1', target: '1e-12' })['Logical qubits that fit in 1,000 physical qubits'], '0');
});

test('rejects settings outside the listed options', () => {
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'invalid' }), InputError);
});
