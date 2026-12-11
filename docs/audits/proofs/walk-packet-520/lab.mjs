import assert from 'node:assert/strict';
import {mathLab,guess} from '../../../../src/lib/sims/model-equivalence.ts';
import {runMathLab,InputError} from '../../../../src/lib/sims/math-lab.ts';
// Direct H-gate output probability using sin(2θ), then byproduct swaps it.
const p0={0:1/2,30:(2+Math.sqrt(3))/4,45:1,90:1/2};
let cases=0,rows=0;
assert.deepEqual(mathLab.controls.map(c=>c.options.map(o=>o.value)),[['0','30','45','90'],['0','1']]);
for(const theta of ['0','30','45','90'])for(const m of ['0','1']){
 const p=p0[theta], raw=m==='1'?1-p:p;
 const expected=['0.500000000',raw.toFixed(9),p.toFixed(9),m==='1'?'X':'I'];
 const result=runMathLab(mathLab,{a:theta,m});
 assert.deepEqual(result.map(r=>r.value),expected); cases++;rows+=result.length;
}
const invalid=[{}, {a:'45'}, {m:'1'},{a:'45',m:'1',x:'0'}, {a:45,m:'1'}, {a:'45',m:1},{a:'60',m:'1'},{a:'−1',m:'0'},{a:'NaN',m:'1'},{a:'45',m:'2'},{a:'45',m:''}];
for(const v of invalid)assert.throws(()=>runMathLab(mathLab,v),InputError);
assert.equal(guess.answer,2);assert.equal(guess.choices[2],'1');
console.log(`${cases} settings, ${rows} displayed rows, ${invalid.length} invalid inputs rejected, Guess index 2.`);
