import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, mathLab, partitionSearch } from './grover-symmetric.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent diffusion construction: store one marked amplitude and one common
// unmarked amplitude; flip the marked phase, then reflect each around their mean.
function independentlyRotate(size: number, rounds: number) {
  let good = 1 / Math.sqrt(size), bad = good;
  for (let j = 0; j < rounds; j++) {
    good = -good;
    const mean = (good + (size - 1) * bad) / size;
    good = 2 * mean - good;
    bad = 2 * mean - bad;
  }
  return { success: good * good, norm: good * good + (size - 1) * bad * bad };
}
const near = (a: number, b: number) => assert.ok(Math.abs(a-b) <= 1e-8, a+' != '+b);

test('worked examples and hand-calculated special cases', () => {
  const one = partitionSearch(4, 4, 1);
  assert.equal(one.perWorker, 4);
  near(one.probability, 1); // amplitudes (1,0,0,0) from a single reflection.
  assert.equal(one.totalQueries, 4);
  near(partitionSearch(4, 4, 2).probability, 1/4);
  near(partitionSearch(4, 4, 0).probability, 1/4);
  assert.equal(partitionSearch(8, 1, 'peak').rounds, 12);
  assert.equal(partitionSearch(8, 4, 'peak').rounds, 6);
  assert.equal(partitionSearch(8, 4, 'peak').totalQueries, 24);
  assert.equal(guess.choices[guess.answer], '6');
  assert.equal(partitionSearch(4, 16, 'peak').rounds, 0); // one candidate per block, verification suffices.
  near(partitionSearch(4, 16, 'peak').probability, 1);
});

test('all control combinations match independent reflections and exact classical enumeration', () => {
  for (const b of [4,6,8,10,12,16]) for (const workers of [1,2,4,8,16]) {
    const N = 2 ** b, m = N / workers;
    // Scan the ascending branch to the first maximum (including a possible exact tie).
    let peak = 0;
    while (independentlyRotate(m, peak+1).success > independentlyRotate(m, peak).success + 1e-12) peak++;
    const expectedSerial = Array.from({length:N},(_,i)=>i+1).reduce((a,b)=>a+b,0)/N;
    const expectedParallel = Array.from({length:N},(_,i)=>Math.floor(i/workers)+1).reduce((a,b)=>a+b,0)/N;
    for (const r of ['peak', 0,1,2,3,4,8] as const) {
      const actual = partitionSearch(b, workers, r);
      const oracleRounds = r === 'peak' ? peak : r;
      const independent = independentlyRotate(m, oracleRounds);
      near(actual.probability, independent.success);
      near(independent.norm, 1);
      if (r === 'peak') {
        // Size 2 is the only tie for these power-of-two blocks; either nearest round is correct.
        assert.ok(actual.rounds === peak || (m === 2 && actual.rounds === peak+1));
      } else assert.equal(actual.rounds, r);
      assert.equal(actual.totalQueries, workers * actual.rounds);
      assert.equal(actual.expectedClassicalSerial, expectedSerial);
      assert.equal(actual.expectedClassicalParallel, expectedParallel);
      const rows = runMathLab(mathLab, {bits:String(b), workers:String(workers), rounds:String(r)});
      near(Number(rows[4].value.slice(2,-2))/100, independent.success);
      assert.equal(rows[2].value, String(actual.rounds));
      assert.equal(rows[3].value, String(actual.totalQueries));
      assert.equal(rows[5].value, String(workers));
    }
  }
});

test('default and invalid controls', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[2].value, '6');
  for (const values of [
    {bits:'0', workers:'4', rounds:'peak'}, {bits:'4', workers:'3', rounds:'peak'},
    {bits:'4', workers:'4', rounds:'-1'}, {bits:'NaN', workers:'4', rounds:'peak'},
    {bits:'4', workers:'4'}, {...defaults(mathLab), extra: '1'},
  ]) assert.throws(() => runMathLab(mathLab, values as Record<string,string>), InputError);
  assert.throws(() => partitionSearch(4, 1, 513), InputError);
  assert.throws(() => partitionSearch(4.5, 2, 'peak'), InputError);
});
