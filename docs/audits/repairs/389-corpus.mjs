// Run from repository root using Node 22+ with native TS stripping.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { defaults, runMathLab, InputError } from '../../../src/lib/sims/math-lab.ts';
import { makeGuess } from '../../../src/lib/guess.ts';
import { validLabModels } from '../../../src/lib/lab-model.ts';
const counts={guess:0,models:0,math:0,rows:0,bad:0,valid:0,reject:0};
const rejects=[];
for(const file of fs.readdirSync('src/content/stops').filter(f=>f.endsWith('.mdx'))) {
 const src=fs.readFileSync('src/content/stops/'+file,'utf8'),id=file.slice(0,-4);
 const mod=await import('../../../src/lib/sims/'+id+'.ts');
 for(const [,name] of src.matchAll(/<Guess\s+\{\.\.\.(\w+)\}\s*\/>/g)) {
  const g=name==='searchGuess'?(await import('../../../src/lib/sims/solovay-kitaev.ts')).guess:mod[name];
  const old=JSON.stringify(g);assert.strictEqual(makeGuess(g),g);assert.equal(JSON.stringify(g),old);counts.guess++;
 }
 for(const [,str,arr] of src.matchAll(/<Lab\b[^>]*?\bmodel=(?:"([^"]+)"|\{(\[[^\]]+\])\})/g)) {
  assert.ok(validLabModels(str??JSON.parse(arr)));counts.models++;
 }
 if(!src.includes('<MathLab '))continue;
 const lab=mod.mathLab,values=defaults(lab);counts.math++;
 assert.deepEqual(values,Object.fromEntries(lab.controls.map(c=>[c.key,c.initial])));
 const initial=runMathLab(lab,values);assert.deepEqual(initial,lab.run(values));counts.rows+=initial.length;
 for(const c of lab.controls) {
  assert.throws(()=>runMathLab(lab,{...values,[c.key]:'not-a-number!?'}),InputError);counts.bad++;
  for(const o of c.options??[]) {
   const input={...values,[c.key]:o.value};
   try { assert.deepEqual(runMathLab(lab,input),lab.run(input));counts.valid++; }
   catch(e){assert.ok(e instanceof InputError);assert.throws(()=>lab.run(input),InputError);counts.reject++;rejects.push([id,c.key,o.value]);}
  }
 }
}
console.log(JSON.stringify({counts,rejects},null,2));
