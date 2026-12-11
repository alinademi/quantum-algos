import assert from 'node:assert/strict';
import { mathLab, guess } from '../../../../src/lib/sims/blind-qc.ts';
import { defaults, runMathLab, InputError } from '../../../../src/lib/sims/math-lab.ts';
const phases=Array.from({length:8},(_,i)=>45*i), intended=phases.slice(0,4), bits=[0,1];
const controls=mathLab.controls;
assert.deepEqual(controls.map(c=>[c.key,c.options.map(o=>o.value)]),[['phi',intended.map(String)],['theta',phases.map(String)],['r',bits.map(String)]]);
let count=0;
for(const phi of intended){
  const histories=bits.flatMap(r=>phases.map(theta=>({theta,r,delta:(phi+theta+180*r)%360})));
  for(const key of histories){
    const compatible=histories.filter(h=>h.delta===key.delta);
    assert.equal(compatible.length,2);
    const rho=compatible.reduce((a,h)=>[a[0]+Math.cos(h.theta*Math.PI/180)/2,a[1]+Math.sin(h.theta*Math.PI/180)/2], [0,0]);
    assert.ok(Math.hypot(...rho)<1e-12);
    const actual=Object.fromEntries(runMathLab(mathLab,{phi:String(phi),theta:String(key.theta),r:String(key.r)}).map(x=>[x.label,x.value]));
    assert.deepEqual(actual,{'Sent angle (degrees)':String(key.delta),'Compatible rotations':compatible.map(h=>h.theta).join(', '),'Conditional Bloch vector':'0, 0, 0','Probability of sent angle':String(compatible.length/histories.length)});
    count++;
  }
}
const d=defaults(mathLab);
const invalid=[{}, {...d,extra:'0'}, ...controls.flatMap(c=>[{...d,[c.key]:'invalid'},{...d,[c.key]:''},{...d,[c.key]:Number(d[c.key])},Object.fromEntries(Object.entries(d).filter(([k])=>k!==c.key))])];
for(const v of invalid) assert.throws(()=>runMathLab(mathLab,v),InputError);
assert.deepEqual(d,{phi:'90',theta:'45',r:'1'});
assert.equal(guess.answer,2);assert.equal(guess.choices[guess.answer],'315');
console.log(count+' settings / '+count*4+' exact displayed rows; '+invalid.length+' invalids rejected; Guess 315');
