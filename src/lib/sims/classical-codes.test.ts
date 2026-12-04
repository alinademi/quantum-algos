import test from 'node:test';
import assert from 'node:assert/strict';
import { send, encode, distance, minDistance, mathLab, guess, type Scheme } from './classical-codes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const schemes = ['parity','repetition','hamming'] as const;
const messages = Array.from({length: 16}, (_, i) => i.toString(2).padStart(4,'0'));
// Independent codebook: Hamming 1950, Table III (data positions 3,5,6,7).
const published = [
  '0000000','1101001','0101010','1000011','1001100','0100101','1100110','0001111',
  '1110000','0011001','1011010','0110011','0111100','1010101','0010110','1111111',
];
// Bitmask popcount provides an independent distance oracle.
const count = (n: number) => n.toString(2).replace(/0/g,'').length;
const flip = (word: string, position: number) =>
  (parseInt(word,2) ^ (1 << (word.length-position))).toString(2).padStart(word.length,'0');

test('published codebook, parity, repetition and minimum distances', () => {
  assert.deepEqual(messages.map(m => encode('hamming',m)), published);
  for (const m of messages) {
    assert.equal(encode('parity',m),m + (count(parseInt(m,2))%2));
    assert.equal(encode('repetition',m), [...m].map(b => b === '0' ? '000' : '111').join(''));
  }
  for (let i=0;i<schemes.length;i++) {
    const scheme = schemes[i];
    const codebook = messages.map(m=>encode(scheme,m));
    let d = Infinity;
    for (let a=0;a<16;a++) for (let b=a+1;b<16;b++) {
      const expected = count(parseInt(codebook[a],2)^parseInt(codebook[b],2));
      assert.equal(distance(codebook[a],codebook[b]),expected);
      d = Math.min(d,expected);
    }
    assert.equal(minDistance(scheme),d);
    assert.equal(d,[2,3,3][i]);
  }
});

test('every message, no flip and each single flip: decoder agrees with nearest-codeword oracle', () => {
  for (const scheme of schemes) {
    const book = messages.map(m => encode(scheme,m));
    for (let i=0;i<16;i++) {
      const m=messages[i], word=book[i];
      for (let j=0;j<=word.length;j++) {
        const expectedWord=j?flip(word,j):word;
        const ranks=book.map(w=>count(parseInt(w,2)^parseInt(expectedWord,2)));
        const best=Math.min(...ranks), winners=messages.filter((_,i)=>ranks[i]===best);
        const r=send(scheme,m,String(j));
        assert.equal(r.sent,word);
        assert.equal(r.received,expectedWord);
        assert.equal(r.candidate,winners.length===1?winners[0]:null);
        assert.equal(r.success,!j||scheme!=='parity');
        if(scheme==='hamming') assert.equal(r.check,j.toString(2).padStart(3,'0')+' (position '+j+')');
      }
    }
  }
});

test('two flipped positions pass even parity but fail the distance-3 codes; correction can be wrong', () => {
  for (const scheme of schemes) for (const message of messages) {
    const book = new Set(messages.map(m=>encode(scheme,m)));
    const word=encode(scheme,message);
    for(let i=1;i<=word.length;i++) for(let j=i+1;j<=word.length;j++){
      const r=send(scheme,message,i+','+j);
      assert.equal(r.received,flip(flip(word,i),j));
      if (scheme==='parity') {
        assert.equal(r.check,'0');
        assert.ok(book.has(r.received));
      } else {
        assert.ok(!book.has(r.received));
        assert.notEqual(r.check,scheme==='hamming'?'000 (position 0)':'00 00 00 00');
        if (scheme==='hamming') assert.equal(r.success,false);
      }
    }
  }
  assert.equal(send('parity','0000','1,2').candidate,'1100');
  assert.equal(send('repetition','0000','1,2').candidate,'1000');
  assert.equal(send('hamming','0000','1,2').candidate,'1000');
});

test('lab defaults, all options and invalid inputs', () => {
  assert.equal(guess.choices[guess.answer],'1100');
  assert.deepEqual(runMathLab(mathLab,defaults(mathLab)).map(r=>r.value),
    ['1100','0111100','0111000','101 (position 5)','1100','Yes','3','2','1']);
  for (const scheme of schemes) {
    const actual=runMathLab(mathLab,{scheme,message:'1100',flips:'5'});
    assert.equal(actual[0].value,'1100');
    assert.equal(actual[5].value,scheme==='parity'?'No candidate':'Yes');
  }
  for (const message of ['','110','11000','a111',' 1100','2'.repeat(4)]) {
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),message}),InputError);
  }
  for (const flips of ['','0,1','1,1','8','-1','1.5','a','1,','1 2','100']) {
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),flips}),InputError);
  }
  const invalidValues: Record<string, string>[] = [{...defaults(mathLab),scheme:'unknown'}, {scheme:'hamming',message:'1100'}];
  for (const values of invalidValues)
    assert.throws(()=>runMathLab(mathLab, values),InputError);
});
