import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs, sub, inner, norm2, rng, matVec, type C } from '../quantum.ts';
import { guess, directDFT, radixTwoFFT, isPowerOfTwo, mathLab } from './discrete-fourier.ts';
import { runMathLab, defaults } from './math-lab.ts';
import { zadd, zmul, type ZComplex } from './vectors.ts';
import { qftOps } from './algorithm-fourier.ts';
import { fullMatrix } from './gate-lab.ts';

const close = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) <= 1e-8, `${actual} != ${expected}`);
const zclose = (actual: C, expected: C) => close(abs(sub(actual, expected)), 0);
const vclose = (a: C[], b: C[]) => {
  assert.equal(a.length, b.length); a.forEach((z, j) => zclose(z, b[j]));
};

// Independently compute the exact four-point DFT numerator by powers of the Gaussian integer i.
function fourNumerators(x: ZComplex[], inverse = false): ZComplex[] {
  const i: ZComplex[] = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
  return [0, 1, 2, 3].map(k => x.map((z, j) => zmul(z, i[((inverse ? -k*j : k*j) % 4 + 4) % 4])).reduce(zadd));
}

test('Worked examples and myth checked by exact Gaussian arithmetic; FFT and DFT give those values', () => {
  const alternating: ZComplex[] = [[1n,0n],[-1n,0n],[1n,0n],[-1n,0n]];
  const impulse: ZComplex[] = [[1n,0n],[0n,0n],[0n,0n],[0n,0n]];
  const alt = fourNumerators(alternating);
  assert.deepEqual(alt, [[0n,0n],[0n,0n],[4n,0n],[0n,0n]]);
  const imp = fourNumerators(impulse);
  assert.deepEqual(imp, [[1n,0n],[1n,0n],[1n,0n],[1n,0n]]);
  const exactNorm = (v: ZComplex[]) => v.reduce((s,[a,b]) => s+a*a+b*b, 0n);
  assert.equal(exactNorm(alternating), 4n); assert.equal(exactNorm(alt), 4n*4n);
  assert.equal(exactNorm(impulse), 1n); assert.equal(exactNorm(imp), 4n);
  for (const [input, output] of [[alternating, alt], [impulse, imp]]) {
    const x = input.map(([re, im]) => c(Number(re), Number(im)));
    const y = output.map(([re, im]) => c(Number(re)/2, Number(im)/2));
    vclose(directDFT(x).values, y); vclose(radixTwoFFT(x).values, y);
    vclose(directDFT(y, true).values, x); vclose(radixTwoFFT(y, true).values, x);
    close(norm2(y), norm2(x));
  }
  // An off-origin impulse distinguishes the sign, unlike the alternating example.
  vclose(directDFT([c(0),c(1),c(0),c(0)]).values, [c(.5),c(0,.5),c(-.5),c(0,-.5)]);
  vclose(directDFT([c(0),c(1),c(0),c(0)], true).values, [c(.5),c(0,-.5),c(-.5),c(0,.5)]);
  // Off-origin three-point impulse: omega=-1/2+i√3/2, scaled by 1/√3.
  const a=1/Math.sqrt(3);
  vclose(directDFT([c(0),c(1),c(0)]).values,[c(a),c(-a/2,.5),c(-a/2,-.5)]);
  vclose(directDFT([c(0),c(1),c(0)],true).values,[c(a),c(-a/2,-.5),c(-a/2,.5)]);
  vclose(directDFT([c(5,-3)]).values, [c(5,-3)]);
  vclose(radixTwoFFT([c(5,-3)]).values, [c(5,-3)]);
});

test('All legal lengths have orthonormal inverse-basis columns, inverse, norm preservation and inner-product coefficients', () => {
  const random = rng(921);
  const sample = () => c(Math.floor(random()*201)-100, Math.floor(random()*201)-100);
  for (let n = 1; n <= 16; n++) {
    const bs = Array.from({ length: n }, (_, k) => directDFT(Array.from({ length:n }, (_,j) => c(j === k ? 1 : 0)), true).values);
    for (let k = 0; k < n; k++) for (let l = 0; l < n; l++)
      zclose(inner(bs[k], bs[l]), c(k === l ? 1 : 0));
    const cases = [Array.from({ length:n }, () => c(0)), Array.from({ length:n }, () => c(100,100)),
      ...Array.from({ length:20 }, () => Array.from({ length:n }, sample))];
    for (const x of cases) {
      const d = directDFT(x);
      close(norm2(d.values), norm2(x));
      vclose(directDFT(d.values, true).values, x);
      vclose(d.values, bs.map(b => inner(b, x)));
      assert.equal(d.multiplies, n*n); assert.equal(d.adds, n*(n-1)); assert.equal(d.normalization,n);
      if (isPowerOfTwo(n)) {
        for (const inverse of [false, true]) {
          const fast = radixTwoFFT(x, inverse);
          vclose(fast.values, directDFT(x, inverse).values);
          close(norm2(fast.values), norm2(x));
          vclose(radixTwoFFT(fast.values, !inverse).values, x);
          assert.equal(fast.multiplies,n/2*Math.log2(n));
          assert.equal(fast.adds,n*Math.log2(n)); assert.equal(fast.normalization,n);
        }
      }
    }
  }
});

test('Positive and negative transforms match existing independent QFT gate decomposition', () => {
  for (let wires = 1; wires <= 4; wires++) {
    const n = 2**wires;
    for (const inv of [false, true]) {
      const matrix = fullMatrix(wires, qftOps(wires, inv));
      for (let k = 0; k < n; k++) {
        const x = Array.from({ length:n }, (_,j) => c(j === k ? 1 : 0));
        vclose(directDFT(x, inv).values, matVec(matrix, x));
      }
    }
  }
});

test('Lab exact and approximate output and operation counts; nonpower lengths; invalid input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const read = (label: string) => rows.find(row => row.label === label)?.value;
  assert.equal(read('Input squared length (exact)'), '4');
  assert.equal(read('Direct DFT complex multiplications'),'16');
  assert.equal(read('Direct DFT complex additions'),'12');
  assert.equal(read('FFT complex multiplications'),'4');
  assert.equal(read('FFT complex additions or subtractions'),'8');
  assert.equal(read('Scalar normalization multiplications per transform'),'4');
  assert.ok(read('DFT squared length')?.startsWith('≈'));
  assert.ok(runMathLab(mathLab,{ x:'1,2,3' }).some(row=>row.value.includes('No zero padding')));
  assert.equal(runMathLab(mathLab,{ x:'-100+100i' })[3].value,'20000');
  assert.throws(() => radixTwoFFT([c(1),c(2),c(3)]), RangeError);
  assert.throws(() => directDFT([]), RangeError);
  assert.throws(() => directDFT([c(Infinity)]), RangeError);
  for (const x of ['', '1,,2', '1/2', '100+101i', '1e3', Array(17).fill('0').join(',')])
    assert.throws(() => runMathLab(mathLab, { x }));
});

test('power-of-two predicate is exact for safe integers; overflowing transforms reject',()=>{
  assert.equal(isPowerOfTwo(2**52),true);
  assert.equal(isPowerOfTwo(2**53-1),false);
  assert.equal(isPowerOfTwo(2**53),false);
  const oversized=[c(1e308),c(1e308)];
  assert.throws(()=>directDFT(oversized),/numerical range/);
  assert.throws(()=>radixTwoFFT(oversized),/numerical range/);
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ 4");
});
