import test from 'node:test';
import assert from 'node:assert/strict';
import { H, P, ket0, matVec, probs, norm2 } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { mathLab, guess, photonOutcomes } from './photonic.ts';

function readFraction(s: string) {
  const [a, b = '1'] = s.split('/');
  return Number(a) / Number(b);
}

test('all settings match independent beam-splitter matrix evolution and repeated loss', () => {
  for (const p of ['0','60','90','120','180','270','360'] as const) {
    const psi = matVec(H, matVec(P(Number(p) * Math.PI / 180), matVec(H, ket0())));
    const odds = probs(psi);
    assert.ok(Math.abs(norm2(psi) - 1) < 1e-12);
    for (const transmission of ['0','50','75','90','100'] as const) {
      for (const count of ['0','1','2','4','8'] as const) {
        // Propagate losses section by section, including the zero-sections case.
        let alive = 1, lost = 0;
        for (let i = 0; i < Number(count); i++) {
          lost += alive * (1 - Number(transmission) / 100);
          alive *= Number(transmission) / 100;
        }
        const result = photonOutcomes(p, transmission, count);
        assert.equal(result.port0 + result.port1 + result.missing, result.total);
        for (const n of [result.port0,result.port1,result.missing]) assert.ok(n >= 0n && n <= result.total);
        assert.ok(Math.abs(Number(result.port0) / Number(result.total) - alive * odds[0]) < 1e-12);
        assert.ok(Math.abs(Number(result.port1) / Number(result.total) - alive * odds[1]) < 1e-12);
        assert.ok(Math.abs(Number(result.missing) / Number(result.total) - lost) < 1e-12);
        const rows = Object.fromEntries(runMathLab(mathLab, { phase: p, transmission, count }).map(r => [r.label, r.value]));
        for (const [label, value] of [
          ['Ideal chance of surviving all sections', alive],
          ['Ideal chance of arrival at port 0', alive * odds[0]],
          ['Ideal chance of arrival at port 1', alive * odds[1]],
          ['Ideal chance of no arrival (photon lost)', lost],
        ] as const) assert.ok(Math.abs(readFraction(rows[label]) - value) < 1e-12);
        if (alive > 0) assert.ok(Math.abs(readFraction(rows['Port 0 probability among survivors']) - odds[0]) < 1e-12);
        else assert.equal(rows['Port 0 probability among survivors'], 'Not defined (no survivors)');
      }
    }
  }
});

test('worked two-section example and interference endpoints are exact', () => {
  // Of eight inputs on average, two survive the two 50% loss sections;
  // symmetry at π/2 divides the survivors equally between outputs.
  const example = Object.fromEntries(runMathLab(mathLab, defaults(mathLab)).map(r => [r.label, r.value]));
  assert.equal(guess.choices[guess.answer], '1/8');
  assert.equal(example['Ideal chance of arrival at port 0'], '1/8');
  assert.equal(example['Ideal chance of arrival at port 1'], '1/8');
  assert.equal(example['Ideal chance of no arrival (photon lost)'], '3/4');
  assert.equal(photonOutcomes('0','0','0').port0, 4n);
  assert.equal(photonOutcomes('180','100','0').port1, 4n);
  assert.equal(photonOutcomes('180','0','1').missing, 400n);
});

test('invalid and missing values give input errors', () => {
  const d = defaults(mathLab);
  for (const key of Object.keys(d)) {
    for (const invalid of ['', 'x', '-1', 'NaN', 'Infinity', '91.2', '9'.repeat(1000)]) {
      assert.throws(() => runMathLab(mathLab, { ...d, [key]: invalid }), InputError);
    }
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(d).filter(([k]) => k !== key))), InputError);
  }
  assert.throws(() => runMathLab(mathLab, { ...d, extra: 'x' }), InputError);
});
