import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stops, learnMore, href } from '../curriculum.ts';
import { defaults, type Lab } from './gate-lab.ts';

test('all 90 planned Algorithm stops have three depths, reading, and a working lab', async () => {
 const ids=[...stops.values()].filter(s=>s.region==='algorithms').map(s=>s.id);
 const component=readFileSync('src/components/tools/GateLab.astro','utf8');
 assert.equal(ids.length,90);
 for(const id of ids){
  const mdx=readFileSync('src/content/stops/'+id+'.mdx','utf8');
  for(const depth of ['kid','student','engineer']){
   const matches=[...mdx.matchAll(new RegExp('<Depth level="'+depth+'">([\\s\\S]*?)<\\/Depth>','g'))];
   assert.equal(matches.length,1,id+': '+depth);assert.ok(matches[0][1].trim().length>20,id+': '+depth);
  }
  if(mdx.includes('<GateLab ')){
   assert.ok(mdx.includes("import { lab } from '../../lib/sims/"+id+".ts'"),id);
   assert.ok(mdx.includes('<GateLab id="'+id+'" lab={lab} />'),id);
   assert.ok(component.includes("'../../lib/sims/"+id+".ts'"),id);
  }else{
   const custom=mdx.match(/import (\w+) from '..\/..\/components\/tools\/(\w+)\.astro';/);
   assert.ok(custom && custom[1]===custom[2],id+': custom import');
   assert.ok(mdx.includes('<'+custom[1]+' '),id+': custom tool');
   const source=readFileSync('src/components/tools/'+custom[1]+'.astro','utf8');
   assert.ok(source.includes("'../../lib/sims/"+id+".ts'"),id+': correct simulator');
  }
  assert.ok(learnMore.get(id)?.length,id+': reading');
  const {lab}:{lab:Lab}=await import('./'+id+'.ts');
  assert.ok(lab.controls.length>0 && lab.controls.every(c=>c.options.length>1),id);
  const first=lab.run(defaults(lab));
  assert.ok(first.length>0,id);
  if(mdx.includes('<GateLab '))assert.ok(first[0].start||first[0].state,id+' explicit preparation or state');
  const combinations=(i=0,v:Record<string,string>={}):Record<string,string>[]=>i===lab.controls.length?[v]:lab.controls[i].options.flatMap(o=>combinations(i+1,{...v,[lab.controls[i].key]:o.value}));
  for(const v of combinations())for(const step of lab.run(v)){
   if(step.state)assert.ok(Number.isInteger(Math.log2(step.state.length)),id+': state dimension');
   if(step.estimate){
    assert.equal(step.estimate.values.length,step.distribution?.p.length??step.state?.length,id+': estimator outcomes');
    assert.ok(step.estimate.values.every(Number.isFinite),id+': estimator finite');
   }
   if(step.diagram)for(const op of step.diagram.ops)assert.equal(new Set(op.wires).size,op.wires.length,id+': distinct diagram wires');
  }
 }
});

test('Algorithms teaching levels, links, and math notation follow the stop standard', () => {
 const ids=[...stops.values()].filter(s=>s.region==='algorithms').map(s=>s.id);
 for(const id of ids){
  const source=readFileSync('src/content/stops/'+id+'.mdx','utf8');
  for(const depth of ['kid','student']){
   const prose=source.match(new RegExp('<Depth level="'+depth+'">([\\s\\S]*?)<\\/Depth>'))![1];
   const words=prose.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').trim().split(/\s+/).length;
   assert.ok(words>=80 && words<=150,id+': '+depth+' word count '+words);
  }
  const links=[...source.matchAll(/\]\((\/learn\/([^/)]+)\/|\/map\/#([^/)]+))\)/g)];
  const targets=links.map(m=>m[2]??m[3]);
  assert.ok(new Set(targets).size>=2,id+': two distinct stop links');
  assert.ok(targets.some(link=>ids.includes(link)&&link!==id),id+': link to another Algorithms stop');
  for(const link of links){const target=link[2]??link[3];assert.ok(stops.has(target)&&target!==id,id+': valid stop link '+target);assert.equal(link[1],href(target),id+': current link destination '+target);}
  for(const need of stops.get(id)!.needs)assert.ok(targets.includes(need),id+': prerequisite link '+need);
  assert.ok(!source.includes('\\begin{pmatrix}'),id+': forbidden matrix notation');
 }
});
