import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './complexity-basics.ts';
import { InputError, defaults, runMathLab } from './math-lab.ts';

function results(weights:string,target:string,witness:string) {
  return Object.fromEntries(runMathLab(mathLab,{ weights,target,witness }).map(r=>[r.label,r.value]));
}

test('starting example: a failed witness cannot prove a no answer',()=>{
  const out=results('2,3,5','8','101');
  assert.equal(out['Given selection sum'],'7');
  assert.equal(out['Given selection valid?'],'No');
  assert.equal(out['Any solution?'],'Yes');
  assert.equal(out['One valid selection'],'011');
  assert.equal(out['Number of selections checked'],'8');
  assert.equal(guess.choices[guess.answer],'This selection fails, but another works');
});

test('all masks and attainable targets for small lists agree with independent recursive subset enumeration',()=>{
  for(const weights of [[1],[1,2,4],[2,3,5],[3,3,6],[1,4,7,11]]) {
    const subsets:{mask:string,sum:number}[]=[];
    function enumerate(i:number,mask:string,entries:number[]) {
      if(i===weights.length) { subsets.push({mask,sum:entries.reduce((a,b)=>a+b,0)}); return; }
      enumerate(i+1,mask+'0',entries);
      enumerate(i+1,mask+'1',[...entries,weights[i]]);
    }
    enumerate(0,'',[]);
    for(let target=0;target<=weights.reduce((a,b)=>a+b,0)+1;target++) {
      const valid=subsets.filter(s=>s.sum===target);
      for(const given of subsets) {
        const out=results(weights.join(','),String(target),given.mask);
        assert.equal(out['Given selection sum'],String(given.sum));
        assert.equal(out['Given selection valid?'],given.sum===target?'Yes':'No');
        assert.equal(out['Any solution?'],valid.length?'Yes':'No');
        assert.equal(out['One valid selection'],valid.length?valid[0].mask:'None');
        assert.equal(out['Number of valid selections'],String(valid.length));
        assert.equal(out['Number of selections checked'],String(subsets.length));
        assert.equal(out['Item checks for given selection'],String(weights.length));
        assert.equal(out['Item checks for full search'],String(weights.length*subsets.length));
        assert.equal(out['Bits in current selection'],String(weights.length));
      }
    }
  }
});

test('maximum settings, whitespace and all input errors',()=>{
  const weights=Array(12).fill(100).join(',');
  assert.equal(results(weights,'1200','111111111111')['One valid selection'],'111111111111');
  assert.equal(results(weights,'0','000000000000')['Number of selections checked'],'4096');
  assert.equal(results(weights,'600','101010101010')['Number of valid selections'],'924'); // 12 choose 6
  assert.equal(results(' 2,  3, 5 ',' 8 ',' 011 ')['Given selection valid?'],'Yes');
  const starting=defaults(mathLab);
  for(const [key,bad] of Object.entries({
    weights:['','1,','1, 2.5','-1,2','0,1','101','1 2','abc','1,'.repeat(12)+'1','1,'+' '.repeat(121)+'2','0001'],
    target:['','00001','-1','1201','2.5','xyz','1000000000000000'],
    witness:['','1010','1','012','1 01','abc']
  })) for(const value of bad) assert.throws(()=>runMathLab(mathLab,{...starting,[key]:value}),InputError);
  assert.throws(()=>runMathLab(mathLab,{...starting,unexpected:'1'}),InputError);
});
