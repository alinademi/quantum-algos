import assert from 'node:assert/strict';
import { mathLab, guess } from '../../../../src/lib/sims/magic.ts';
import { defaults, runMathLab, InputError } from '../../../../src/lib/sims/math-lab.ts';
const controls=mathLab.controls;
const cases=[['0',0],['0.25',25],['0.5',50],['0.7',70],['0.75',75],['1',100]];
assert.equal(controls.length,1);
assert.deepEqual(controls[0].options.map(x=>x.value),cases.map(x=>x[0]));
const fmt=x=>String(Number(x.toFixed(9)));
for(const [setting,p] of cases){
  const r=p/100,s=r*Math.sqrt(0.5),outside=2*p*p>10000;
  const actual=Object.fromEntries(runMathLab(mathLab,{r:setting}).map(x=>[x.label,x.value]));
  assert.deepEqual(actual,{
    'State':'r |T⟩⟨T| + (1−r) I/2',
    'Bloch vector':[s,s,0].map(fmt).join(', '),
    'Octahedron sum':fmt(Math.sqrt(2)*r),
    'Free stabilizer mixture?':outside?'No':'Yes',
    'Outside free hull?':outside?'Yes':'No',
    'Boundary T fraction':fmt(Math.sqrt(0.5)),
    'Precision':'Rounded to nine decimal places.'
  });
}
const invalid=[{}, {r:'1',extra:'0'}, {r:'0.71'}, {r:'-0.1'}, {r:'1.01'}, {r:'NaN'}, {r:''}, {r:1}];
for(const v of invalid) assert.throws(()=>runMathLab(mathLab,v),InputError);
assert.equal(defaults(mathLab).r,'1');
assert.equal(guess.choices[guess.answer],'No');
console.log('6 settings / 42 exact displayed rows; 8 rejected invalids; Guess No');
