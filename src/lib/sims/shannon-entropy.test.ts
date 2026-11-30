import test from 'node:test';
import assert from 'node:assert/strict';
import { entropyExample, mathLab, guess } from './shannon-entropy.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-10, actual + ' != ' + expected);
const rational = (s: string) => { const [n, d = 1] = s.split('/').map(Number); return n / d; };
const bits = (s: string) => Number(s.match(/^≈ ([\d.]+) bits$/)?.[1]);

// Expected block lengths are sums of the integer code lengths weighted by
// multinomial probabilities, evaluated separately for blocks of 1 through 4.
// The entropy expressions are simplified analytically in terms of logs.
const cases = [
  { source: 'dyadic', weights: [4, 2, 1, 1], H: 7/4, lengths: ['7/4','7/2','21/4','7'] },
  { source: 'fair', weights: [1, 1, 0, 0], H: 1, lengths: ['1','2','3','4'] },
  { source: 'uniform', weights: [1, 1, 1, 1], H: 2, lengths: ['2','4','6','8'] },
  { source: 'biased', weights: [3, 1, 0, 0], H: 2 - 3/4*Math.log2(3), lengths: ['5/4','31/16','93/32','239/64'] },
  { source: 'thirds', weights: [2, 1, 0, 0], H: Math.log2(3) - 2/3, lengths: ['4/3','8/3','3','13/3'] },
  { source: 'skewed', weights: [5, 1, 1, 1], H: 3 - 5/8*Math.log2(5), lengths: ['7/4','7/2','21/4','28047/4096'] },
  { source: 'certain', weights: [1, 0, 0, 0], H: 0, lengths: ['0','0','0','0'] },
];

test('all source and block settings: independent entropy and exact block mean lengths', () => {
  for (const {source, weights, H, lengths} of cases) {
    const total = weights.reduce((s,w) => s+w, 0);
    const active = weights.filter(w => w>0).length;
    for (let n=1; n<=4; n++) {
      const r = entropyExample(source, String(n));
      assert.deepEqual(r.weights, weights);
      close(r.entropy, H);
      close(r.oneLength/r.total, rational(lengths[0]));
      close(r.blockLength/r.blockTotal, rational(lengths[n-1]));
      assert.equal(r.blockTotal, total**n);
      assert.equal(r.blockCode.length, active**n);
      assert.equal(new Set(r.blockCode.map(w=>w.text)).size, active**n);
      assert.equal(r.blockCode.reduce((sum,w)=>sum+w.weight, 0), total**n);
      assert.equal(r.fixedLength, [0,0,1,2,2][active]);
      const rows = Object.fromEntries(runMathLab(mathLab,{source,block:String(n)}).map(r=>[r.label,r.value]));
      assert.ok(Math.abs(bits(rows['Entropy per source letter'])-H) <= 0.000001);
      assert.ok(Math.abs(bits(rows['Entropy of the independent block'])-n*H) <= 0.000001);
      assert.equal(rows['Mean digits per coded block (exact)'],lengths[n-1]);
      close(rational(rows['Mean digits per letter, coding in blocks (exact)']),rational(lengths[n-1])/n);
      assert.ok(r.blockLength/r.blockTotal >= n*H-1e-10);
      assert.ok(r.blockLength/r.blockTotal < n*H+1);
      // A direct independent product of letter probabilities checks every block.
      for (const word of r.blockCode) {
        assert.equal(word.text.length,n);
        const p = [...word.text].reduce((p,c) => p*weights['ABCD'.indexOf(c)]/total,1);
        close(word.weight/r.blockTotal,p);
        const target = -Math.log2(p);
        assert.ok(word.length+1e-10 >= target && word.length < target+1);
        assert.equal(word.code.length,word.length);
        assert.match(word.code,/^[01]*$/);
      }
      // Every generated code is prefix-free and has valid Kraft sum.
      assert.ok(r.blockCode.reduce((sum,w)=>sum+2**-w.length,0)<=1);
      for (let i=0; i<r.blockCode.length; i++) for(let j=0; j<r.blockCode.length; j++) if(i!==j)
        assert.ok(!r.blockCode[j].code.startsWith(r.blockCode[i].code),source+' block '+n);
    }
  }
});

test('Shannon 1948 section 10 code and guess; certain source uses an empty code', () => {
  const r=entropyExample('dyadic','1');
  assert.deepEqual(r.code.map(w=>[w.text,w.code]),[['A','0'],['B','10'],['C','110'],['D','111']]);
  assert.equal(guess.choices[guess.answer],'≈ 1.750000 bits');
  const certain=entropyExample('certain','4');
  assert.deepEqual(certain.blockCode,[{text:'AAAA',weight:1,length:0,code:''}]);
  assert.equal(certain.entropy,0);
});

test('reject malformed distributions and block sizes without leaking internal errors', () => {
  const initial=defaults(mathLab);
  for (const invalid of ['', 'garbage', 'dyadic ']) {
    assert.throws(()=>runMathLab(mathLab,{...initial,source:invalid}),InputError);
    assert.throws(()=>entropyExample(invalid,'1'),InputError);
  }
  for (const invalid of ['', '0', '5', '2.5', '1e0', '2 ']) {
    assert.throws(()=>runMathLab(mathLab,{...initial,block:invalid}),InputError);
    assert.throws(()=>entropyExample('dyadic',invalid),InputError);
  }
  assert.throws(()=>runMathLab(mathLab,{source:'fair'}),InputError);
  assert.throws(()=>runMathLab(mathLab,{...initial,extra:'1'}),InputError);
});
