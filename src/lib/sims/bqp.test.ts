import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './bqp.ts';
import { InputError, defaults, runMathLab } from './math-lab.ts';

function results(p:string,r:string) {
  return Object.fromEntries(runMathLab(mathLab,{p,r}).map(row=>[row.label,row.value]));
}
function fraction(text:string):[bigint,bigint] {
  const [a,b='1']=text.split('/');
  return [BigInt(a),BigInt(b)];
}

test('three independent runs at correctness probability 2/3',()=>{
  const out=results('2/3','3');
  // Exactly two correct out of three: 3*(2/3)^2*(1/3)=12/27; all correct: 8/27.
  assert.equal(out['Chance majority is correct'],'20/27');
  assert.equal(out['Chance majority is wrong'],'7/27');
  assert.equal(out['Meets the 2/3 success bar here?'],'Yes');
  assert.equal(out['Runs (gate-count multiplier)'],'3');
  assert.equal(guess.choices[guess.answer],'20/27');
});

test('exhaustive binary outcome histories independently certify every setting exactly',()=>{
  for(const p of mathLab.controls[0].options!) for(const r of mathLab.controls[1].options!) {
    const [a,b]=fraction(p.value),k=Number(r.value);
    let successful=0n,failed=0n;
    // Enumerate paths, no binomial or convolution formula.
    function visit(i:number,correct:number,weight:bigint) {
      if(i===k) {
        if(correct>k/2) successful+=weight;
        else failed+=weight;
        return;
      }
      visit(i+1,correct+1,weight*a);
      visit(i+1,correct,weight*(b-a));
    }
    visit(0,0,1n);
    const total=b**BigInt(k);
    assert.equal(successful+failed,total);
    const out=results(p.value,r.value);
    const [s,d]=fraction(out['Chance majority is correct']), [f,g]=fraction(out['Chance majority is wrong']);
    assert.equal(s*total,d*successful);
    assert.equal(f*total,g*failed);
    assert.equal(s*g+f*d,d*g);
    assert.equal(out['Meets the 2/3 success bar here?'],3n*successful>=2n*total?'Yes':'No');
    assert.equal(out['Single-run chance of being correct'],p.value);
    assert.equal(out['Runs (gate-count multiplier)'],r.value);
  }
});

test('majority improves better-than-random odds, worsens worse-than-random odds, and leaves a fair guess unchanged',()=>{
  const [s,d]=fraction(results('3/5','15')['Chance majority is correct']);
  assert.ok(s*5n>3n*d);
  const [u,v]=fraction(results('1/3','15')['Chance majority is correct']);
  assert.ok(u*3n<v);
  assert.equal(results('1/2','15')['Chance majority is correct'],'1/2');
  assert.equal(results('0','15')['Chance majority is correct'],'0');
  assert.equal(results('1','15')['Chance majority is correct'],'1');
});

test('all malformed settings are reader input errors',()=>{
  const starting=defaults(mathLab);
  for(const p of ['','NaN','-1','1.1','1/0','1/4'])assert.throws(()=>runMathLab(mathLab,{...starting,p}),InputError);
  for(const r of ['','-1','0','2','16','1.5','oops'])assert.throws(()=>runMathLab(mathLab,{...starting,r}),InputError);
  assert.throws(()=>runMathLab(mathLab,{...starting,extra:'1'}),InputError);
});
